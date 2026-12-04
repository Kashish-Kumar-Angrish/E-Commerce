import validator from  'validator'
import userModel from '../models/userModel.js'
import bycript from 'bcrypt'
import jwt from 'jsonwebtoken'

//creating token
const createToken = (id) => {
    return jwt.sign({userId: id}, process.env.SECRET_KEY)
}

//route for user login
const loginUser = async(req, res)=>{

    try {

        const {email, password} = req.body ?? {};

        if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            })
        }

        const normalizeEmail = email.trim().toLowerCase();
        const existingUser = await userModel.findOne({email: normalizeEmail});
        if(!existingUser){
            return res.status(400).json({
                success: false,
                message: "user does not exist"
            })
        }

        const isMatched = await bycript.compare(password, existingUser.password);

        if(!isMatched){
            return res.status(400).json({
                success: false,
                message: "User or password is incorrect"
            })
        }

        const token = createToken(existingUser._id);

        res.status(200).json({
            success: true,
            token
        })

        
    } catch (err) {
        console.log(err)
        return res.status(500).json({
            success: false,
            message: "Server Error"
        })
    }

}

//route for user registration
const registerUser = async(req, res)=>{

    try {
        
        const {name, email, password} = req.body;

        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are requried"
            })
        }

        const normalizeName = name.trim();
        const normalizeEmail = email.trim().toLowerCase();

        if(normalizeName.length < 2 ){
            return res.status(400).json({
                success:false,
                message: "Enter a valid name"
            })
        }

        if (/[@#$%^&*]/.test(normalizeName) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeName)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid name without @, #, $, %, ^, &, or *"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        if(password.toLowerCase() === normalizeEmail){
            return res.status(400).json({
                success: false,
                message: "password must be different from email"
            })
        }

        if (!/[A-Z]/.test(password)) {
            return res.status(400).json({
                success: false,
                message: "Password must include at least one uppercase letter"
            });
        }

        if (!/[^A-Za-z0-9]/.test(password)) {
            return res.status(400).json({
                success: false,
                message: "Password must include at least one special character"
            });
        }

        const exist = await userModel.findOne({email: normalizeEmail})
        if(exist){
            return res.status(409).json({
                success: false,
                message: "User already exits ! try to login"
            })
        }

        // validating email format & strong password
        if(!validator.isEmail(normalizeEmail)){
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email eddress"
            })
        }

        if(password.length < 8){
            return res.status(400).json({
                success: false,
                message: "passsword must be of 8 characters"
            })
        }

        //hashing User password
        const salt = await bycript.genSalt(10);
        const hashedPassword = await bycript.hash(password, salt);

        const user = await userModel.create({
            name: normalizeName,
            email: normalizeEmail,
            password: hashedPassword
        })
        
        const token = createToken(user._id)
        
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            token
        })


    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        })
    }
    
}

//Routes for admin login
const adminLogin = async(req, res)=>{

    try {

        const {email, password} = req.body;

        if(email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD){
            return res.status(401).json({
                success: false,
                message: "email or passwrod is incorrect"
            })
        }

        const token = jwt.sign(email+password, process.env.SECRET_KEY);
        
        res.status(200).json({
            success: true,
            token
        })

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Server error"
        })
    }

}

export {loginUser, registerUser, adminLogin}