import "./Navbar.css"
import { assets } from "../../assets/assets"

const Navbar = () => {
  return (
    <div className="navbar">
      <img className="logo" src={assets.logo || "/placeholder.svg"} alt="" />
      <div className="navbar-profile">
        <img className="profile" src={assets.profile_image || "/placeholder.svg"} alt="" />
        <div className="navbar-profile-dropdown">
          <p>Admin Panel</p>
        </div>
      </div>
    </div>
  )
}

export default Navbar
