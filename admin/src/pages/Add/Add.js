"use client"

import { useState } from "react"
import "./Add.css"
import { assets } from "../../assets/assets"
import axios from "axios"
import { toast } from "react-toastify"

const Add = ({ url }) => {
  const [image, setImage] = useState(false)
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Salad",
    restaurant: "",
    isVeg: true,
    preparationTime: "",
  })

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData((data) => ({ ...data, [name]: value }))
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    const formData = new FormData()
    formData.append("name", data.name)
    formData.append("description", data.description)
    formData.append("price", Number(data.price))
    formData.append("category", data.category)
    formData.append("restaurant", data.restaurant)
    formData.append("isVeg", data.isVeg)
    formData.append("preparationTime", data.preparationTime)
    formData.append("image", image)

    const response = await axios.post(`${url}/api/food/add`, formData)
    if (response.data.success) {
      setData({
        name: "",
        description: "",
        price: "",
        category: "Salad",
        restaurant: "",
        isVeg: true,
        preparationTime: "",
      })
      setImage(false)
      toast.success(response.data.message)
    } else {
      toast.error(response.data.message)
    }
  }

  return (
    <div className="add">
      <form className="flex-col" onSubmit={onSubmitHandler}>
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="" />
          </label>
          <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden required />
        </div>
        <div className="add-product-name flex-col">
          <p>Product name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type here"
            required
          />
        </div>
        <div className="add-product-description flex-col">
          <p>Product description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows="6"
            placeholder="Write content here"
            required
          ></textarea>
        </div>
        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Product category</p>
            <select onChange={onChangeHandler} name="category" value={data.category}>
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>
          <div className="add-price flex-col">
            <p>Product price</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              type="Number"
              name="price"
              placeholder="₹20"
              required
            />
          </div>
        </div>
        <div className="add-restaurant-details">
          <div className="add-restaurant flex-col">
            <p>Restaurant ID (Optional - Leave empty for default restaurant)</p>
            <input
              onChange={onChangeHandler}
              value={data.restaurant}
              type="text"
              name="restaurant"
              placeholder="Restaurant ID (Optional)"
            />
          </div>
          <div className="add-prep-time flex-col">
            <p>Preparation Time (minutes)</p>
            <input
              onChange={onChangeHandler}
              value={data.preparationTime}
              type="number"
              name="preparationTime"
              placeholder="30"
              required
            />
          </div>
        </div>
        <div className="add-veg-option flex-col">
          <p>Food Type</p>
          <select onChange={onChangeHandler} name="isVeg" value={data.isVeg}>
            <option value={true}>Vegetarian</option>
            <option value={false}>Non-Vegetarian</option>
          </select>
        </div>
        <button type="submit" className="add-btn">
          ADD
        </button>
      </form>
    </div>
  )
}

export default Add
