import "./Sidebar.css"
import { assets } from "../../assets/assets"
import { NavLink } from "react-router-dom"

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        <NavLink to="/" className="sidebar-option">
          <img src={assets.dashboard_icon || "/placeholder.svg"} alt="" />
          <p>Dashboard</p>
        </NavLink>
        <NavLink to="/add" className="sidebar-option">
          <img src={assets.add_icon || "/placeholder.svg"} alt="" />
          <p>Add Items</p>
        </NavLink>
        <NavLink to="/list" className="sidebar-option">
          <img src={assets.order_icon || "/placeholder.svg"} alt="" />
          <p>List Items</p>
        </NavLink>
        <NavLink to="/orders" className="sidebar-option">
          <img src={assets.order_icon || "/placeholder.svg"} alt="" />
          <p>Orders</p>
        </NavLink>
        <NavLink to="/add-restaurant" className="sidebar-option">
          <img src={assets.add_icon || "/placeholder.svg"} alt="" />
          <p>Add Restaurant</p>
        </NavLink>
        <NavLink to="/restaurant-list" className="sidebar-option">
          <img src={assets.order_icon || "/placeholder.svg"} alt="" />
          <p>Restaurant List</p>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
