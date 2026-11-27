import { useContext, useState } from 'react';
import { useParams } from 'react-router-dom'
import { shopContext } from '../context/Shopcontext';
import { FaStar } from 'react-icons/fa';
import RelatedProduct from '../components/RelatedProduct';

const Product = () => {

    const { productId } = useParams();
    const { products, currency, addToCart } = useContext(shopContext);
    const [selectedImage, setSelectedImage] = useState(null);
    const [size, setSize] = useState('');

    const productData = products.find((item) => item._id === productId);

    const productImages = productData
        ? (Array.isArray(productData.image) ? productData.image : [productData.image]).filter(Boolean)
        : [];
    const image = productImages.includes(selectedImage) ? selectedImage : productImages[0];

    return productData ? (
        <div className='border-t-2 pt-10 transition-opacity ease-n duration-500 opacity-100'>
            {/* -------------------product data---------------- */}
            <div className='flex sm:gap-12 flex-col sm:flex-row'>

            {/* ---------------porduct images------------- */}
            <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
                <div className='flex flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
                    {
                        productImages.map((item, index)=>(
                            <button type='button' onClick={() => setSelectedImage(item)} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'>
                                <img src={item} alt={`${productData.name} view ${index + 1}`} className='w-full' />
                            </button>
                        ))
                    }
                </div>
                <div className='w-full sm:w-[80%]'>
                    {image && <img className='w-full h-auto' src={image} alt={productData.name} />}
                </div>
            </div>

                {/** -------------------product info------------------ */}
                <div className='flex-1 '>
                    <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
                    <div className='flex items-center gap-1 mt-2 text-yellow-500' aria-label='5 out of 5 stars'>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar key={star} className='w-4 h-4' aria-hidden='true' />
                        ))}
                        <p className='pl-2'>(122)</p>
                    </div>
                    <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
                    <p className='mt-5 text-grey-500 md:w-4/5'>{productData.description}</p>
                    <div className='flex flex-col gap-4 my-8'>
                        <p>Select size</p>
                        <div className='flex gap-2'>
                            {productData.sizes.map((item, index)=>(
                                <button onClick={()=>setSize(item)} className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500 ': ''}`} key={index}>{item}</button>
                            ))}
                        </div>
                    </div>
                    <button
                        type='button'
                        onClick={() => addToCart(productData._id, size)}
                        className='bg-black text-white px-8 py-3'
                    >
                        ADD TO CART
                    </button>
                
                <hr className='mt-8 sm:w-4/5' />
                <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
                    <p>100% original product.</p>
                    <p>Cash on delivery is availabel on this product.</p>
                    <p>Easy return and exchange policy within 7 days</p>
                </div>
                </div>

            </div>

            {/** ------------------Discription and Review section-------------------- */}
            <div className='mt-20'>
                <div className='flex gap-5 '>
                    <b className='border px-5 py-3 text-sm'>Description</b>
                    <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
                </div>
                <div className='flex flex-col gap-4 border px-6 py-6 mt-2 text-sm text-gray-500'>
                    <p>An ecommerce sebsite is an online platform that facilitates the buying and selling of products of services over the internet. It server a virtual market place where business and individual can showcase there products, interact with customer and conduct transation without the need for a physical presence. E-commerce website have gained immence popularity due to their convience, accessibility and the global reach they offer. </p>
                    <p>E-Commerce website typically displays products or services along with detailed descriptions, images, prices, and any available variations. (eg size, colors). each product has its own dedicated page with relivant information.</p>
                </div>
            </div>
            
            {/** -----------------------Display Related Product--------------------- */}
            <RelatedProduct category={productData.category} subCategory={productData.subCategory} />

        </div>
    ) : <div className='opacity-0'>

    </div>
}

export default Product
