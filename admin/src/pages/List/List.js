"use client"

import { useEffect, useState } from "react"
import "./List.css"
import axios from "axios"
import { toast } from "react-toastify"

const List = ({ url }) => {
  const [list, setList] = useState([])

  const fetchList = async () => {
    try {
      console.log("Admin List: Fetching from:", `${url}/api/food/list`)
      const response = await axios.get(`${url}/api/food/list`)
      console.log("Admin List: Response:", response.data)
      if (response.data.success) {
        setList(response.data.data)
        console.log("Admin List: Set list with", response.data.data.length, "items")
      } else {
        console.log("Admin List: API returned false")
        toast.error("Failed to fetch food list")
      }
    } catch (error) {
      console.log("Admin List: Error fetching list:", error.message)
      console.log("Admin List: Error details:", error.response?.data || error.code)
      toast.error(`Error: ${error.message}`)
    }
  }

  const removeFood = async (foodId) => {
    try {
      console.log("Admin List: Removing food with ID:", foodId)
      const response = await axios.post(`${url}/api/food/remove`, { id: foodId })
      console.log("Admin List: Remove response:", response.data)
      if (response.data.success) {
        toast.success(response.data.message)
        await fetchList() // Refresh the list
      } else {
        toast.error("Failed to remove food item")
      }
    } catch (error) {
      console.log("Admin List: Error removing food:", error.message)
      toast.error(`Error removing food: ${error.message}`)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  const testBackendConnection = async () => {
    try {
      console.log("Admin List: Testing backend connection to:", `${url}/api/food/list`)
      const response = await fetch(`${url}/api/food/list`)
      const data = await response.json()
      console.log("Admin List: Backend test response:", data)
      alert(`Backend test: ${data.success ? 'Success' : 'Failed'}. Found ${data.data?.length || 0} items.`)
    } catch (error) {
      console.log("Admin List: Backend test error:", error)
      alert(`Backend test failed: ${error.message}`)
    }
  }

  const testDatabase = async () => {
    try {
      console.log("Admin List: Testing database connection to:", `${url}/test-db`)
      const response = await fetch(`${url}/test-db`)
      const data = await response.json()
      console.log("Admin List: Database test response:", data)
      alert(`Database test: ${data.status}. Foods: ${data.foodCount}, Restaurants: ${data.restaurantCount}`)
    } catch (error) {
      console.log("Admin List: Database test error:", error)
      alert(`Database test failed: ${error.message}`)
    }
  }

  return (
    <div className="list add flex-col">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <p>All Foods List</p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={testBackendConnection}
            style={{ 
              padding: '8px 16px', 
              backgroundColor: '#ff6b35', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Test Backend
          </button>
          <button 
            onClick={testDatabase}
            style={{ 
              padding: '8px 16px', 
              backgroundColor: '#27ae60', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Test Database
          </button>
        </div>
      </div>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Restaurant</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={index} className="list-table-format">
              <img src={`${url}/images/` + item.image} alt="" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>₹{item.price}</p>
              <p>{item.restaurant?.name || "N/A"}</p>
              <p onClick={() => removeFood(item._id)} className="cursor">
                X
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default List
