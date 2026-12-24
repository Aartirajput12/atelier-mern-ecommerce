import React, { useCallback, useEffect, useState } from "react";
import { apiRequest } from "./api";
import "./AccountPages.css";

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;
const dateText = (value) => new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const statuses = ["Placed", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function AdminDashboard() {
  const [tab, setTab] = useState("overview");
  const [overview, setOverview] = useState(null);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [summary, allOrders] = await Promise.all([apiRequest("/api/orders/admin/overview"), apiRequest("/api/orders/admin/all")]);
      setOverview(summary); setOrders(allOrders.orders || []);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  const loadCustomers = async () => {
    setTab("customers"); setLoading(true); setError("");
    try { const data = await apiRequest("/api/orders/admin/customers"); setCustomers(data.customers || []); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  const updateStatus = async (id, status) => {
    setUpdatingId(id); setError("");
    try {
      const data = await apiRequest(`/api/orders/admin/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      setOrders((current) => current.map((order) => order._id === id ? data.order : order));
      loadDashboard();
    } catch (err) { setError(err.message); }
    finally { setUpdatingId(""); }
  };

  const showOrders = () => setTab("orders");
  const showOverview = () => { setTab("overview"); loadDashboard(); };
  const visibleOrders = tab === "overview" ? (overview?.recentOrders || []) : orders;

  return <main className="account-page"><div className="account-wrap">
    <header className="account-heading"><div><span className="account-eyebrow">ATELIER MANAGEMENT</span><h1>Admin Dashboard</h1><p>Manage orders, customers and store activity.</p></div><button className="account-btn" onClick={tab === "customers" ? loadCustomers : loadDashboard}>Refresh data</button></header>
    <nav className="admin-tabs"><button className={`admin-tab ${tab === "overview" ? "active" : ""}`} onClick={showOverview}>Overview</button><button className={`admin-tab ${tab === "orders" ? "active" : ""}`} onClick={showOrders}>All orders</button><button className={`admin-tab ${tab === "customers" ? "active" : ""}`} onClick={loadCustomers}>Customers</button></nav>
    {error && <p className="account-error">{error}</p>}
    {loading && <div className="account-panel">Loading dashboard...</div>}
    {!loading && tab !== "customers" && overview && <>
      <section className="admin-stats"><div className="admin-stat"><span>Total orders</span><strong>{overview.totalOrders}</strong></div><div className="admin-stat"><span>Customers</span><strong>{overview.totalCustomers}</strong></div><div className="admin-stat"><span>Order value*</span><strong>{money(overview.revenue)}</strong></div><div className="admin-stat"><span>Delivered</span><strong>{overview.statusCounts?.find((item) => item._id === "Delivered")?.count || 0}</strong></div></section>
      <section className="account-panel"><h2 style={{font:"600 23px Georgia,serif",marginTop:0}}>{tab === "overview" ? "Recent orders" : "All orders"}</h2><OrderTable orders={visibleOrders} updateStatus={updateStatus} updatingId={updatingId} canUpdate={tab === "orders"} /></section>
      <p className="account-muted" style={{fontSize:11}}>*Order value excludes cancelled orders. This demo does not process real online payments.</p>
    </>}
    {!loading && tab === "customers" && <section className="account-panel"><h2 style={{font:"600 23px Georgia,serif",marginTop:0}}>Registered customers</h2><div className="account-table-wrap"><table className="account-table"><thead><tr><th>Name</th><th>Mobile</th><th>Joined</th></tr></thead><tbody>{customers.map((customer) => <tr key={customer._id}><td>{customer.name}</td><td>{customer.mobile}</td><td>{dateText(customer.createdAt)}</td></tr>)}</tbody></table></div>{customers.length === 0 && <p className="account-muted">No customers found.</p>}</section>}
  </div></main>;
}

function OrderTable({ orders, updateStatus, updatingId, canUpdate }) {
  if (!orders.length) return <p className="account-muted">No orders have been placed yet.</p>;
  return <div className="account-table-wrap"><table className="account-table"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th>{canUpdate && <th>Update</th>}</tr></thead><tbody>{orders.map((order) => <tr key={order._id}><td><strong>{order.orderId}</strong><div className="account-muted" style={{fontSize:11,marginTop:5}}>{order.items?.length || 0} item type(s)</div></td><td>{order.user?.name || "Customer"}<div className="account-muted" style={{fontSize:11}}>{order.user?.mobile || ""}</div></td><td>{dateText(order.createdAt)}</td><td><strong>{money(order.totalPrice)}</strong></td><td><span className={`account-status ${String(order.status).toLowerCase()}`}>{order.status}</span></td>{canUpdate && <td><select className="account-select" value={order.status} disabled={updatingId === order._id} onChange={(event) => updateStatus(order._id, event.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></td>}</tr>)}</tbody></table></div>;
}
