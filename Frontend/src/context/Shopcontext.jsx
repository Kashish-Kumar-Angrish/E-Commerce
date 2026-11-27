import { createContext, useEffect, useState } from "react";
import { products } from '../assets/assets'
import { toast } from "react-toastify";
export const shopContext = createContext();

const ShopContextProvider = (props) => {

    const currency = '$'
    const delivery_fee = 10;
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});

    const addToCart = async (itemId, size) => {

        if(!size){
            toast.error('Select Product size');
            return;
        }

        let cartData = structuredClone(cartItems);

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1
            }
            else{
                cartData[itemId][size] = 1
            }
        }
        else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1
        }
        setCartItems(cartData);

    }

    const getCardCount = () =>{
        let totalCount = 0;

        for (const items in cartItems) {
            for(const item in cartItems[items]){
                try {
                    if(cartItems[items][item] > 0){
                        totalCount  += cartItems[items][item]
                    }
                } catch (error) {
                    
                }
            }
            
        }
        return totalCount;
    }

    const updateQuantity = (itemId, size, quantity) => {
        const parsedQuantity = Number(quantity);
        if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0) return;

        setCartItems((currentCart) => {
            const cartData = structuredClone(currentCart);
            if (!cartData[itemId]?.[size]) return cartData;

            if (parsedQuantity === 0) {
                delete cartData[itemId][size];
                if (Object.keys(cartData[itemId]).length === 0) {
                    delete cartData[itemId];
                }
            } else {
                cartData[itemId][size] = parsedQuantity;
            }

            return cartData;
        });
    }

    const getCartAmount = ()=>{
        
        let totalAmount = 0;
        for(const items in cartItems){
            let itemInfo = products.find((product)=>product._id === items);
            for(const item in cartItems[items]){
                try {
                    if(cartItems[items][item] > 0){
                        totalAmount += itemInfo.price * cartItems[items][item]
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalAmount;
    }

    const value = {
        products, currency, delivery_fee,
        search, setSearch, showSearch, setShowSearch, cartItems, addToCart,
        getCardCount, updateQuantity, getCartAmount
    }

    return (
        <shopContext.Provider value={value}>
            {props.children}
        </shopContext.Provider>
    )

}

export default ShopContextProvider;