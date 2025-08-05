
import { useContext } from "react"
import "./FoodDisplay.css"
import { StoreContext } from "../../context/StoreContext"
import FoodItem from "../FoodItem/FoodItem"

const FoodDisplay = ({ category }) => {
  const { food_list, url, fetchFoodList } = useContext(StoreContext)

  // Add null check and default to empty array
  const safeFoodList = food_list || []
  
  console.log("FoodDisplay - food_list:", food_list)
  console.log("FoodDisplay - safeFoodList:", safeFoodList)
  console.log("FoodDisplay - category:", category)
  console.log("FoodDisplay - url:", url)

  const testBackendConnection = async () => {
    try {
      console.log("Testing backend connection to:", url + "/api/food/list")
      const response = await fetch(url + "/api/food/list")
      const data = await response.json()
      console.log("Backend test response:", data)
      alert(`Backend test: ${data.success ? 'Success' : 'Failed'}. Found ${data.data?.length || 0} items.`)
    } catch (error) {
      console.log("Backend test error:", error)
      alert(`Backend test failed: ${error.message}`)
    }
  }

  return (
    <div className="food-display" id="food-display">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Top dishes near you</h2>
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
            onClick={fetchFoodList}
            style={{ 
              padding: '8px 16px', 
              backgroundColor: '#27ae60', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            Refresh Data
          </button>
        </div>
      </div>
      <div className="food-display-list">
        {safeFoodList.map((item, index) => {
          if (category === "All" || category === item.category) {
            return (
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
            )
          }
          return null
        })}
      </div>
    </div>
  )
}

export default FoodDisplay
