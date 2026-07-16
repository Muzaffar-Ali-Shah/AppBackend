
import connectDB from './db/dbconnect.js'


connectDB()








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