import express from 'express'
import connectDB from './db/dbconnect.js'
import { app } from './app.js'


connectDB()
.then(()=>{
   app.listen(process.env.PORT || 7000,()=>{
      console.log`app listining on ${process.env.PORT}`
   })
})
.catch((err)=>{
   console.log("Mongo DB connection Error",err)
   throw err
})








/*(async ()=>{
 try {
     await mongoose.connect(`${process.env.Mongodb_uri}/${DB_Name}`)
     app.on("error",(error)=>{
        console.log("Error express m hay", error)
        throw error
     })
     app.listen(process.env.PORT,()=>{
        console.log(`App running on port: ${process.env.PORT}`)
     })
 } catch (error) {
    console.error("Error agaya bhai")
    throw error
 }
})()

*/