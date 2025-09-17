import React from 'react'
import "./Cart.css"
import CartCard from '../../components/CartCard/CartCard'
import { useSelector } from 'react-redux'
import ec from "../../assets/emptycart.png"

function Cart({ search }) {   // <-- Nav se search aayega
  let items = useSelector(state => state)
  let total = items.cart.reduce((a, b) => a + b.price, 0)

  // search filter lagaya
  const filteredCart = items.cart.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='cart'>
      {items.cart.length <= 0 ? (
        <div className="empty-cart">
          <img src={ec} alt="" />
          <h1>Empty Cart</h1>
        </div>
      ) : (
        <div className='cartCard-section'>
          {filteredCart.length > 0 ? (
            filteredCart.map((item) => (
              <CartCard 
                key={item.id} 
                name={item.name} 
                image={item.image} 
                price={item.price} 
                id={item.id} 
              />
            ))
          ) : (
            <h2 >
              Product not Found in Cart
            </h2>
          )}

          <div className="price-section">
            <span>Total Products : {filteredCart.length}</span>
            <span>Total Price : Rs {filteredCart.reduce((a,b)=>a+b.price,0)}/- </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart