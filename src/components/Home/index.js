import {useEffect, useState} from 'react'

import Loader from 'react-loader-spinner'

import Navbar from '../Navbar/index'
import CategoryItem from '../CategoryItem/index'
import FoodItem from '../FoodItem/index'

import CartContext from '../../context/CartContext'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  loading: 'LOADING',
  failure: 'FAILURE',
}

const Home = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const [restoName, setRestoName] = useState('')

  const [cart, updateCart] = useState({})

  const [selectedCategory, setCategory] = useState('')

  const [tableMenu, setTableMenu] = useState([])

  const [cartCount, updateCartCount] = useState(0)

  useEffect(() => {
    const getRestoData = async () => {
      setApiStatus(apiStatusConstants.loading)

      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )

      if (response.ok === true) {
        const data = await response.json()

        setRestoName(data[0].restaurant_name)

        setTableMenu(data[0].table_menu_list)

        setCategory(data[0].table_menu_list[0].menu_category)

        setApiStatus(apiStatusConstants.success)
      }
    }
    getRestoData()
  }, [])

  const filteredData = () =>
    tableMenu.filter(each => each.menu_category === selectedCategory)

  const onChangeCategory = category => {
    setCategory(category)
  }

  const incOrDecCart = ip => {
    updateCartCount(ip)
  }

  const modifyCart = (id, num) => {
    cart[id] = num
    updateCart(cart)
  }

  switch (apiStatus) {
    case apiStatusConstants.success:
      return (
        <CartContext.Provider value={{cart, modifyCart}}>
          <>
            <Navbar restoName={restoName} cartCount={cartCount} />
            <hr />
            <ul className="categories-container">
              {tableMenu.map(each => (
                <CategoryItem
                  key={each.menu_category}
                  categoryDetails={each}
                  onChangeCategory={onChangeCategory}
                  selectedCategory={selectedCategory}
                />
              ))}
            </ul>
            <hr />
            <ul>
              {selectedCategory !== '' &&
                filteredData()[0].category_dishes.map(each => (
                  <FoodItem
                    foodDetails={each}
                    key={each.dish_id}
                    cartCount={cartCount}
                    incOrDecCart={incOrDecCart}
                  />
                ))}
            </ul>
          </>
        </CartContext.Provider>
      )

    case apiStatusConstants.loading:
      return <Loader type="TailSpin" color="#0b69ff" height="50" width="50" />

    default:
      return null
  }
}

export default Home
