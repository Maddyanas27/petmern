import "./Header.css"

const Header = () => {
  return (
    <div className="header">
      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
      </div>

      <div className="header-content">
        <div className="header-contents">
          <h2>Delicious Food Delivered by AnasDel</h2>
          <p>
            Experience culinary excellence with AnasDel's premium food delivery service. From gourmet dishes to comfort classics, 
            we bring restaurant-quality meals right to your home. Fast, fresh, and always delicious.
          </p>
          
          {/* Search Bar */}
          <div className="header-search">
            <div className="search-container">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search for your favorite food..."
              />
            </div>
          </div>

          <button>Explore AnasDel Menu</button>
        </div>

        {/* Stats Section */}
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Restaurants</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10k+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">30min</span>
            <span className="stat-label">Average Delivery</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">4.9★</span>
            <span className="stat-label">AnasDel Rating</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </div>
  )
}

export default Header
