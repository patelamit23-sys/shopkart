import { useState, useEffect } from "react"
import api from "../api.js"

const emptyForm = {
  name: "",
  brand: "",
  category: "Electronics",
  price: "",
  mrp: "",
  stock: "",
  image: "",
  description: "",
}

const CATEGORY_OPTIONS = [
  "Smartphones",
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Books",
  "Toys",
  "Sports",
]

export default function AdminPanel() {
  const [products, setProducts] = useState([])
  const [users, setUsers] = useState([])
  const [orders, setOrders] = useState([])

  const [loadingProducts, setLoadingProducts] = useState(true)
  const [loadingUsers, setLoadingUsers] = useState(true)
  const [loadingOrders, setLoadingOrders] = useState(true)

  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState("")

  // =========================
  // LOAD PRODUCTS
  // =========================
  const loadProducts = async () => {
    try {
      setLoadingProducts(true)

      const res = await api.get("/products")

      setProducts(res.data)
    } catch (err) {
      console.error("Products error:", err)

      setError(
        "Failed to load products. Is the backend running?"
      )
    } finally {
      setLoadingProducts(false)
    }
  }

  // =========================
  // LOAD USERS
  // =========================
  const loadUsers = async () => {
    try {
      setLoadingUsers(true)

      const res = await api.get("/users")

      setUsers(res.data)
    } catch (err) {
      console.error("Users error:", err)

      setError(
        "Failed to load users."
      )
    } finally {
      setLoadingUsers(false)
    }
  }

  // =========================
  // LOAD ORDERS
  // =========================
  const loadOrders = async () => {
    try {
      setLoadingOrders(true)

      const res = await api.get("/orders")

      setOrders(res.data)
    } catch (err) {
      console.error("Orders error:", err)

      setError(
        "Failed to load orders."
      )
    } finally {
      setLoadingOrders(false)
    }
  }

  // =========================
  // LOAD EVERYTHING
  // =========================
  useEffect(() => {
    loadProducts()
    loadUsers()
    loadOrders()
  }, [])

  // =========================
  // FORM CHANGE
  // =========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  // =========================
  // RESET FORM
  // =========================
  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  // =========================
  // ADD / UPDATE PRODUCT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")

    if (!form.name || !form.price) {
      setError("Product name and price are required.")
      return
    }

    const payload = {
      ...form,

      price: Number(form.price),

      mrp:
        Number(form.mrp) ||
        Number(form.price),

      stock:
        Number(form.stock) || 0,

      image:
        form.image ||
        `https://placehold.co/500x500/4C1D95/ffffff?text=${encodeURIComponent(
          form.name
        )}`,
    }

    try {
      if (editingId) {
        await api.put(
          `/products/${editingId}`,
          payload
        )
      } else {
        await api.post(
          "/products",
          payload
        )
      }

      resetForm()

      await loadProducts()

    } catch (err) {
      console.error(err)

      setError(
        "Failed to save product: " +
          (err.response?.data?.message ||
            err.message)
      )
    }
  }

  // =========================
  // EDIT PRODUCT
  // =========================
  const handleEdit = (product) => {
    setForm({
      name: product.name || "",
      brand: product.brand || "",
      category:
        product.category ||
        "Electronics",
      price: product.price || "",
      mrp: product.mrp || "",
      stock: product.stock || "",
      image: product.image || "",
      description:
        product.description || "",
    })

    setEditingId(product._id)

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  // =========================
  // DELETE PRODUCT
  // =========================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) {
      return
    }

    try {
      await api.delete(
        `/products/${id}`
      )

      if (editingId === id) {
        resetForm()
      }

      await loadProducts()

    } catch (err) {
      console.error(err)

      setError(
        "Failed to delete product: " +
          (err.response?.data?.message ||
            err.message)
      )
    }
  }

  // =========================
  // STATUS BADGE
  // =========================
  const getStatusClass = (status) => {
    switch (status) {
      case "Placed":
        return "bg-blue-100 text-blue-700"

      case "Processing":
        return "bg-yellow-100 text-yellow-700"

      case "Shipped":
        return "bg-purple-100 text-purple-700"

      case "Delivered":
        return "bg-green-100 text-green-700"

      case "Cancelled":
        return "bg-red-100 text-red-700"

      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">

      {/* ================= HEADER ================= */}

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-flipdark">
          Admin Panel
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Manage products, users and customer orders.
        </p>
      </div>

      {/* ================= ERROR ================= */}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3 mb-5">
          {error}

          <button
            onClick={() => setError("")}
            className="ml-3 font-bold"
          >
            ×
          </button>
        </div>
      )}

      {/* ================= SUMMARY CARDS ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-sm text-gray-500">
            Total Products
          </p>

          <p className="text-3xl font-bold text-flipblue mt-2">
            {products.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-sm text-gray-500">
            Registered Users
          </p>

          <p className="text-3xl font-bold text-flipgreen mt-2">
            {users.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-sm text-gray-500">
            Total Orders
          </p>

          <p className="text-3xl font-bold text-purple-600 mt-2">
            {orders.length}
          </p>
        </div>

      </div>

      {/* =====================================================
          PRODUCTS
      ====================================================== */}

      <section className="mb-10">

        <div className="flex items-center justify-between mb-4">

          <div>
            <h2 className="text-xl font-semibold text-flipdark">
              Product Management
            </h2>

            <p className="text-sm text-gray-500">
              Add, edit or remove products.
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">

          {/* PRODUCT FORM */}

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow-sm p-5 h-fit space-y-3"
          >

            <h3 className="font-medium text-flipdark mb-2">
              {editingId
                ? "Edit Product"
                : "Add New Product"}
            </h3>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Product name"
              required
              className="w-full border rounded-xl px-3 py-2 text-sm outline-none focus:border-flipblue"
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border rounded-xl px-3 py-2 text-sm outline-none focus:border-flipblue"
            >
              {CATEGORY_OPTIONS.map(
                (cat) => (
                  <option
                    key={cat}
                    value={cat}
                  >
                    {cat}
                  </option>
                )
              )}
            </select>

            {form.category ===
              "Smartphones" && (
              <input
                name="brand"
                value={form.brand}
                onChange={handleChange}
                placeholder="Brand"
                className="w-full border rounded-xl px-3 py-2 text-sm outline-none focus:border-flipblue"
              />
            )}

            <div className="flex gap-3">

              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="Price (₹)"
                required
                className="w-1/2 border rounded-xl px-3 py-2 text-sm outline-none focus:border-flipblue"
              />

              <input
                name="mrp"
                type="number"
                value={form.mrp}
                onChange={handleChange}
                placeholder="MRP (₹)"
                className="w-1/2 border rounded-xl px-3 py-2 text-sm outline-none focus:border-flipblue"
              />

            </div>

            <input
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock quantity"
              className="w-full border rounded-xl px-3 py-2 text-sm outline-none focus:border-flipblue"
            />

            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Image URL"
              className="w-full border rounded-xl px-3 py-2 text-sm outline-none focus:border-flipblue"
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              rows={3}
              className="w-full border rounded-xl px-3 py-2 text-sm outline-none focus:border-flipblue"
            />

            <div className="flex gap-2">

              <button
                type="submit"
                className="flex-1 bg-flipblue text-white font-semibold py-2.5 rounded-xl hover:opacity-90"
              >
                {editingId
                  ? "Update Product"
                  : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 border rounded-xl text-sm hover:bg-flipbg"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

          {/* PRODUCT TABLE */}

          <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

            {loadingProducts ? (
              <p className="p-6 text-gray-500 text-sm">
                Loading products...
              </p>
            ) : products.length === 0 ? (
              <p className="p-6 text-gray-500 text-sm">
                No products found.
              </p>
            ) : (
              <table className="w-full text-sm">

                <thead className="bg-flipbg text-gray-600 text-left">
                  <tr>
                    <th className="p-3">
                      Product
                    </th>
                    <th className="p-3">
                      Category
                    </th>
                    <th className="p-3">
                      Price
                    </th>
                    <th className="p-3">
                      Stock
                    </th>
                    <th className="p-3">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {products.map(
                    (product) => (
                      <tr
                        key={product._id}
                        className="border-t"
                      >

                        <td className="p-3">
                          <div className="flex items-center gap-2">

                            <img
                              src={
                                product.image
                              }
                              alt={
                                product.name
                              }
                              className="w-10 h-10 object-cover rounded"
                            />

                            <span className="line-clamp-1">
                              {product.name}
                            </span>

                          </div>
                        </td>

                        <td className="p-3">
                          {product.category}
                        </td>

                        <td className="p-3">
                          ₹{product.price}
                        </td>

                        <td className="p-3">
                          {product.stock}
                        </td>

                        <td className="p-3">

                          <button
                            onClick={() =>
                              handleEdit(
                                product
                              )
                            }
                            className="text-flipblue hover:underline mr-3"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                product._id
                              )
                            }
                            className="text-red-500 hover:underline"
                          >
                            Delete
                          </button>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>
            )}

          </div>

        </div>

      </section>

      {/* =====================================================
          USERS
      ====================================================== */}

      <section className="mb-10">

        <div className="mb-4">

          <h2 className="text-xl font-semibold text-flipdark">
            Registered Users
          </h2>

          <p className="text-sm text-gray-500">
            Users registered on Shopkart.
          </p>

        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

          {loadingUsers ? (
            <p className="p-6 text-gray-500 text-sm">
              Loading users...
            </p>
          ) : users.length === 0 ? (
            <p className="p-6 text-gray-500 text-sm">
              No users found.
            </p>
          ) : (
            <table className="w-full text-sm">

              <thead className="bg-flipbg text-gray-600 text-left">

                <tr>
                  <th className="p-4">
                    Name
                  </th>

                  <th className="p-4">
                    Email
                  </th>

                  <th className="p-4">
                    Role
                  </th>

                  <th className="p-4">
                    Registered
                  </th>
                </tr>

              </thead>

              <tbody>

                {users.map(
                  (user) => (
                    <tr
                      key={user._id}
                      className="border-t"
                    >

                      <td className="p-4 font-medium">
                        {user.name}
                      </td>

                      <td className="p-4">
                        {user.email}
                      </td>

                      <td className="p-4">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            user.role ===
                            "admin"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {user.role}
                        </span>

                      </td>

                      <td className="p-4 text-gray-500">
                        {user.createdAt
                          ? new Date(
                              user.createdAt
                            ).toLocaleDateString()
                          : "-"}
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>
          )}

        </div>

      </section>

      {/* =====================================================
          ORDERS
      ====================================================== */}

      <section className="mb-10">

        <div className="mb-4">

          <h2 className="text-xl font-semibold text-flipdark">
            Customer Orders
          </h2>

          <p className="text-sm text-gray-500">
            Orders placed by customers.
          </p>

        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

          {loadingOrders ? (
            <p className="p-6 text-gray-500 text-sm">
              Loading orders...
            </p>
          ) : orders.length === 0 ? (
            <p className="p-6 text-gray-500 text-sm">
              No orders have been placed yet.
            </p>
          ) : (
            <table className="w-full text-sm">

              <thead className="bg-flipbg text-gray-600 text-left">

                <tr>

                  <th className="p-4">
                    Product
                  </th>

                  <th className="p-4">
                    Customer
                  </th>

                  <th className="p-4">
                    Mobile
                  </th>

                  <th className="p-4">
                    Address
                  </th>

                  <th className="p-4">
                    Qty
                  </th>

                  <th className="p-4">
                    Total
                  </th>

                  <th className="p-4">
                    Payment
                  </th>

                  <th className="p-4">
                    Status
                  </th>

                  <th className="p-4">
                    Date
                  </th>

                </tr>

              </thead>

              <tbody>

                {orders.map(
                  (order) => (
                    <tr
                      key={order._id}
                      className="border-t"
                    >

                      {/* PRODUCT */}

                      <td className="p-4">

                        <div className="flex items-center gap-3 min-w-[220px]">

                          {order.productImage && (
                            <img
                              src={
                                order.productImage
                              }
                              alt={
                                order.productName
                              }
                              className="w-12 h-12 object-contain rounded"
                            />
                          )}

                          <div>

                            <p className="font-medium">
                              {order.productName}
                            </p>

                            <p className="text-xs text-gray-500">
                              ₹{order.price}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* CUSTOMER */}

                      <td className="p-4">

                        <p className="font-medium">
                          {order.customerName}
                        </p>

                        <p className="text-xs text-gray-500">
                          {order.user?.email ||
                            "Guest"}
                        </p>

                      </td>

                      {/* MOBILE */}

                      <td className="p-4">
                        {order.mobile}
                      </td>

                      {/* ADDRESS */}

                      <td className="p-4 min-w-[220px]">

                        <p>
                          {order.address}
                        </p>

                        <p className="text-xs text-gray-500">
                          {order.city},{" "}
                          {order.state} -{" "}
                          {order.pincode}
                        </p>

                      </td>

                      {/* QUANTITY */}

                      <td className="p-4">
                        {order.quantity}
                      </td>

                      {/* TOTAL */}

                      <td className="p-4 font-semibold">
                        ₹
                        {
                          order.totalAmount
                        }
                      </td>

                      {/* PAYMENT */}

                      <td className="p-4 whitespace-nowrap">
                        {
                          order.paymentMethod
                        }
                      </td>

                      {/* STATUS */}

                      <td className="p-4">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusClass(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>

                      </td>

                      {/* DATE */}

                      <td className="p-4 text-gray-500 whitespace-nowrap">

                        {order.createdAt
                          ? new Date(
                              order.createdAt
                            ).toLocaleDateString()
                          : "-"}

                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>
          )}

        </div>

      </section>

    </div>
  )
}