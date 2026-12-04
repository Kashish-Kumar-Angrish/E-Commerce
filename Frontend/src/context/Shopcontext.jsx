import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
export const shopContext = createContext();
import axios from "axios";

const ShopContextProvider = (props) => {

    const currency = '$'
    const delivery_fee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState(() => localStorage.getItem('token') || '');

    const addToCart = async (itemId, size) => {

        if (!token) {
            toast.error('Please log in before adding items to your cart.');
            return;
        }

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

        if(token){
            try {
                
                await axios.post(backendUrl + `/api/cart/add`, {itemId, size}, {headers: {token}});


            } catch (err) {
                console.log(err);
                toast.error(err.message);
            }
        }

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

    const updateQuantity = async (itemId, size, quantity) => {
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
        
        if(token){
            try {
                
                await axios.post(backendUrl + '/api/cart/update', {itemId, size, quantity}, {headers: {token}});

            } catch (err) {
                console.log(err);
                toast.error(err.message);
            }
        }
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

    const getProductsData = async () => {

        try{

            const response = await axios.get(backendUrl + '/api/product/list');
            if(response.data.success){
                setProducts(response.data.products);
            }else{
                toast.error(response.data.message);
            }

        }catch(err){
            console.log(err);
            toast.error(err.response?.data?.message || err.message);
        }
    }

    useEffect(()=>{
        getProductsData();
    },[])

    useEffect(() => {
        if (!token) return;

        let isCurrent = true;
        const loadUserCart = async () => {
            try {
                const response = await axios.post(backendUrl + '/api/cart/get', {}, {headers: {token}});
                if (!isCurrent) return;

                if (response.data.success) {
                    setCartItems(response.data.cartData);
                } else {
                    toast.error(response.data.message || 'Unable to load your cart.');
                }
            } catch (err) {
                if (!isCurrent) return;
                console.log(err);
                toast.error(err.response?.data?.message || err.message);
            }
        };

        loadUserCart();
        return () => {
            isCurrent = false;
        };
    }, [backendUrl, token])

    const value = {
        products, currency, delivery_fee,
        search, setSearch, showSearch, setShowSearch, cartItems, addToCart,
        getCardCount, updateQuantity, getCartAmount, backendUrl,
        setToken, token, setCartItems
    }

    return (
        <shopContext.Provider value={value}>
            {props.children}
        </shopContext.Provider>
    )

}

export default ShopContextProvider;