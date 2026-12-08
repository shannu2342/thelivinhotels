// Lightweight first-party analytics: batches page views, journey steps, web vitals and
// errors, then posts them to /api/site-analytics/collect (a serverless endpoint).

type AnalyticsEvent = {
  name: string;
  ts: number;
  path: string;
  title?: string;
  referrer?: string;
  props?: Record<string, unknown>;
};

const SESSION_KEY = "execura_sa_session";
const LAST_PATH_KEY = "execura_sa_last_path";
const MAX_QUEUE = 40;
const FLUSH_DELAY_MS = 4000;
const PROJECT_ID: string | undefined = undefined;
const SITE_ID = "thelivinhotels.com";
const ENDPOINT = "/api/site-analytics/collect";
const EXCLUDED_PATHS = ["/admin"];
// Static hosts such as GitHub Pages have no endpoint to receive events: build with VITE_ANALYTICS=off there.
const ENABLED = import.meta.env.VITE_ANALYTICS !== "off";

let sessionId: string | null = null;
let queue: AnalyticsEvent[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;
let listenersBound = false;
let lastPath: string | null = null;
let sessionStarted = false;
let initialised = false;

function readLastPath() {
  try {
    return sessionStorage.getItem(LAST_PATH_KEY);
  } catch {
    return null;
  }
}

function writeLastPath(path: string) {
  lastPath = path;
  try {
    sessionStorage.setItem(LAST_PATH_KEY, path);
  } catch {
    /* storage unavailable */
  }
}

function currentPath() {
  return typeof window === "undefined" ? "/" : window.location.pathname + window.location.search;
}

function isExcluded(path: string) {
  return EXCLUDED_PATHS.some((p) => path === p || path.startsWith(p + "/") || path.startsWith(p));
}

function getSessionId() {
  if (sessionId) return sessionId;
  try {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (stored) {
      sessionId = stored;
      return stored;
    }
  } catch {
    /* storage unavailable */
  }
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  sessionId = id;
  try {
    sessionStorage.setItem(SESSION_KEY, id);
  } catch {
    /* storage unavailable */
  }
  return id;
}

function scheduleFlush() {
  if (flushTimer) return;
  flushTimer = setTimeout(() => {
    flushTimer = null;
    void flush();
  }, FLUSH_DELAY_MS);
}

function enqueue(event: AnalyticsEvent) {
  if (isExcluded(event.path || currentPath())) return;
  if (queue.length >= MAX_QUEUE) queue.shift();
  queue.push(event);
  scheduleFlush();
}

function track(name: string, props?: Record<string, unknown>, path?: string) {
  try {
    enqueue({
      name,
      ts: Date.now(),
      path: path ?? currentPath(),
      title: typeof document !== "undefined" ? document.title : undefined,
      referrer: (typeof document !== "undefined" && document.referrer) || undefined,
      props,
    });
  } catch {
    /* never throw from analytics */
  }
}

export function trackPageView(path?: string) {
  if (!ENABLED) return;
  const p = path ?? currentPath();
  if (isExcluded(p)) return;
  if (!lastPath) lastPath = readLastPath();
  if (lastPath === p) return;
  if (!sessionStarted) {
    sessionStarted = true;
    track("session_start", undefined, p);
  }
  if (lastPath && lastPath !== p) track("journey_step", { from: lastPath, to: p }, p);
  writeLastPath(p);
  track("page_view", undefined, p);
}

function trackError(error: unknown, props?: Record<string, unknown>) {
  const message = error instanceof Error ? error.message : typeof error === "string" ? error : "Unknown error";
  const stack = error instanceof Error ? error.stack?.slice(0, 2000) : undefined;
  track("error", { message: message.slice(0, 500), stack, ...props });
}

async function flush() {
  if (queue.length === 0) return;
  const events = queue.splice(0, queue.length);
  try {
    const body = JSON.stringify({ siteId: SITE_ID, projectId: PROJECT_ID, sessionId: getSessionId(), events });
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(ENDPOINT, blob)) return;
    }
    await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
      credentials: "omit",
    });
  } catch {
    /* drop on failure */
  }
}

function observeWebVitals() {
  if (typeof window === "undefined" || typeof PerformanceObserver === "undefined") return;
  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const name = entry.name || entry.entryType;
        const value =
          "value" in entry && typeof (entry as { value: unknown }).value === "number"
            ? (entry as unknown as { value: number }).value
            : entry.duration;
        if (name === "largest-contentful-paint" || entry.entryType === "largest-contentful-paint") {
          track("web_vital", { metric: "LCP", value: Math.round(value) });
        }
        if (entry.entryType === "layout-shift" && !(entry as unknown as { hadRecentInput: boolean }).hadRecentInput) {
          track("web_vital", { metric: "CLS", value: Number(value.toFixed?.(4) ?? value) });
        }
      }
    });
    observer.observe({ type: "largest-contentful-paint", buffered: true });
    observer.observe({ type: "layout-shift", buffered: true });
  } catch {
    /* unsupported entry types */
  }
}

function bindListeners() {
  if (listenersBound || typeof window === "undefined") return;
  listenersBound = true;
  window.addEventListener("error", (e) => trackError(e.error ?? e.message, { source: "window.error" }));
  window.addEventListener("unhandledrejection", (e) => trackError(e.reason, { source: "unhandledrejection" }));
  window.addEventListener("pagehide", () => void flush());
}

export function initAnalytics() {
  try {
    if (!ENABLED || typeof window === "undefined" || initialised) return;
    initialised = true;
    getSessionId();
    bindListeners();
    observeWebVitals();
  } catch {
    /* never throw from analytics */
  }
}
