"use client"

import { useContext, useEffect, useState } from "react"
import "./Profile.css"
import { StoreContext } from "../../context/StoreContext"
import axios from "axios"
import { toast } from "react-toastify"

const Profile = () => {
  const { url, token } = useContext(StoreContext)
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    addresses: [],
  })
  const [isEditing, setIsEditing] = useState(false)

  const fetchUserData = async () => {
    try {
      const response = await axios.get(url + "/api/user/profile", { headers: { token } })
      if (response.data.success) {
        setUserData(response.data.data)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const updateProfile = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.put(url + "/api/user/profile", userData, { headers: { token } })
      if (response.data.success) {
        toast.success("Profile updated successfully!")
        setIsEditing(false)
      }
    } catch (error) {
      toast.error("Error updating profile")
    }
  }

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setUserData((data) => ({ ...data, [name]: value }))
  }

  useEffect(() => {
    if (token) {
      fetchUserData()
    }
  }, [token])

  return (
    <div className="profile">
      <div className="profile-container">
        <h2>My Profile</h2>
        <form onSubmit={updateProfile} className="profile-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={userData.name} onChange={onChangeHandler} disabled={!isEditing} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={userData.email} onChange={onChangeHandler} disabled={true} />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={userData.phone || ""}
              onChange={onChangeHandler}
              disabled={!isEditing}
            />
          </div>
          <div className="profile-actions">
            {!isEditing ? (
              <button type="button" onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            ) : (
              <div className="edit-actions">
                <button type="submit">Save Changes</button>
                <button type="button" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default Profile
