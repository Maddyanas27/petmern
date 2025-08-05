// Using placeholder images for missing assets
const placeholderImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f0f0f0'/%3E%3Ctext x='100' y='100' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3EImage%3C/text%3E%3C/svg%3E"

// Custom AnasDel Logo - Improved Design
const anasdelLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60' viewBox='0 0 200 60'%3E%3Cdefs%3E%3ClinearGradient id='logoGradient' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23ff6b35;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23ff8a65;stop-opacity:1' /%3E%3C/linearGradient%3E%3Cfilter id='shadow' x='-20%25' y='-20%25' width='140%25' height='140%25'%3E%3CfeDropShadow dx='2' dy='2' stdDeviation='2' flood-color='%23000' flood-opacity='0.1'/%3E%3C/filter%3E%3C/defs%3E%3Crect width='200' height='60' fill='none'/%3E%3C!-- Logo Icon --%3E%3Ccircle cx='25' cy='30' r='12' fill='url(%23logoGradient)' filter='url(%23shadow)'/%3E%3Ctext x='25' y='35' text-anchor='middle' font-family='Inter, Arial, sans-serif' font-size='12' font-weight='800' fill='white'%3EAD%3C/text%3E%3C!-- Anas Text --%3E%3Ctext x='50' y='32' text-anchor='middle' font-family='Inter, Arial, sans-serif' font-size='20' font-weight='800' fill='url(%23logoGradient)'%3EAnas%3C/text%3E%3C!-- DEL Text --%3E%3Ctext x='50' y='48' text-anchor='middle' font-family='Inter, Arial, sans-serif' font-size='12' font-weight='700' fill='%232c3e50'%3EDEL%3C/text%3E%3C!-- Delivery Icon --%3E%3Cpath d='M 160 25 L 170 30 L 160 35 M 170 30 L 175 30' stroke='%23ff6b35' stroke-width='2' fill='none'/%3E%3Ccircle cx='175' cy='30' r='3' fill='%23ff6b35'/%3E%3C/svg%3E"

// Specific SVG icons for each asset
const basketIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M9 22c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zm8 0c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1zM3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l-2.5 5m0 0h9.07a1 1 0 00.93-.79l1.54-7.71H5.4z' stroke='%23ff6b35' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

const searchIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='11' cy='11' r='8' stroke='%23666' stroke-width='2' fill='none'/%3E%3Cpath d='M21 21l-4.35-4.35' stroke='%23666' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

const ratingStars = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='16' viewBox='0 0 80 16'%3E%3Cpath d='M8 0l2.5 7.5L18 8l-7.5 5.5L8 21l-2.5-7.5L-2 8l7.5-5.5L8 0z' fill='%23ffd700'/%3E%3Cpath d='M24 0l2.5 7.5L34 8l-7.5 5.5L24 21l-2.5-7.5L16 8l7.5-5.5L24 0z' fill='%23ffd700'/%3E%3Cpath d='M40 0l2.5 7.5L50 8l-7.5 5.5L40 21l-2.5-7.5L32 8l7.5-5.5L40 0z' fill='%23ffd700'/%3E%3Cpath d='M56 0l2.5 7.5L66 8l-7.5 5.5L56 21l-2.5-7.5L48 8l7.5-5.5L56 0z' fill='%23ffd700'/%3E%3Cpath d='M72 0l2.5 7.5L82 8l-7.5 5.5L72 21l-2.5-7.5L64 8l7.5-5.5L72 0z' fill='%23ffd700'/%3E%3C/svg%3E"

const addIconGreen = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%2327ae60'/%3E%3Cpath d='M12 6v12M6 12h12' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"

const addIconWhite = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='white'/%3E%3Cpath d='M12 6v12M6 12h12' stroke='%23ff6b35' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"

const removeIconRed = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%23e74c3c'/%3E%3Cpath d='M6 12h12' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"

const profileIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='8' r='5' fill='%23ff6b35'/%3E%3Cpath d='M20 21c0-4.41-3.59-8-8-8s-8 3.59-8 8' stroke='%23ff6b35' stroke-width='2' fill='none'/%3E%3C/svg%3E"

const logoutIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9' stroke='%23e74c3c' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

const bagIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18' stroke='%23ff6b35' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M16 10a4 4 0 01-8 0' stroke='%23ff6b35' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

const crossIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M18 6L6 18M6 6l12 12' stroke='%23666' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

const selectorIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M6 9l6 6 6-6' stroke='%23666' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"

const appStoreIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='40' viewBox='0 0 120 40'%3E%3Crect width='120' height='40' rx='8' fill='%23000'/%3E%3Ctext x='60' y='25' text-anchor='middle' fill='white' font-family='Arial' font-size='12' font-weight='bold'%3EApp Store%3C/text%3E%3C/svg%3E"

const playStoreIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='40' viewBox='0 0 120 40'%3E%3Crect width='120' height='40' rx='8' fill='%2300c853'/%3E%3Ctext x='60' y='25' text-anchor='middle' fill='white' font-family='Arial' font-size='12' font-weight='bold'%3EPlay Store%3C/text%3E%3C/svg%3E"

const socialIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%23333'/%3E%3Cpath d='M8 12h8M12 8v8' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"

// Export assets object with specific icons
export const assets = {
  logo: anasdelLogo,
  basket_icon: basketIcon,
  header_img: placeholderImage,
  search_icon: searchIcon,
  rating_starts: ratingStars,
  add_icon_green: addIconGreen,
  add_icon_white: addIconWhite,
  remove_icon_red: removeIconRed,
  app_store: appStoreIcon,
  play_store: playStoreIcon,
  linkedin_icon: socialIcon,
  facebook_icon: socialIcon,
  twitter_icon: socialIcon,
  cross_icon: crossIcon,
  selector_icon: selectorIcon,
  profile_icon: profileIcon,
  logout_icon: logoutIcon,
  bag_icon: bagIcon,
  parcel_icon: placeholderImage,
}

// Menu list with placeholder images
export const menu_list = [
  {
    menu_name: "Salad",
    menu_image: placeholderImage,
  },
  {
    menu_name: "Rolls",
    menu_image: placeholderImage,
  },
  {
    menu_name: "Deserts",
    menu_image: placeholderImage,
  },
  {
    menu_name: "Sandwich",
    menu_image: placeholderImage,
  },
  {
    menu_name: "Cake",
    menu_image: placeholderImage,
  },
  {
    menu_name: "Pure Veg",
    menu_image: placeholderImage,
  },
  {
    menu_name: "Pasta",
    menu_image: placeholderImage,
  },
  {
    menu_name: "Noodles",
    menu_image: placeholderImage,
  },
]

// Food list with placeholder images and more items
export const food_list = [
  {
    _id: "1",
    name: "Greek Salad",
    image: placeholderImage,
    price: 12,
    description: "Fresh mixed greens with feta cheese, olives, and Mediterranean dressing.",
    category: "Salad",
    rating: 4.5,
    isVeg: true,
    preparationTime: 10,
  },
  {
    _id: "2",
    name: "Veg Salad",
    image: placeholderImage,
    price: 18,
    description: "Crispy vegetables with house-made vinaigrette dressing.",
    category: "Salad",
    rating: 4.2,
    isVeg: true,
    preparationTime: 8,
  },
  {
    _id: "3",
    name: "Clover Salad",
    image: placeholderImage,
    price: 16,
    description: "Organic clover sprouts with avocado and citrus dressing.",
    category: "Salad",
    rating: 4.0,
    isVeg: true,
    preparationTime: 12,
  },
  {
    _id: "4",
    name: "Chicken Salad",
    image: placeholderImage,
    price: 24,
    description: "Grilled chicken breast with mixed greens and ranch dressing.",
    category: "Salad",
    rating: 4.7,
    isVeg: false,
    preparationTime: 15,
  },
  {
    _id: "5",
    name: "Veggie Roll",
    image: placeholderImage,
    price: 14,
    description: "Fresh vegetables wrapped in rice paper with peanut sauce.",
    category: "Rolls",
    rating: 4.3,
    isVeg: true,
    preparationTime: 12,
  },
  {
    _id: "6",
    name: "Chicken Roll",
    image: placeholderImage,
    price: 18,
    description: "Grilled chicken with vegetables in a soft tortilla wrap.",
    category: "Rolls",
    rating: 4.6,
    isVeg: false,
    preparationTime: 15,
  },
  {
    _id: "7",
    name: "Chocolate Cake",
    image: placeholderImage,
    price: 22,
    description: "Rich chocolate cake with chocolate ganache frosting.",
    category: "Cake",
    rating: 4.8,
    isVeg: true,
    preparationTime: 20,
  },
  {
    _id: "8",
    name: "Cheesecake",
    image: placeholderImage,
    price: 20,
    description: "Creamy New York style cheesecake with berry compote.",
    category: "Cake",
    rating: 4.5,
    isVeg: true,
    preparationTime: 18,
  },
  {
    _id: "9",
    name: "Veg Sandwich",
    image: placeholderImage,
    price: 16,
    description: "Fresh vegetables with hummus on whole grain bread.",
    category: "Sandwich",
    rating: 4.1,
    isVeg: true,
    preparationTime: 10,
  },
  {
    _id: "10",
    name: "Chicken Sandwich",
    image: placeholderImage,
    price: 20,
    description: "Grilled chicken with lettuce, tomato, and mayo on brioche bun.",
    category: "Sandwich",
    rating: 4.4,
    isVeg: false,
    preparationTime: 12,
  },
  {
    _id: "11",
    name: "Pasta Carbonara",
    image: placeholderImage,
    price: 26,
    description: "Classic Italian pasta with eggs, cheese, and pancetta.",
    category: "Pasta",
    rating: 4.6,
    isVeg: false,
    preparationTime: 18,
  },
  {
    _id: "12",
    name: "Veg Pasta",
    image: placeholderImage,
    price: 22,
    description: "Penne pasta with seasonal vegetables in tomato sauce.",
    category: "Pasta",
    rating: 4.2,
    isVeg: true,
    preparationTime: 15,
  },
  {
    _id: "13",
    name: "Chicken Noodles",
    image: placeholderImage,
    price: 24,
    description: "Stir-fried noodles with chicken and mixed vegetables.",
    category: "Noodles",
    rating: 4.5,
    isVeg: false,
    preparationTime: 16,
  },
  {
    _id: "14",
    name: "Veg Noodles",
    image: placeholderImage,
    price: 20,
    description: "Stir-fried noodles with fresh vegetables and soy sauce.",
    category: "Noodles",
    rating: 4.3,
    isVeg: true,
    preparationTime: 14,
  },
  {
    _id: "15",
    name: "Tiramisu",
    image: placeholderImage,
    price: 18,
    description: "Classic Italian dessert with coffee-flavored mascarpone cream.",
    category: "Deserts",
    rating: 4.7,
    isVeg: true,
    preparationTime: 25,
  },
  {
    _id: "16",
    name: "Ice Cream Sundae",
    image: placeholderImage,
    price: 16,
    description: "Vanilla ice cream with chocolate sauce and sprinkles.",
    category: "Deserts",
    rating: 4.4,
    isVeg: true,
    preparationTime: 8,
  },
]
