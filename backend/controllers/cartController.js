import userModel from "../models/userModel.js";



//Add product to user Cart
const addToCart = async(req, res)=>{

    try {

        const {userId, itemId, size} = req.body;

        const userData = await userModel.findById(userId);
        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        const cartData = userData.cartdata ?? {};

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1
            }
            else{
                cartData[itemId][size] = 1
            }
        }else{
            cartData[itemId] = {}
            cartData[itemId][size] = 1
        }

        await userModel.findByIdAndUpdate(userId, {cartdata: cartData});
        res.status(200).json({
            success: true,
            message: "Added to Cart"
        })
        
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Server error"
        })
    }

}

//update user Cart
const updateCart = async(req, res)=>{

    try{   
        const {userId, itemId, size, quantity } = req.body;

        const userData = await userModel.findById(userId);
        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        const cartData = userData.cartdata ?? {};

        if (!cartData[itemId]?.[size]) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            })
        }
        cartData[itemId][size] = quantity;

        await userModel.findByIdAndUpdate(userId, {cartdata: cartData});
        res.status(200).json({
            success: true,
            message: "Cart Updated"
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Server Error"
        })
    }

}


//get user cart data
const getUserCart = async (req, res)=>{

    try {
        
        const {userId} = req.body;

        const userData = await userModel.findById(userId);
        if (!userData) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        const cartData = userData.cartdata ?? {};

        res.status(200).json({
            success: true,
            cartData
        })

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Server error"
        })
    }

}

export {addToCart, updateCart, getUserCart}