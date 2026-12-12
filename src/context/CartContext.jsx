
import { createContext, useState } from 'react'

export const CartContext = createContext()

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem('urbanwear-cart') || '[]')
  )

  function updateCart(newCart) {
    setCartItems(newCart)
    localStorage.setItem('urbanwear-cart', JSON.stringify(newCart))
  }

  function addToCart(newItem) {
    const updatedCart = [...cartItems]
    let itemFound = false

    for (let i = 0; i < updatedCart.length; i++) {
      const item = updatedCart[i]

      if (
        item.id === newItem.id &&
        item.color === newItem.color &&
        item.size === newItem.size
      ) {
        item.quantity += newItem.quantity
        itemFound = true
        break
      }
    }

    if (itemFound === false) {
      updatedCart.push(newItem)
    }

    updateCart(updatedCart)
  }

  let cartCount = 0

  for (let i = 0; i < cartItems.length; i++) {
    cartCount += cartItems[i].quantity
  }

  return (
    <CartContext.Provider
      value={{ cartItems, cartCount, addToCart, updateCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
