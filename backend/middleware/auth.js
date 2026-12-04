import jwt from 'jsonwebtoken'


const authUser = async(req, res, next)=>{

    const {token} = req.headers;

    if(!token){
        return res.status(401).json({
            success: false,
            message: "Not authorized login again"
        })
    }

    try{

        const token_decode = jwt.verify(token, process.env.SECRET_KEY);
        req.body.userId = token_decode.userId || token_decode.id
        next();

    }catch(err){
        console.log(err);
        return res.status(401).json({
            success: false,
            message: "Not authorized login again"
        })
    }

}

export default authUser