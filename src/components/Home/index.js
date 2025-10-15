import {useEffect, useState} from 'react'
import Loader from 'react-loader-spinner'

import Navbar from '../Navbar/index'
import CategoryItem from '../CategoryItem/index'
import FoodItem from '../FoodItem/index'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Home = () => {
  const [apiStatus, updateApiStatus] = useState(apiStatusConstants.initial)

  const [restoName, setRestoName] = useState('')

  const [selectedCategory, setCategory] = useState('')

  const [tableMenu, setTableMenu] = useState([])

  const [cart, updateCart] = useState(0)

  useEffect(() => {
    const getRestoData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )

      if (response.ok === true) {
        updateApiStatus(apiStatusConstants.success)
        const data = await response.json()

        setRestoName(data[0].restaurant_name)

        setTableMenu(data[0].table_menu_list)

        setCategory(data[0].table_menu_list[0].menu_category)
      } else {
        updateApiStatus(apiStatusConstants.failure)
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
    updateCart(ip)
  }

  switch (apiStatus) {
    case apiStatusConstants.success:
      return (
        <>
          <Navbar restoName={restoName} cart={cart} />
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
                  cart={cart}
                  incOrDecCart={incOrDecCart}
                />
              ))}
          </ul>
        </>
      )

    case apiStatusConstants.failure:
      return (
        <div>
          <h1>Cannot find what you are looking for!</h1>
        </div>
      )

    default:
      return (
        <Loader
          className="text-center"
          type="TailSpin"
          color="#00BFFF"
          height={50}
          width={50}
        />
      )
  }
}

export default Home
