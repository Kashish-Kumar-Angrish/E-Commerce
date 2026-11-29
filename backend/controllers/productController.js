import {v2 as cloudinary} from 'cloudinary'
import productModel from '../models/productModel.js';

//function for adding product
const addProduct = async (req, res) =>{

    try {
        
        const {name,description, price, image,  category, subCategory, size, bestSeller} = req.body;

        const image1 = req.files.image1 && req.files.image1[0]
        const image2 = req.files.image2 && req.files.image2[0]
        const image3 = req.files.image3 && req.files.image3[0]
        const image4 = req.files.image4 && req.files.image4[0]

        const images = [image1, image2, image3, image4].filter((item)=>item !== undefined)

        let imagesUrl = await Promise.all(
            images.map(async(item)=>{
                let result = await cloudinary.uploader.upload(item.path, {resource_type: 'image'});
                return result.secure_url
            })
        )

        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestSeller: bestSeller === 'true' ? true : false,
            size: Array.isArray(size) ? size : JSON.parse(size || '[]'),
            image: imagesUrl,
            date: Date.now()
        }

        console.log(productData)

        const product = new productModel(productData);

        await product.save();

        res.json({
            success: true,
            message: 'Product Added'
        })

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }

}


//function for list Product
const listProduct = async (req, res)=>{

    try{

        const products = await productModel.find({});

        return res.status(200).json({
            success: true,
            products
        })

    }catch(err){
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "server error"
        })
    }

}


//function for Remove product 
const removePoduct = async (req, res)=>{

    try {
        
        await productModel.findByIdAndDelete(req.body.id);
        return res.status(200).json({
            success: true,
            message: "Product removed"
        })

    } catch (err) {
        console.log(err);
        res.json({
            success: false,
            message: "Server error"
        })
    }

}


//function for single product info
const singleProductDetails = async (req, res)=>{

    try {

        const {productId} = req.body;
        const product = await productModel.findById(productId);

        return res.status(200).json({
            success: true,
            product
        })

        
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Server error"
        })
    }

}


export {addProduct, listProduct, removePoduct, singleProductDetails}