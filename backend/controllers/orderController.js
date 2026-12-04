import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js'
import mongoose from 'mongoose'
import Stripe from 'stripe'

//global variables
const currency = 'inr'
const deliveryCharges = 10

//gateway Initialize
const stript = new Stripe(process.env.STRIPE_SECRET_KEY);


//Placing Orders using Cash on Delivery Method (cod)
const placeOrder = async (req, res) => {

    try {

        const {userId, items, amount, address} = req.body;

        const orderData = {
            userID: userId,
            items,
            address,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        await userModel.findByIdAndUpdate(userId, {cartdata:{}});

        res.status(200).json({
            success: true,
            message: "Order Placed"
        })

        
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: err.message
        })
    }

}


//Placing Order using Stripe Method
const placeOrderStripe = async (req, res)=>{

    try {
        
        const {userId, items, amount, address} = req.body;
        const {origin} = req.headers;

        const orderData = {
            userID: userId,
            items,
            address,
            amount,
            paymentMethod: 'Stripe',
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData);
        await  newOrder.save();

        const line_items = items.map((item)=>({
            price_data: {
                currency: currency,
                product_data: {
                    name: item.name
                },
                unit_amount: item.price * 100
            },
            quantity: item.quantity
        }))

        line_items.push({
            price_data: {
                currency: currency,
                product_data: {
                    name: 'Delivery Charges'
                },
                unit_amount: deliveryCharges * 100
            },
            quantity: 1
        })

        const session = await stript.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            line_items,
            mode: 'payment'
        })

        res.json({success:true, session_url:session.url})

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: err.message
        })
    }

}

//  verify stripe
const verifyStripe = async (req, res)=>{
    
    const {userId, orderId, success} = req.body;
    try {
        
        if(success === "true"){
            await orderModel.findByIdAndUpdate(orderId, {payment: true})
            await userModel.findByIdAndUpdate(userId, {cartdata: {}});
            res.status(200).json({
                success: true
            })
        }else{
            await orderModel.findByIdAndDelete(orderId);
            res.status(200).json({
                success: false,
                message: "Payment was cancelled. Your order was not completed."
            })
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
    
}

//Placing order using Razorpay Method
const placeOrderRazorpay = async (req, res)=>{}


//All orders data for admin pannel
const allOrders = async (req, res) => {

    try {
        
        const orders = await orderModel.find({});
        res.json({
            success: true,
            orders
        })

    } catch (err) {
        console.log(err);
        res.json({
            success: false,
            message: err.message
        })        
    }

}

//User order data for forntend
const userOrders = async (req, res) => {
    try {
        
        const {userId} = req.body;

        const orders = await orderModel.find({userID: userId}).sort({date: -1});
        res.status(200).json({
            success: true,
            orders
        })


    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Server Error"
        })
    }
}

const trackOrder = async (req, res) => {
    try {
        const {userId, orderId} = req.body;

        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order"
            })
        }

        const order = await orderModel.findOne({_id: orderId, userID: userId}).select('status');
        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            })
        }

        res.status(200).json({
            success: true,
            status: order.status
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Unable to fetch order status"
        })
    }
}


//update order status from admin pannel
const updateStatus = async (req, res)=>{

    try {
        
        const {orderId, status} = req.body;
        await orderModel.findByIdAndUpdate(orderId, {status});
        res.status(200).json({
            success: true,
            message: "Status Updated"
        })

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Server Error"
        })
    }

}


export {placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, trackOrder, updateStatus, verifyStripe}