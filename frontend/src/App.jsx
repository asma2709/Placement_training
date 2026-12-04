import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createAdmin,
  deleteAdmin,
  getAdmins,
  updateAdmin
} from "./services/adminService.js";
import "./App.css";

const emptyForm = { name: "", email: "", password: "" };

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function App() {
  const [admins, setAdmins] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingAdminId, setDeletingAdminId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadAdmins = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setAdmins(await getAdmins());
    } catch (requestError) {
      setError(requestError.message || "Unable to load administrators.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    getAdmins()
      .then((result) => {
        if (active) setAdmins(result);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Unable to load administrators.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function openCreateForm() {
    setEditingAdmin(null);
    setForm(emptyForm);
    setError("");
    setNotice("");
    setShowForm(true);
  }

  function openEditForm(admin) {
    setEditingAdmin(admin);
    setForm({ name: admin.name, email: admin.email, password: "" });
    setError("");
    setNotice("");
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    const payload = {
      name: form.name.trim(),
      email: form.email.trim()
    };

    if (!editingAdmin || form.password) {
      payload.password = form.password;
    }

    try {
      const result = editingAdmin
        ? await updateAdmin(editingAdmin._id, payload)
        : await createAdmin(payload);

      setShowForm(false);
      setNotice(result.message || "Administrator saved successfully.");
      await loadAdmins();
    } catch (requestError) {
      setError(requestError.message || "Unable to save administrator.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(admin) {
    if (!window.confirm(`Delete administrator "${admin.name}"? This cannot be undone.`)) {
      return;
    }

    setDeletingAdminId(admin._id);
    setError("");
    setNotice("");

    try {
      const result = await deleteAdmin(admin._id);
      setAdmins((currentAdmins) =>
        currentAdmins.filter((currentAdmin) => currentAdmin._id !== admin._id)
      );
      setNotice(result.message || "Administrator deleted successfully.");
    } catch (requestError) {
      setError(requestError.message || "Unable to delete administrator.");
    } finally {
      setDeletingAdminId(null);
    }
  }

  const visibleAdmins = useMemo(() => {
    const query = search.trim().toLowerCase();
    return admins.filter((admin) =>
      `${admin.name} ${admin.email}`.toLowerCase().includes(query)
    );
  }, [admins, search]);

  return (
    <main className="admin-app">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Adminly home">
          <span className="brand-mark">A</span>
          <span>Adminly</span>
        </a>
        <span className="api-status">Administrator management</span>
      </header>

      <div className="dashboard">
        <section className="page-heading">
          <div>
            <p className="eyebrow">BACKEND DAY 6 · ADMIN API</p>
            <h1>Administrators</h1>
            <p className="page-subtitle">
              Create, view, update, and remove administrator accounts.
            </p>
          </div>
          <button className="primary-button" onClick={openCreateForm} type="button">
            <span aria-hidden="true">+</span> Add administrator
          </button>
        </section>

        <section className="summary-card" aria-label="Administrator count">
          <span className="summary-icon" aria-hidden="true">♙</span>
          <div>
            <strong>{admins.length}</strong>
            <span>{admins.length === 1 ? "Administrator" : "Administrators"}</span>
          </div>
        </section>

        {error && (
          <div className="message error-message" role="alert">
            <span>{error}</span>
            <button type="button" onClick={loadAdmins}>Retry</button>
          </div>
        )}
        {notice && !error && (
          <p className="message success-message" role="status">{notice}</p>
        )}

        {showForm && (
          <section className="form-panel" aria-labelledby="form-title">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">{editingAdmin ? "UPDATE ACCOUNT" : "NEW ACCOUNT"}</p>
                <h2 id="form-title">
                  {editingAdmin ? "Edit administrator" : "Add administrator"}
                </h2>
              </div>
              <button
                className="close-button"
                onClick={() => setShowForm(false)}
                disabled={saving}
                type="button"
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
              <label>
                Full name
                <input
                  autoComplete="name"
                  minLength={3}
                  maxLength={50}
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="e.g. Alex Morgan"
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  autoComplete="email"
                  maxLength={100}
                  required
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder="alex@example.com"
                />
              </label>
              <label>
                {editingAdmin ? "New password (optional)" : "Password"}
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={100}
                  required={!editingAdmin}
                  value={form.password}
                  onChange={(event) => setForm({ ...form, password: event.target.value })}
                  placeholder={editingAdmin ? "Leave blank to keep current password" : "At least 8 characters"}
                />
              </label>
              <div className="form-actions">
                <button
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                  type="button"
                >
                  Cancel
                </button>
                <button className="primary-button" disabled={saving} type="submit">
                  {saving ? "Saving..." : editingAdmin ? "Save changes" : "Create account"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="admin-panel" aria-label="Administrator accounts">
          <div className="panel-heading">
            <div>
              <h2>All administrators</h2>
              <p>Data is loaded from the backend_day6 admin API.</p>
            </div>
            <button
              className="secondary-button"
              onClick={loadAdmins}
              disabled={loading}
              type="button"
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>

          <div className="table-toolbar">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or email"
              aria-label="Search administrators"
            />
            <span>{visibleAdmins.length} shown</span>
          </div>

          {loading ? (
            <p className="empty-state">Loading administrators...</p>
          ) : visibleAdmins.length === 0 ? (
            <p className="empty-state">
              {admins.length ? "No matching administrators." : "No administrators yet."}
            </p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleAdmins.map((admin) => (
                    <tr key={admin._id}>
                      <td>
                        <span className="admin-identity">
                          <span className="admin-avatar">{getInitials(admin.name)}</span>
                          {admin.name}
                        </span>
                      </td>
                      <td>{admin.email}</td>
                      <td>{formatDate(admin.createdAt)}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            className="edit-button"
                            onClick={() => openEditForm(admin)}
                            type="button"
                          >
                            Edit
                          </button>
                          <button
                            className="delete-button"
                            onClick={() => handleDelete(admin)}
                            disabled={deletingAdminId !== null}
                            type="button"
                          >
                            {deletingAdminId === admin._id ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
