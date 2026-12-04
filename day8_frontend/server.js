import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer, request as createRequest } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));
const frontendPort = Number(process.env.FRONTEND_PORT || 5173);
const backendPort = Number(process.env.BACKEND_PORT || 5001);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

function sendError(response, statusCode, message) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify({ message }));
}

function proxyApiRequest(request, response) {
  const proxyRequest = createRequest(
    {
      hostname: "localhost",
      port: backendPort,
      path: request.url,
      method: request.method,
      headers: {
        ...request.headers,
        host: `localhost:${backendPort}`
      }
    },
    (proxyResponse) => {
      response.writeHead(proxyResponse.statusCode || 502, proxyResponse.headers);
      proxyResponse.pipe(response);
    }
  );

  proxyRequest.on("error", () => {
    if (!response.headersSent) {
      sendError(response, 502, "Cannot reach day8_backend. Check that it is running.");
    }
  });

  request.pipe(proxyRequest);
}

async function serveStaticFile(request, response) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    sendError(response, 400, "Invalid request path.");
    return;
  }

  if (pathname === "/") pathname = "/index.html";

  const filePath = path.resolve(rootDirectory, `.${pathname}`);
  if (!filePath.startsWith(`${rootDirectory}${path.sep}`)) {
    sendError(response, 403, "Access denied.");
    return;
  }

  try {
    const fileInfo = await stat(filePath);
    if (!fileInfo.isFile()) {
      sendError(response, 404, "File not found.");
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream"
    });
    if (request.method === "HEAD") {
      response.end();
    } else {
      createReadStream(filePath).pipe(response);
    }
  } catch (error) {
    if (error.code === "ENOENT") {
      sendError(response, 404, "File not found.");
      return;
    }

    console.error("Could not serve frontend file:", error.message);
    sendError(response, 500, "Could not serve the frontend.");
  }
}

const server = createServer((request, response) => {
  if (request.url?.startsWith("/api/")) {
    proxyApiRequest(request, response);
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    sendError(response, 405, "Method not allowed.");
    return;
  }

  serveStaticFile(request, response);
});

server.listen(frontendPort, "127.0.0.1", () => {
  console.log(`Frontend running at http://127.0.0.1:${frontendPort}`);
  console.log(`API requests are proxied to http://localhost:${backendPort}`);
});
