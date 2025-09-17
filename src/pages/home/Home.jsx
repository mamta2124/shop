import React, { useState } from 'react'
import bg from "../../assets/bg0.gif"
import "./Home.css"
import { category } from '../../Category'
import Product from '../../components/Product/Product'
import { productdata } from '../../productdata'

function Home({ search }) {   // <-- yahan Nav se search milega
  let [cate, setCate] = useState(productdata)

  function filterProducts(category) {
    const updatedata = productdata.filter(
      (item) => (item.category === category)
    )
    setCate(updatedata)
  }

  //  search ke basis pr filter
  const filteredData = cate.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='home'>
      <div className="hero-bg">
        <img src={bg} alt="" />
      </div>

      {/* Category Section */}
      <div className="category-sec">
        {category.slice(0, 5).map((item) => (
          <div className="category-card" key={item.name} onClick={() => {
            filterProducts(item.name)
          }}>
            <img src={item.image} alt="" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      <h1>Trending Products</h1>
      <div className="product-section">
        {filteredData.length > 0 ? (
          filteredData.slice(0, 8).map((item) => (
            <Product 
              key={item.id} 
              name={item.name} 
              price={item.price} 
              image={item.image} 
              id={item.id} 
            />
          ))
        ) : (
          <h2 >
            Product Not Found..
          </h2>
        )}
      </div>
    </div>
  )
}

export default Home