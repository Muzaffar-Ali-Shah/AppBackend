
import mongoose from 'mongoose'
import { DB_Name } from '../constant.js'

const connectDB = async ()=>{
    try {
        
        const connectionInstance= await mongoose.connect(`${process.env.Mongodb_uri}/${DB_Name}`)
       console.log(`\n Mongoo DB Connect !! DB Host: ${connectionInstance.connection.host}`)
    } catch (error) {
        console.log("Mongo DB connection Error", {error})
        process.exit(1)
    }
}

export default connectDB