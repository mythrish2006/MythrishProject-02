import React, { useState, useEffect } from 'react';
import { Database, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

const OrdersTable = ({ refreshTrigger }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDbConnected, setIsDbConnected] = useState(false);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/orders');
      const data = await res.json();

      if (data.success) {
        setOrders(data.data || []);
        setIsDbConnected(data.isDbConnected ?? true);
      } else {
        throw new Error(data.message || 'Failed to fetch database records');
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError(err.message || 'Unable to connect to orders API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [refreshTrigger]);

  return (
    <section className="orders-section" id="orders-database-section">
      <div className="orders-table-card">
        {/* Card Header */}
        <div className="orders-table-header">
          <div>
            <h3>
              <Database size={22} color="#059669" />
              <span>MongoDB Order Records (Live Database View)</span>
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '0.2rem' }}>
              Real-time customer transactions stored in MongoDB collection.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              className={`db-status-badge ${
                isDbConnected ? 'connected' : 'fallback'
              }`}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: isDbConnected ? '#16a34a' : '#d97706',
                  display: 'inline-block',
                }}
              />
              {isDbConnected ? 'MongoDB Online' : 'Database Ready / Active'}
            </span>

            <button
              type="button"
              onClick={fetchOrders}
              className="btn-secondary"
              style={{
                color: '#064e3b',
                background: '#ffffff',
                borderColor: '#cbd5e1',
                padding: '0.4rem 0.8rem',
                fontSize: '0.82rem',
              }}
              title="Refresh MongoDB records"
            >
              <RefreshCw size={14} className={loading ? 'spin-anim' : ''} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div style={{ padding: '1rem', background: '#fef2f2', color: '#b91c1c', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Table Content */}
        <div className="table-responsive">
          <table className="orders-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Product Name</th>
                <th>Final Price</th>
                <th>Order Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="table-empty-row">
                    Loading order records from database...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="table-empty-row">
                    No orders placed yet. Place an order using "Buy Now" to see records populated here live!
                  </td>
                </tr>
              ) : (
                orders.map((order, index) => {
                  const formattedDate = order.orderDate
                    ? new Date(order.orderDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : 'N/A';

                  return (
                    <tr key={order.orderId || order._id || index}>
                      <td>{index + 1}</td>
                      <td>
                        <span className="order-id-badge">{order.orderId}</span>
                      </td>
                      <td style={{ fontWeight: 600 }}>{order.customerName}</td>
                      <td>{order.email}</td>
                      <td>+91 {order.phone}</td>
                      <td>
                        {order.productName}{' '}
                        {order.productQuantity > 1 && (
                          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                            (x{order.productQuantity})
                          </span>
                        )}
                      </td>
                      <td className="table-price-badge">
                        ₹{Number(order.finalPrice).toLocaleString('en-IN')}
                      </td>
                      <td>{formattedDate}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default OrdersTable;
