import mongoose from 'mongoose'

const connectDB = async ()=>{

    const conn = process.env.MONGO_URI || 'http//localhost:27017/ecommerce'

    if(!conn){
        throw new Error("MongoDB string is not defined");
    }

    await mongoose.connect(conn);
    console.log("Connected to Database");

}

export default connectDB;