// Receives the page-view / web-vital / error beacons sent by src/lib/analytics.ts.
//
// The responses match the live deployment exactly:
//   POST    -> 204, empty body (any body is accepted)
//   OPTIONS -> 204 (CORS preflight)
//   other   -> 405 {"error":"Method not allowed"}
//
// Where the live function stores the events is not visible from outside, so this version
// accepts and discards them. To keep the data, parse `await request.json()` in POST and
// write it to your store of choice.

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function methodNotAllowed() {
  return new Response(JSON.stringify({ error: "Method not allowed" }), {
    status: 405,
    headers: { ...CORS_HEADERS, Allow: "POST, OPTIONS", "Content-Type": "application/json; charset=utf-8" },
  });
}

export function POST() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
export const HEAD = methodNotAllowed;
