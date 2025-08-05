
import { useContext } from "react"
import "./Cart.css"
import { StoreContext } from "../../context/StoreContext"
import { useNavigate } from "react-router-dom"

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount, url, addToCart } = useContext(StoreContext)
  const navigate = useNavigate()

  // Add null check and default to empty array
  const safeFoodList = food_list || []
  const cartItemCount = Object.values(cartItems).reduce((total, count) => total + count, 0)

  if (cartItemCount === 0) {
    return (
      <div className="cart">
        <div className="cart-header">
          <h1>Your Shopping Cart</h1>
          <p>Add delicious items to your cart and enjoy a seamless checkout experience</p>
        </div>
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items to your cart yet. Start exploring our delicious menu and add your favorite dishes!</p>
          <button className="continue-shopping-btn" onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h1>Your Shopping Cart</h1>
        <p>Review your items and proceed to checkout for a delicious meal</p>
      </div>

      <div className="cart-container">
        <div className="cart-items">
          <div className="cart-items-header">
            <h2>Cart Items ({cartItemCount})</h2>
          </div>
          
          <div className="cart-items-title">
            <p>Image</p>
            <p>Item</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Action</p>
          </div>

          {safeFoodList.map((item, index) => {
            if (cartItems[item._id] > 0) {
              return (
                <div key={index} className="cart-items-item">
                  <img src={item.image ? `${url}/images/${item.image}` : "/placeholder.svg"} alt={item.name} />
                  <p className="item-name">{item.name}</p>
                  <p className="item-price">₹{item.price}</p>
                  <div className="item-quantity">
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn" 
                        onClick={() => removeFromCart(item._id)}
                        disabled={cartItems[item._id] <= 1}
                      >
                        -
                      </button>
                      <span className="quantity-display">{cartItems[item._id]}</span>
                      <button 
                        className="quantity-btn" 
                        onClick={() => addToCart(item._id)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <p className="item-total">₹{item.price * cartItems[item._id]}</p>
                  <button 
                    className="remove-btn" 
                    onClick={() => removeFromCart(item._id)}
                    title="Remove item"
                  >
                    ×
                  </button>
                </div>
              )
            }
            return null
          })}
        </div>

        <div className="cart-summary">
          <div className="cart-summary-header">
            <h2>Order Summary</h2>
          </div>
          
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>₹{getTotalCartAmount()}</p>
          </div>
          
          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>₹{getTotalCartAmount() === 0 ? 0 : 2}</p>
          </div>
          
          <div className="cart-total-details">
            <b>Total</b>
            <b>₹{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
          </div>
          
          <button 
            className="checkout-btn" 
            onClick={() => navigate("/order")}
            disabled={cartItemCount === 0}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      <div className="cart-promocode">
        <h3>Have a Promo Code?</h3>
        <p>Enter your promotional code below to get exclusive discounts on your order.</p>
        <div className="promo-input-group">
          <input 
            type="text" 
            className="promo-input" 
            placeholder="Enter promo code"
          />
          <button className="promo-btn">Apply</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
