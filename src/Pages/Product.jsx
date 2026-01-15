import React, { useState,useEffect } from 'react'
import Card from '../Components/Card';

const Product = () => {
    const [product, setProduct] = useState([])

    useEffect(()=>{
        fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then((data)=>setProduct(data.products));
    },[])
  return (
    <div className='container'>

    <div  className=' py-20 flex gap-2 justify-between flex-wrap'>
      {
        product.map((item)=>{
            return(
                <Card
                   ImgSrc={item.thumbnail}
                   price={item.price}
                   rating={item.rating}
                   title={item.title}
                />
            )
        })
      }
    </div>
    </div>
  )
}

export default Product
