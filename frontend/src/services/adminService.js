const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5001/api/admins";

async function requestApi(url, options) {
  const response = await fetch(url, options);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "The request could not be completed.");
  }

  return result;
}

export function getAdmins() {
  return requestApi(API_URL);
}

export function createAdmin(admin) {
  return requestApi(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(admin)
  });
}

export function updateAdmin(id, admin) {
  return requestApi(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(admin)
  });
}

export function deleteAdmin(id) {
  return requestApi(`${API_URL}/${id}`, {
    method: "DELETE"
  });
}
