"use client"

import { useState } from "react"
import "./AddRestaurant.css"
import { assets } from "../../assets/assets"
import axios from "axios"
import { toast } from "react-toastify"

const AddRestaurant = ({ url }) => {
  const [image, setImage] = useState(false)
  const [data, setData] = useState({
    name: "",
    description: "",
    cuisine: [],
    deliveryTime: "",
    deliveryFee: "",
    minimumOrder: "",
    address: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
    },
    phone: "",
    email: "",
  })

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value

    if (name.includes("address.")) {
      const addressField = name.split(".")[1]
      setData((data) => ({
        ...data,
        address: { ...data.address, [addressField]: value },
      }))
    } else if (name === "cuisine") {
      const cuisineArray = value.split(",").map((item) => item.trim())
      setData((data) => ({ ...data, [name]: cuisineArray }))
    } else {
      setData((data) => ({ ...data, [name]: value }))
    }
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    const formData = new FormData()
    formData.append("name", data.name)
    formData.append("description", data.description)
    formData.append("cuisine", JSON.stringify(data.cuisine))
    formData.append("deliveryTime", data.deliveryTime)
    formData.append("deliveryFee", Number(data.deliveryFee))
    formData.append("minimumOrder", Number(data.minimumOrder))
    formData.append("address", JSON.stringify(data.address))
    formData.append("phone", data.phone)
    formData.append("email", data.email)
    formData.append("image", image)

    const response = await axios.post(`${url}/api/restaurant/add`, formData)
    if (response.data.success) {
      setData({
        name: "",
        description: "",
        cuisine: [],
        deliveryTime: "",
        deliveryFee: "",
        minimumOrder: "",
        address: {
          street: "",
          city: "",
          state: "",
          zipCode: "",
        },
        phone: "",
        email: "",
      })
      setImage(false)
      toast.success(response.data.message)
    } else {
      toast.error(response.data.message)
    }
  }

  return (
    <div className="add-restaurant">
      <form className="flex-col" onSubmit={onSubmitHandler}>
        <div className="add-img-upload flex-col">
          <p>Upload Restaurant Image</p>
          <label htmlFor="image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="" />
          </label>
          <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden required />
        </div>

        <div className="add-restaurant-name flex-col">
          <p>Restaurant name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Restaurant name"
            required
          />
        </div>

        <div className="add-restaurant-description flex-col">
          <p>Restaurant description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows="4"
            placeholder="Describe your restaurant"
            required
          ></textarea>
        </div>

        <div className="add-cuisine-delivery">
          <div className="add-cuisine flex-col">
            <p>Cuisine (comma separated)</p>
            <input
              onChange={onChangeHandler}
              value={data.cuisine.join(", ")}
              type="text"
              name="cuisine"
              placeholder="Italian, Chinese, Indian"
              required
            />
          </div>
          <div className="add-delivery-time flex-col">
            <p>Delivery Time</p>
            <input
              onChange={onChangeHandler}
              value={data.deliveryTime}
              type="text"
              name="deliveryTime"
              placeholder="30-45 mins"
              required
            />
          </div>
        </div>

        <div className="add-fees-minimum">
          <div className="add-delivery-fee flex-col">
            <p>Delivery Fee (₹)</p>
            <input
              onChange={onChangeHandler}
              value={data.deliveryFee}
              type="number"
              name="deliveryFee"
              placeholder="40"
              required
            />
          </div>
          <div className="add-minimum-order flex-col">
            <p>Minimum Order (₹)</p>
            <input
              onChange={onChangeHandler}
              value={data.minimumOrder}
              type="number"
              name="minimumOrder"
              placeholder="200"
              required
            />
          </div>
        </div>

        <div className="add-address-section">
          <h3>Restaurant Address</h3>
          <div className="add-address-row">
            <div className="add-street flex-col">
              <p>Street</p>
              <input
                onChange={onChangeHandler}
                value={data.address.street}
                type="text"
                name="address.street"
                placeholder="Street address"
                required
              />
            </div>
            <div className="add-city flex-col">
              <p>City</p>
              <input
                onChange={onChangeHandler}
                value={data.address.city}
                type="text"
                name="address.city"
                placeholder="City"
                required
              />
            </div>
          </div>
          <div className="add-address-row">
            <div className="add-state flex-col">
              <p>State</p>
              <input
                onChange={onChangeHandler}
                value={data.address.state}
                type="text"
                name="address.state"
                placeholder="State"
                required
              />
            </div>
            <div className="add-zipcode flex-col">
              <p>Zip Code</p>
              <input
                onChange={onChangeHandler}
                value={data.address.zipCode}
                type="text"
                name="address.zipCode"
                placeholder="Zip code"
                required
              />
            </div>
          </div>
        </div>

        <div className="add-contact-info">
          <div className="add-phone flex-col">
            <p>Phone</p>
            <input
              onChange={onChangeHandler}
              value={data.phone}
              type="tel"
              name="phone"
              placeholder="+91 9876543210"
              required
            />
          </div>
          <div className="add-email flex-col">
            <p>Email</p>
            <input
              onChange={onChangeHandler}
              value={data.email}
              type="email"
              name="email"
              placeholder="restaurant@example.com"
              required
            />
          </div>
        </div>

        <button type="submit" className="add-btn">
          ADD RESTAURANT
        </button>
      </form>
    </div>
  )
}

export default AddRestaurant
