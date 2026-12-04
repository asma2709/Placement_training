const authView = document.querySelector("#auth-view");
const dashboardView = document.querySelector("#dashboard-view");
const authForm = document.querySelector("#auth-form");
const adminUserForm = document.querySelector("#admin-user-form");
const adminUserPanel = document.querySelector("#admin-user-panel");
const nameField = document.querySelector("#name-field");
const roleField = document.querySelector("#role-field");
const roleSelect = authForm.elements.role;
const adminInviteField = document.querySelector("#admin-invite-field");
const adminInviteInput = authForm.elements.adminInviteCode;
const loginTab = document.querySelector("#login-tab");
const registerTab = document.querySelector("#register-tab");
const authMessage = document.querySelector("#auth-message");
const dashboardMessage = document.querySelector("#dashboard-message");
const resultOutput = document.querySelector("#result-output");
const submitButton = document.querySelector("#submit-button");

let mode = "login";
let sessionToken = sessionStorage.getItem("day8-token") || "";
let currentUser = readStoredUser();

function readStoredUser() {
  try {
    return JSON.parse(sessionStorage.getItem("day8-user") || "null");
  } catch {
    sessionStorage.removeItem("day8-user");
    return null;
  }
}

function setNotice(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("notice-error", isError);
  element.hidden = !message;
}

function setMode(nextMode) {
  mode = nextMode;
  const isRegister = mode === "register";
  nameField.hidden = !isRegister;
  nameField.querySelector("input").required = isRegister;
  nameField.querySelector("input").autocomplete = isRegister ? "name" : "off";
  authForm.elements.password.autocomplete = isRegister ? "new-password" : "current-password";
  loginTab.classList.toggle("active", !isRegister);
  registerTab.classList.toggle("active", isRegister);
  loginTab.setAttribute("aria-selected", String(!isRegister));
  registerTab.setAttribute("aria-selected", String(isRegister));
  document.querySelector("#form-eyebrow").textContent = isRegister ? "GET STARTED" : "YOUR ACCOUNT";
  document.querySelector("#form-title").textContent = isRegister ? "Create your account" : "Welcome back";
  document.querySelector("#form-subtitle").textContent = isRegister
    ? "Choose a role for your account."
    : "Choose the role saved to your account.";
  document.querySelector("#role-help").textContent = isRegister
    ? "Admin sign-up requires a private invite code configured by the backend owner."
    : "The selected role must match the role saved on your account.";
  roleField.hidden = false;
  updateAdminInviteField();
  submitButton.innerHTML = isRegister
    ? 'Create account <span aria-hidden="true">→</span>'
    : 'Sign in <span aria-hidden="true">→</span>';
  setNotice(authMessage, "");
}

function updateAdminInviteField() {
  const needsInviteCode = mode === "register" && roleSelect.value === "admin";
  adminInviteField.hidden = !needsInviteCode;
  adminInviteInput.required = needsInviteCode;
}

function renderSession() {
  const isSignedIn = Boolean(sessionToken && currentUser);
  authView.hidden = isSignedIn;
  dashboardView.hidden = !isSignedIn;

  if (!isSignedIn) return;

  const name = currentUser.name || "User";
  document.querySelector("#user-name").textContent = name;
  document.querySelector("#user-email").textContent = currentUser.email || "";
  document.querySelector("#user-role").textContent = currentUser.role || "user";
  document.querySelector("#user-avatar").textContent =
    name.trim().charAt(0).toUpperCase() || "U";
  adminUserPanel.hidden = currentUser.role !== "admin";
}

async function requestJson(path, { method = "GET", body, authenticated = false } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (authenticated && sessionToken) headers.Authorization = `Bearer ${sessionToken}`;

  let response;
  try {
    response = await fetch(path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  } catch {
    throw new Error("Cannot reach the API. Make sure day8_backend is running on port 5001.");
  }

  const responseText = await response.text();
  let data;
  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    data = { message: response.statusText || "The API returned an unreadable response." };
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}.`);
  }

  return data;
}

loginTab.addEventListener("click", () => setMode("login"));
registerTab.addEventListener("click", () => setMode("register"));
roleSelect.addEventListener("change", updateAdminInviteField);

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setNotice(authMessage, "");
  submitButton.disabled = true;
  submitButton.textContent = mode === "register" ? "Creating account…" : "Signing in…";

  const formData = new FormData(authForm);
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const role = String(formData.get("role") || "user");
  const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
  const body = mode === "register"
    ? {
        name: String(formData.get("name") || "").trim(),
        email,
        password,
        role,
        adminInviteCode: String(formData.get("adminInviteCode") || "")
      }
    : { email, password, role };

  try {
    const data = await requestJson(endpoint, { method: "POST", body });

    if (mode === "register") {
      authForm.reset();
      authForm.elements.email.value = email;
      setMode("login");
      setNotice(authMessage, "Account created. Sign in with your new credentials.");
    } else {
      sessionToken = data.token;
      currentUser = data.user;
      sessionStorage.setItem("day8-token", sessionToken);
      sessionStorage.setItem("day8-user", JSON.stringify(currentUser));
      resultOutput.textContent = "Choose a protected route to test your access.";
      setNotice(dashboardMessage, "");
      setMode("login");
      renderSession();
    }
  } catch (error) {
    setNotice(authMessage, error.message, true);
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = mode === "register"
      ? 'Create account <span aria-hidden="true">→</span>'
      : 'Sign in <span aria-hidden="true">→</span>';
  }
});

adminUserForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setNotice(dashboardMessage, "");

  const submitButton = adminUserForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Creating account…";

  const formData = new FormData(adminUserForm);
  const body = {
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    password: String(formData.get("password") || ""),
    role: String(formData.get("role") || "")
  };

  try {
    const data = await requestJson("/api/users", {
      method: "POST",
      body,
      authenticated: true
    });
    adminUserForm.reset();
    resultOutput.textContent = JSON.stringify(data, null, 2);
    setNotice(dashboardMessage, `${data.user.name} created with the ${data.user.role} role.`);
  } catch (error) {
    setNotice(dashboardMessage, error.message, true);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Create account";
  }
});

document.querySelectorAll("[data-route]").forEach((button) => {
  button.addEventListener("click", async () => {
    const path = button.dataset.route;
    const originalText = button.querySelector("strong").textContent;
    button.disabled = true;
    button.querySelector("strong").textContent = "Checking access…";
    setNotice(dashboardMessage, "");
    resultOutput.textContent = `GET ${path}…`;

    try {
      const data = await requestJson(path, { authenticated: true });
      resultOutput.textContent = JSON.stringify(data, null, 2);
      setNotice(dashboardMessage, `${originalText}: access granted.`);
    } catch (error) {
      resultOutput.textContent = error.message;
      setNotice(dashboardMessage, `${originalText}: ${error.message}`, true);
    } finally {
      button.disabled = false;
      button.querySelector("strong").textContent = originalText;
    }
  });
});

document.querySelector("#signout-button").addEventListener("click", () => {
  sessionToken = "";
  currentUser = null;
  sessionStorage.removeItem("day8-token");
  sessionStorage.removeItem("day8-user");
  authForm.reset();
  setMode("login");
  setNotice(dashboardMessage, "");
  renderSession();
});

if (sessionToken && !currentUser) {
  sessionToken = "";
  sessionStorage.removeItem("day8-token");
}

renderSession();
