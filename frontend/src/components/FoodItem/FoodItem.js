"use client"

import { useContext } from "react"
import "./FoodItem.css"
import { assets } from "../../assets/assets"
import { StoreContext } from "../../context/StoreContext"

const FoodItem = ({ id, name, price, description, image, rating, isVeg, preparationTime }) => {
  const { cartItems, addToCart, removeFromCart, url } = useContext(StoreContext)

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-image" src={url + "/images/" + image || "/placeholder.svg"} alt="" />
        {!cartItems[id] ? (
          <img className="add" onClick={() => addToCart(id)} src={assets.add_icon_white || "/placeholder.svg"} alt="" />
        ) : (
          <div className="food-item-counter">
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red || "/placeholder.svg"} alt="" />
            <p>{cartItems[id]}</p>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green || "/placeholder.svg"} alt="" />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <div className="food-item-badges">
            {isVeg ? <span className="veg-badge">VEG</span> : <span className="non-veg-badge">NON-VEG</span>}
            <span className="time-badge">{preparationTime} mins</span>
          </div>
          <img src={assets.rating_starts || "/placeholder.svg"} alt="" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">₹{price}</p>
      </div>
    </div>
  )
}

export default FoodItem
