"use client"

import { useEffect, useState } from "react"
import "./RestaurantList.css"
import axios from "axios"
import { toast } from "react-toastify"

const RestaurantList = ({ url }) => {
  const [list, setList] = useState([])

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/restaurant/list`)
    if (response.data.success) {
      setList(response.data.data)
    } else {
      toast.error("Error")
    }
  }

  const removeRestaurant = async (restaurantId) => {
    const response = await axios.post(`${url}/api/restaurant/remove`, { id: restaurantId })
    await fetchList()
    if (response.data.success) {
      toast.success(response.data.message)
    } else {
      toast.error("Error")
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div className="restaurant-list add flex-col">
      <p>All Restaurants List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Cuisine</b>
          <b>Delivery Time</b>
          <b>Delivery Fee</b>
          <b>Rating</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={index} className="list-table-format">
              <img src={`${url}/images/` + item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.cuisine.join(", ")}</p>
              <p>{item.deliveryTime}</p>
              <p>₹{item.deliveryFee}</p>
              <p>⭐ {item.rating}</p>
              <p onClick={() => removeRestaurant(item._id)} className="cursor">
                X
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RestaurantList
