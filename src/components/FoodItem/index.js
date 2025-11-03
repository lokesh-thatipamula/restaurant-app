import {useState, useContext} from 'react'

import CartContext from '../../context/CartContext'

import './index.css'

const FoodItem = props => {
  const {foodDetails, cartCount, incOrDecCart} = props

  const {addonCat} = foodDetails

  const dishId = foodDetails.dish_id
  const dishAvailability = foodDetails.dish_Availability
  const dishType = foodDetails.dish_Type
  const dishCalories = foodDetails.dish_calories
  const dishCurrency = foodDetails.dish_currency
  const dishDescription = foodDetails.dish_description
  const dishImage = foodDetails.dish_image
  const dishName = foodDetails.dish_name
  const dishPrice = foodDetails.dish_price

  const {cart} = useContext(CartContext)

  const [count, setCount] = useState(cart[dishId] || 0)

  return (
    <CartContext.Consumer>
      {value => {
        const {modifyCart} = value

        const onDecrement = () => {
          if (count > 0) {
            setCount(count - 1)
            incOrDecCart(cartCount - 1)
            modifyCart(dishId, count - 1)
          }
        }

        const onIncrement = () => {
          setCount(count + 1)
          incOrDecCart(cartCount + 1)
          modifyCart(dishId, count + 1)
        }

        return (
          <li className="list-container">
            <div className="first-column">
              {dishType === 1 ? (
                <h1 className="color-red">Non</h1>
              ) : (
                <h1 className="color-green">Veg</h1>
              )}
              <div>
                <h1>{dishName}</h1>
                <p>
                  {dishCurrency} {dishPrice}
                </p>
                <p>{dishDescription}</p>
                {dishAvailability ? (
                  <div className="count-buttons">
                    <button
                      type="button"
                      className="button-element"
                      onClick={onDecrement}
                    >
                      -
                    </button>
                    <p>{count}</p>
                    <button
                      type="button"
                      className="button-element"
                      onClick={onIncrement}
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <p className="color-red">Not available</p>
                )}
                <p className="custom-avail">
                  {addonCat.length > 0 && 'Customizations available'}
                </p>
              </div>
            </div>
            <p className="color-orange">{dishCalories} calories</p>
            <img src={dishImage} alt={dishName} />
          </li>
        )
      }}
    </CartContext.Consumer>
  )
}

export default FoodItem
