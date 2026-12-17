exports.handler = async (event) => {
  const url = (event.queryStringParameters || {}).url || "";
  try {
    const r = await fetch("https://lingering-base-8884.rafael3497.workers.dev/api/resolve?url=" + encodeURIComponent(url));
    const body = await r.text();
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body };
  } catch (e) {
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ok: false, error: "rede" }) };
  }
};
