import React, { useContext, useEffect, useState } from 'react'
import { shopContext } from '../context/Shopcontext'
import Title from './Title'
import Productitem from './Productitem'

const RelatedProduct = ({category, subCategory}) => {

    const {products} = useContext(shopContext)
    const [related, setRelated] = useState([])

    useEffect(()=>{

        if(products.length > 0){

            let productCopy = products.slice();
            productCopy = productCopy.filter((item)=>category === item.category)
            productCopy = productCopy.filter((item)=> subCategory === item.subCategory );

            setRelated(productCopy.slice(0,5));

        }

    },[products])

  return (
    <div className='my-24'>
        <div className='text-center text-3xl py-2'>
            <Title text1={'related'} text2={'PRODUCTS'} />
        </div>
        <div className='grid grid-col-2 sm:grid-cols-3 mg:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {related.map((items, index)=>(
                <Productitem key={index} id={items._id} name={items.name} price={items.price} image={items.image} />
            ))}
        </div>
    </div>
  )
}

export default RelatedProduct