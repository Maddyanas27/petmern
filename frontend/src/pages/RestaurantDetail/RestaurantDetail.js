"use client"

import { useContext, useEffect, useState } from "react"
import "./RestaurantDetail.css"
import { useParams } from "react-router-dom"
import { StoreContext } from "../../context/StoreContext"
import axios from "axios"
import FoodItem from "../../components/FoodItem/FoodItem"

const RestaurantDetail = () => {
  const { id } = useParams()
  const { url } = useContext(StoreContext)
  const [restaurant, setRestaurant] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchRestaurant = async () => {
    try {
      const response = await axios.get(url + `/api/restaurant/${id}`)
      if (response.data.success) {
        setRestaurant(response.data.data)
      }
      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRestaurant()
  }, [id])

  if (loading) {
    return <div className="loading">Loading restaurant details...</div>
  }

  if (!restaurant) {
    return <div className="loading">Restaurant not found</div>
  }

  return (
    <div className="restaurant-detail">
      <div className="restaurant-header">
        <img src={url + "/images/" + restaurant.image || "/placeholder.svg"} alt={restaurant.name} />
        <div className="restaurant-info">
          <h1>{restaurant.name}</h1>
          <p className="description">{restaurant.description}</p>
          <div className="restaurant-meta">
            <span className="rating">⭐ {restaurant.rating}</span>
            <span className="delivery-time">🕒 {restaurant.deliveryTime}</span>
            <span className="delivery-fee">🚚 ₹{restaurant.deliveryFee} delivery</span>
          </div>
          <div className="cuisine-tags">
            {restaurant.cuisine.map((item, index) => (
              <span key={index} className="cuisine-tag">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="restaurant-menu">
        <h2>Menu</h2>
        <div className="menu-items">
          {restaurant.menu && restaurant.menu.length > 0 ? (
            restaurant.menu.map((item, index) => (
              <FoodItem
                key={index}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
                rating={item.rating}
                isVeg={item.isVeg}
                preparationTime={item.preparationTime}
              />
            ))
          ) : (
            <p>No menu items available</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default RestaurantDetail
