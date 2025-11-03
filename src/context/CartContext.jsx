import React from 'react'

const CartContext = React.createContext({
  cart: {},
  modifyCart: () => {},
})

export default CartContext
