import jwt from 'jsonwebtoken'

const adminAuth = async (req, res, next)=>{

    try{

        const {token} = req.headers

        if(!token){
            return res.status(401).json({
                success: false,
                message: "Unauthorized Access"
            })
        }

        const token_decode = jwt.verify(token, process.env.SECRET_KEY);
        if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.status(401).json({
                success: false,
                message: "Unauthorized Access"
            })
        }
        next();


    }catch(err){
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Server error"
        })
    }
}

export default adminAuth;