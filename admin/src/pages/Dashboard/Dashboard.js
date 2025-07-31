"use client"

import { useEffect, useState } from "react"
import "./Dashboard.css"
import axios from "axios"

const Dashboard = ({ url }) => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalFoodItems: 0,
    totalRestaurants: 0,
  })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchStats = async () => {
    try {
      const [ordersRes, foodRes, restaurantRes] = await Promise.all([
        axios.get(url + "/api/order/list"),
        axios.get(url + "/api/food/list"),
        axios.get(url + "/api/restaurant/list"),
      ])

      const orders = ordersRes.data.data || []
      const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0)

      setStats({
        totalOrders: orders.length,
        totalRevenue: totalRevenue,
        totalFoodItems: foodRes.data.data?.length || 0,
        totalRestaurants: restaurantRes.data.data?.length || 0,
      })

      // Get recent orders (last 5)
      const sortedOrders = orders.sort((a, b) => new Date(b.date) - new Date(a.date))
      setRecentOrders(sortedOrders.slice(0, 5))

      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  if (loading) {
    return <div className="loading">Loading dashboard...</div>
  }

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.totalOrders}</h3>
          <p>Total Orders</p>
        </div>
        <div className="stat-card">
          <h3>₹{stats.totalRevenue}</h3>
          <p>Total Revenue</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalFoodItems}</h3>
          <p>Food Items</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalRestaurants}</h3>
          <p>Restaurants</p>
        </div>
      </div>

      <div className="recent-orders">
        <h2>Recent Orders</h2>
        <div className="card">
          {recentOrders.length > 0 ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr key={index}>
                    <td>{order.orderNumber || order._id.slice(-6)}</td>
                    <td>
                      {order.address?.firstName} {order.address?.lastName}
                    </td>
                    <td>₹{order.amount}</td>
                    <td>
                      <span className={`status ${order.status.toLowerCase().replace(" ", "-")}`}>{order.status}</span>
                    </td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No recent orders</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
