const API_ORIGIN =
  "http://tareasapi-env.eba-m3zxhbnx.us-east-2.elasticbeanstalk.com";

// No devolver headers CORS aquí si la Function URL ya tiene CORS,
// porque headers duplicados hacen que el navegador falle con HTTP 0.
// Con el proxy de Amplify tampoco hacen falta (mismo origen).

export const handler = async (event) => {
  const method = event.requestContext?.http?.method || "GET";

  if (method === "OPTIONS") {
    return { statusCode: 204, headers: {}, body: "" };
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
        "Content-Type": res.headers.get("content-type") || "application/json",
      },
      body: text,
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mensaje: "No se pudo contactar la API",
        detalle: String(err),
      }),
    };
  }
};
