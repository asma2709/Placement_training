import { useEffect, useMemo, useRef, useState } from "react";
import {
  createProduct,
  createUser,
  deleteProduct,
  deleteUser,
  deleteUserImage,
  getProducts,
  getUsers,
  updateProduct,
  updateUser,
  uploadUserImage
} from "./services/api.js";

const blankProduct = {
  name: "",
  category: "",
  price: "",
  stock: "",
  availability: "Available"
};

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(Number(value) || 0);
}

function App() {
  const [products, setProducts] = useState([]);
  const [productForm, setProductForm] = useState(blankProduct);
  const [editingId, setEditingId] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [apiOnline, setApiOnline] = useState(false);
  const [notice, setNotice] = useState(null);
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [userForm, setUserForm] = useState({ name: "", email: "", role: "Member" });
  const [editingUserId, setEditingUserId] = useState("");
  const [userId, setUserId] = useState("");
  const [createdUser, setCreatedUser] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [userBusy, setUserBusy] = useState(false);
  const imageInputRef = useRef(null);

  async function refreshUsers() {
    setUsersLoading(true);
    try {
      setUsers(await getUsers());
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setUsersLoading(false);
    }
  }

  async function refreshProducts() {
    setLoading(true);
    try {
      const result = await getProducts();
      setProducts(result);
      setApiOnline(true);
    } catch (error) {
      setApiOnline(false);
      setNotice({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshProducts();
    refreshUsers();
  }, []);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return undefined;
    }

    const preview = URL.createObjectURL(imageFile);
    setImagePreview(preview);
    return () => URL.revokeObjectURL(preview);
  }, [imageFile]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) =>
      [product.name, product.category, product.availability]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [products, search]);
  const selectedUser = users.find((user) => user._id === userId);

  const totalStock = products.reduce(
    (total, product) => total + (Number(product.stock) || 0),
    0
  );
  const lowStockCount = products.filter(
    (product) => Number(product.stock) <= 5
  ).length;

  function showNotice(type, text) {
    setNotice({ type, text });
  }

  function updateProductField(event) {
    const { name, value } = event.target;
    setProductForm((current) => ({ ...current, [name]: value }));
  }

  async function submitProduct(event) {
    event.preventDefault();
    const product = {
      ...productForm,
      price: Number(productForm.price),
      stock: Number(productForm.stock)
    };

    try {
      if (editingId) {
        await updateProduct(editingId, product);
        showNotice("success", "Product updated.");
      } else {
        await createProduct(product);
        showNotice("success", "Product added to your inventory.");
      }

      setProductForm(blankProduct);
      setEditingId("");
      await refreshProducts();
    } catch (error) {
      showNotice("error", error.message);
    }
  }

  function startEditing(product) {
    setEditingId(product._id);
    setProductForm({
      name: product.name || "",
      category: product.category || "",
      price: product.price ?? "",
      stock: product.stock ?? "",
      availability: product.availability || "Available"
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEditing() {
    setEditingId("");
    setProductForm(blankProduct);
  }

  async function removeProduct(product) {
    if (!window.confirm(`Delete "${product.name}" from the inventory?`)) {
      return;
    }

    try {
      await deleteProduct(product._id);
      showNotice("success", "Product deleted.");
      await refreshProducts();
    } catch (error) {
      showNotice("error", error.message);
    }
  }

  async function submitUser(event) {
    event.preventDefault();
    setUserBusy(true);

    try {
      const result = editingUserId
        ? await updateUser(editingUserId, userForm)
        : await createUser(userForm);
      const user = result.user;
      if (!user?._id) {
        throw new Error("The server saved the profile but did not return an ID.");
      }

      setCreatedUser(user);
      setUserId(user._id);
      setImageFile(null);
      if (imageInputRef.current) imageInputRef.current.value = "";
      setUserForm({ name: "", email: "", role: "Member" });
      setEditingUserId("");
      showNotice("success", editingUserId ? "Profile updated." : "Profile created.");
      await refreshUsers();
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setUserBusy(false);
    }
  }

  function startEditingUser(user) {
    setEditingUserId(user._id);
    setUserForm({
      name: user.name || "",
      email: user.email || "",
      role: user.role || "Member"
    });
    window.scrollTo({ top: document.getElementById("users")?.offsetTop || 0, behavior: "smooth" });
  }

  function cancelEditingUser() {
    setEditingUserId("");
    setUserForm({ name: "", email: "", role: "Member" });
  }

  async function removeUser(user) {
    if (!window.confirm(`Delete the profile for "${user.name}"?`)) {
      return;
    }

    try {
      await deleteUser(user._id);
      if (userId === user._id) {
        setUserId("");
        setCreatedUser(null);
        setImageFile(null);
        if (imageInputRef.current) imageInputRef.current.value = "";
      }
      if (editingUserId === user._id) {
        cancelEditingUser();
      }
      showNotice("success", "User profile deleted.");
      await refreshUsers();
    } catch (error) {
      showNotice("error", error.message);
    }
  }

  function selectUserForUpload(user) {
    setUserId(user._id);
    setCreatedUser(user);
    setImageFile(null);
    if (imageInputRef.current) imageInputRef.current.value = "";
    showNotice("success", `${user.name}'s profile selected for image upload.`);
  }

  async function submitImage(event) {
    event.preventDefault();
    if (!userId.trim()) {
      showNotice("error", "Enter or create a user before uploading an image.");
      return;
    }
    if (!imageFile) {
      showNotice("error", "Choose an image file first.");
      return;
    }

    setUserBusy(true);
    try {
      await uploadUserImage(userId.trim(), imageFile);
      setImageFile(null);
      if (imageInputRef.current) imageInputRef.current.value = "";
      showNotice("success", "Profile image saved successfully.");
      await refreshUsers();
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setUserBusy(false);
    }
  }

  async function removeUserImage() {
    if (!selectedUser) {
      showNotice("error", "Select an existing profile before removing its image.");
      return;
    }

    setUserBusy(true);
    try {
      await deleteUserImage(selectedUser._id);
      setImageFile(null);
      if (imageInputRef.current) imageInputRef.current.value = "";
      showNotice("success", "Profile image deleted.");
      await refreshUsers();
    } catch (error) {
      showNotice("error", error.message);
    } finally {
      setUserBusy(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Task Store home">
          <span className="brand-mark">T</span>
          <span>task<span className="brand-light">store</span></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#inventory">Inventory</a>
          <a className="nav-link" href="#users">User profiles</a>
        </nav>
        <div className={`api-indicator ${apiOnline ? "online" : "offline"}`}>
          <span className="status-dot" />
          {apiOnline ? "API connected" : loading ? "Connecting…" : "API offline"}
        </div>
      </header>

      <main id="top" className="page-content">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">WORKSPACE / TASK API</p>
            <h1>Inventory, in good order.</h1>
            <p className="welcome-copy">
              Manage your products and user image uploads from one place.
            </p>
          </div>
          <button className="button button-secondary refresh-button" type="button" onClick={refreshProducts}>
            <span aria-hidden="true">↻</span> Refresh data
          </button>
        </section>

        {notice && (
          <div className={`notice ${notice.type}`} role="status">
            <span>{notice.text}</span>
            <button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}>
              ×
            </button>
          </div>
        )}

        <section className="stats-grid" aria-label="Inventory summary">
          <article className="stat-card">
            <span className="stat-icon mint">▦</span>
            <div>
              <p className="stat-label">Total products</p>
              <p className="stat-value">{products.length}</p>
            </div>
            <span className="stat-caption">in catalogue</span>
          </article>
          <article className="stat-card">
            <span className="stat-icon lavender">▤</span>
            <div>
              <p className="stat-label">Units in stock</p>
              <p className="stat-value">{totalStock.toLocaleString()}</p>
            </div>
            <span className="stat-caption">across products</span>
          </article>
          <article className="stat-card">
            <span className="stat-icon peach">!</span>
            <div>
              <p className="stat-label">Low stock</p>
              <p className="stat-value">{lowStockCount}</p>
            </div>
            <span className="stat-caption">5 units or fewer</span>
          </article>
        </section>

        <section id="inventory" className="content-grid">
          <article className="panel product-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">CATALOGUE</p>
                <h2>Products</h2>
              </div>
              <span className="count-pill">{products.length} items</span>
            </div>

            <div className="table-tools">
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <button className="button button-quiet" type="button" onClick={refreshProducts} disabled={loading}>
                {loading ? "Loading…" : "Reload"}
              </button>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr key={product._id}>
                      <td>
                        <div className="product-name">{product.name}</div>
                        <div className="product-category">{product.category || "Uncategorized"}</div>
                      </td>
                      <td className="price-cell">{formatPrice(product.price)}</td>
                      <td>{product.stock}</td>
                      <td>
                        <span className={`availability ${product.availability === "Out of Stock" ? "unavailable" : ""}`}>
                          <span /> {product.availability || "Available"}
                        </span>
                      </td>
                      <td className="actions-cell">
                        <button className="text-button" type="button" onClick={() => startEditing(product)}>
                          Edit
                        </button>
                        <button className="text-button delete-button" type="button" onClick={() => removeProduct(product)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!loading && filteredProducts.length === 0 && (
                    <tr>
                      <td className="empty-cell" colSpan="5">
                        {search ? "No products match your search." : "No products yet. Add your first product using the form."}
                      </td>
                    </tr>
                  )}
                  {loading && (
                    <tr>
                      <td className="empty-cell" colSpan="5">Loading products…</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>

          <aside className="panel form-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">{editingId ? "UPDATE ITEM" : "NEW ITEM"}</p>
                <h2>{editingId ? "Edit product" : "Add a product"}</h2>
              </div>
              <span className="form-mark" aria-hidden="true">{editingId ? "✎" : "+"}</span>
            </div>
            <form className="stacked-form" onSubmit={submitProduct}>
              <label>
                Product name
                <input
                  name="name"
                  value={productForm.name}
                  onChange={updateProductField}
                  placeholder="e.g. Notebook"
                  required
                />
              </label>
              <label>
                Category <span className="optional">Optional</span>
                <input
                  name="category"
                  value={productForm.category}
                  onChange={updateProductField}
                  placeholder="e.g. Stationery"
                />
              </label>
              <div className="form-row">
                <label>
                  Price
                  <div className="input-prefix">
                    <span>$</span>
                    <input
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      value={productForm.price}
                      onChange={updateProductField}
                      placeholder="0.00"
                      required
                    />
                  </div>
                </label>
                <label>
                  Stock
                  <input
                    name="stock"
                    type="number"
                    step="1"
                    value={productForm.stock}
                    onChange={updateProductField}
                    placeholder="0"
                    required
                  />
                </label>
              </div>
              <label>
                Availability
                <select
                  name="availability"
                  value={productForm.availability}
                  onChange={updateProductField}
                >
                  <option>Available</option>
                  <option>Out of Stock</option>
                </select>
              </label>
              <button className="button button-primary full-button" type="submit">
                {editingId ? "Save changes" : "Add product"} <span aria-hidden="true">→</span>
              </button>
              {editingId && (
                <button className="button button-quiet full-button" type="button" onClick={cancelEditing}>
                  Cancel editing
                </button>
              )}
            </form>
            <p className="form-footnote">Changes are saved to your connected MongoDB database.</p>
          </aside>
        </section>

        <section id="users" className="upload-section">
          <div className="section-intro">
            <p className="eyebrow">USER MANAGEMENT</p>
            <h2>User profiles</h2>
            <p>Create, view, edit, and delete profiles, or select a profile to manage its image.</p>
          </div>

          <article className="panel profile-list-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">DIRECTORY</p>
                <h3>All users</h3>
              </div>
              <button
                className="button button-quiet"
                type="button"
                onClick={refreshUsers}
                disabled={usersLoading}
              >
                {usersLoading ? "Loading…" : "Reload"}
              </button>
            </div>
            <div className="table-wrap">
              <table className="profiles-table">
                <thead>
                  <tr>
                    <th>Profile</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Image</th>
                    <th><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>
                        <div className="profile-identity">
                          {user.fileUrl ? (
                            <img src={user.fileUrl} alt="" />
                          ) : (
                            <span className="profile-avatar">
                              {user.name?.charAt(0).toUpperCase() || "U"}
                            </span>
                          )}
                          <span className="product-name">{user.name}</span>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td><span className="role-pill">{user.role || "Member"}</span></td>
                      <td>{user.fileUrl ? "Uploaded" : "Not set"}</td>
                      <td className="actions-cell">
                        <button
                          className="text-button"
                          type="button"
                          onClick={() => selectUserForUpload(user)}
                        >
                          Use
                        </button>
                        <button
                          className="text-button"
                          type="button"
                          onClick={() => startEditingUser(user)}
                        >
                          Edit
                        </button>
                        <button
                          className="text-button delete-button"
                          type="button"
                          onClick={() => removeUser(user)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!usersLoading && users.length === 0 && (
                    <tr>
                      <td className="empty-cell" colSpan="5">
                        No user profiles yet. Create one below.
                      </td>
                    </tr>
                  )}
                  {usersLoading && (
                    <tr>
                      <td className="empty-cell" colSpan="5">Loading user profiles…</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>

          <div className="upload-grid">
            <article className="panel user-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">{editingUserId ? "UPDATE PROFILE" : "NEW PROFILE"}</p>
                  <h3>{editingUserId ? "Edit profile" : "Create profile"}</h3>
                </div>
                <span className="step-number">1</span>
              </div>
              <form className="stacked-form" onSubmit={submitUser}>
                <label>
                  Full name
                  <input
                    value={userForm.name}
                    onChange={(event) => setUserForm({ ...userForm, name: event.target.value })}
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    required
                  />
                </label>
                <label>
                  Email address
                  <input
                    type="email"
                    value={userForm.email}
                    onChange={(event) => setUserForm({ ...userForm, email: event.target.value })}
                    placeholder="alex@example.com"
                    autoComplete="email"
                    required
                  />
                </label>
                <label>
                  Role
                  <select
                    value={userForm.role}
                    onChange={(event) => setUserForm({ ...userForm, role: event.target.value })}
                  >
                    <option>Member</option>
                    <option>Admin</option>
                  </select>
                </label>
                <button className="button button-secondary full-button" type="submit" disabled={userBusy}>
                  {userBusy
                    ? "Saving…"
                    : editingUserId
                      ? "Save profile"
                      : "Create profile"}{" "}
                  <span aria-hidden="true">→</span>
                </button>
                {editingUserId && (
                  <button className="button button-quiet full-button" type="button" onClick={cancelEditingUser}>
                    Cancel editing
                  </button>
                )}
              </form>
              {createdUser && (
                <div className="created-user">
                  <span className="created-check">✓</span>
                  <div>
                    <strong>{createdUser.name}</strong>
                    <code>{createdUser._id}</code>
                  </div>
                </div>
              )}
            </article>

            <article className="panel image-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">STEP 02</p>
                  <h3>Profile image</h3>
                </div>
                <span className="step-number">2</span>
              </div>
              <form className="stacked-form" onSubmit={submitImage}>
                <label>
                  User ID
                  <input
                    value={userId}
                    onChange={(event) => setUserId(event.target.value)}
                    placeholder="Paste an existing user ID"
                    required
                  />
                </label>
                <label className="file-drop">
                  <input
                    type="file"
                    ref={imageInputRef}
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(event) => setImageFile(event.target.files?.[0] || null)}
                  />
                  <span className="file-icon" aria-hidden="true">↑</span>
                  <strong>{imageFile ? imageFile.name : "Choose an image"}</strong>
                  <span>JPEG, PNG or WebP · up to 5 MB</span>
                </label>
                {imagePreview && (
                  <div className="image-preview">
                    <img src={imagePreview} alt="Selected image preview" />
                    <span>Preview</span>
                  </div>
                )}
                <button className="button button-primary full-button" type="submit" disabled={userBusy}>
                  {userBusy
                    ? "Saving…"
                    : selectedUser?.fileUrl
                      ? "Update profile image"
                      : "Upload profile image"}{" "}
                  <span aria-hidden="true">→</span>
                </button>
                {selectedUser?.fileUrl && (
                  <button
                    className="button button-quiet full-button"
                    type="button"
                    onClick={removeUserImage}
                    disabled={userBusy}
                  >
                    Delete profile image
                  </button>
                )}
              </form>
              {selectedUser?.fileUrl && (
                <div className="upload-success">
                  <img src={selectedUser.fileUrl} alt={`${selectedUser.name}'s profile`} />
                  <div>
                    <strong>Current profile image</strong>
                    <a href={selectedUser.fileUrl} target="_blank" rel="noreferrer">View image ↗</a>
                  </div>
                </div>
              )}
            </article>
          </div>
        </section>

        <footer className="page-footer">
          <span>Task Store</span>
          <span>Products API · User profile management</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
