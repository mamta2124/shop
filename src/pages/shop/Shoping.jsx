import React, { useState } from 'react'
import "./Shoping.css"
import { category } from '../../Category'
import { productdata } from '../../productdata'
import Product from '../../components/Product/Product'
import { FaShopify } from "react-icons/fa";

function Shoping({ search }) {   // <-- yahan Nav se search aayega
  let [cate, setCate] = useState(productdata)

  function filterProducts(category) {
    if (category === "All") {
      setCate(productdata)
    } else {
      const updatedata = productdata.filter(
        (item) => (item.category === category)
      )
      setCate(updatedata)
    }
  }

  //  search ke according filter karenge
  const filteredData = cate.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='shop'>
      <div className="head">
        <span>Shop</span>
        <FaShopify />
      </div>

      {/* Category Section */}
      <div className="category-sec">
        {category.map((item) => (
          <div className="category-card" key={item.name} onClick={() => {
            filterProducts(item.name)
          }}>
            <img src={item.image} alt="" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      {/* Product Section */}
      <div className="product-section">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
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
            Product not Found
          </h2>
        )}
      </div>
    </div>
  )
}

export default Shoping