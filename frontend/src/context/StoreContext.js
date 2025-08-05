import { createContext, useEffect, useState } from "react"
import axios from "axios"
import { food_list as localFoodList } from "../assets/assets"

export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({})
  const [token, setToken] = useState("")
  const [food_list, setFoodList] = useState([])
  const [restaurant_list, setRestaurantList] = useState([])
  const url = "http://localhost:4000"

  const addToCart = async (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }))
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
    }
    if (token) {
      try {
        await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } })
      } catch (error) {
        console.log("Error adding to cart:", error.message)
      }
    }
  }

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }))
    if (token) {
      try {
        await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } })
      } catch (error) {
        console.log("Error removing from cart:", error.message)
      }
    }
  }

  const getTotalCartAmount = () => {
    let totalAmount = 0
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = food_list?.find((product) => product._id === item)
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item]
        }
      }
    }
    return totalAmount
  }

  const fetchFoodList = async () => {
    try {
      console.log("Fetching food list from:", url + "/api/food/list")
      const response = await axios.get(url + "/api/food/list", {
        timeout: 5000,
        headers: {
          'Content-Type': 'application/json',
        }
      })
      console.log("Food list response:", response.data)
      if (response.data.success) {
        setFoodList(response.data.data)
        console.log("Food list set successfully:", response.data.data.length, "items")
      } else {
        console.log("Error fetching food list: API returned false")
        setFoodList(localFoodList)
      }
    } catch (error) {
      console.log("Error fetching food list:", error.message)
      console.log("Error details:", error.response?.data || error.code)
      // Use local food list if backend is not available
      setFoodList(localFoodList)
    }
  }

  const fetchRestaurantList = async () => {
    try {
      const response = await axios.get(url + "/api/restaurant/list")
      setRestaurantList(response.data.data)
    } catch (error) {
      console.log("Error fetching restaurant list:", error.message)
      // Use placeholder data if backend is not available
      setRestaurantList([])
    }
  }

  const loadCartData = async (token) => {
    try {
      const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } })
      setCartItems(response.data.cartData)
    } catch (error) {
      console.log("Error loading cart data:", error.message)
      // Keep existing cart items if backend is not available
    }
  }

  useEffect(() => {
    async function loadData() {
      await fetchFoodList()
      await fetchRestaurantList()
      if (localStorage.getItem("token")) {
        setToken(localStorage.getItem("token"))
        await loadCartData(localStorage.getItem("token"))
      }
    }
    loadData()
  }, [])

  const contextValue = {
    food_list,
    restaurant_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
    fetchFoodList, // Add this so components can manually refresh
  }

  return <StoreContext.Provider value={contextValue}>{props.children}</StoreContext.Provider>
}

export default StoreContextProvider
