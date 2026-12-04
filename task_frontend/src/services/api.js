async function request(path, options = {}) {
  const response = await fetch(path, options);
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" && payload !== null
        ? payload.message
        : payload;
    throw new Error(message || `Request failed (${response.status})`);
  }

  return payload;
}

export function getProducts() {
  return request("/api/products");
}

export function createProduct(product) {
  return request("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });
}

export function updateProduct(id, product) {
  return request(`/api/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });
}

export function deleteProduct(id) {
  return request(`/api/products/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });
}

export function createUser(user) {
  return request("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
}

export function getUsers() {
  return request("/api/users");
}

export function updateUser(id, user) {
  return request(`/api/users/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
}

export function deleteUser(id) {
  return request(`/api/users/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });
}

export function uploadUserImage(userId, file) {
  const body = new FormData();
  body.append("file", file);

  return request(`/api/users/${encodeURIComponent(userId)}/upload`, {
    method: "POST",
    body
  });
}

export function deleteUserImage(userId) {
  return request(`/api/users/${encodeURIComponent(userId)}/image`, {
    method: "DELETE"
  });
}
