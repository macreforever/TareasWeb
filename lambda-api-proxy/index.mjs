const API_ORIGIN =
  "http://tareasapi-env.eba-m3zxhbnx.us-east-2.elasticbeanstalk.com";

const ALLOWED_ORIGIN = "https://master.d2ho0lrhmqiju2.amplifyapp.com";

export const handler = async (event) => {
  const method = event.requestContext?.http?.method || "GET";

  if (method === "OPTIONS") {
    return {
      statusCode: 204,
      headers: corsHeaders(),
      body: "",
    };
  }

  const path = event.rawPath || "/api/tareas";
  const query = event.rawQueryString ? `?${event.rawQueryString}` : "";
  const target = `${API_ORIGIN}${path}${query}`;

  const headers = {
    Accept: "application/json",
  };

  const auth = event.headers?.authorization || event.headers?.Authorization;
  if (auth) headers.Authorization = auth;

  const contentType =
    event.headers?.["content-type"] || event.headers?.["Content-Type"];
  if (contentType) headers["Content-Type"] = contentType;

  let body;
  if (method !== "GET" && method !== "HEAD" && event.body) {
    body = event.isBase64Encoded
      ? Buffer.from(event.body, "base64").toString("utf8")
      : event.body;
  }

  try {
    const res = await fetch(target, { method, headers, body });
    const text = await res.text();

    return {
      statusCode: res.status,
      headers: {
        ...corsHeaders(),
        "Content-Type": res.headers.get("content-type") || "application/json",
      },
      body: text,
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: {
        ...corsHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mensaje: "No se pudo contactar la API",
        detalle: String(err),
      }),
    };
  }
};

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Max-Age": "86400",
  };
}
