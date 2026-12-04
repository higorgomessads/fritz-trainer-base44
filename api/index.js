let cachedServer;

async function getServer() {
  if (!cachedServer) {
    const serverUrl = new URL("../dist/server/index.js", import.meta.url).href;
    const mod = await import(serverUrl);
    cachedServer = mod.default ?? mod;
  }
  return cachedServer;
}

export default async function handler(req, res) {
  try {
    const server = await getServer();

    const protocol = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["x-forwarded-host"] || req.headers.host;
    const url = new URL(req.url, `${protocol}://${host}`);

    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          for (const item of value) headers.append(key, item);
        } else {
          headers.set(key, String(value));
        }
      }
    }

    const hasBody = req.method !== "GET" && req.method !== "HEAD";
    const body = hasBody ? req : undefined;

    const request = new Request(url, {
      method: req.method,
      headers,
      body,
      duplex: hasBody ? "half" : undefined,
    });

    const response = await server.fetch(request);

    res.status(response.status);
    response.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });

    if (response.body) {
      const buffer = Buffer.from(await response.arrayBuffer());
      res.end(buffer);
    } else {
      res.end();
    }
  } catch (err) {
    console.error("Erro SSR Vercel:", err);
    res.status(500).send("Erro interno no servidor SSR");
  }
}