import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import jsonwebtoken from 'jasonwebtoken'

const userSchema = new mongoose.Schema(
    {
       username: {
        type: String,
        required: true,
        unique: true,
        lowercase:true,
        trim:true,
        index: true  //for better optimized searching we use index
       },
       email: {
        type: String,
        required: true,
        unique: true,
        lowercase:true,
        trim:true,
       },
       fullName: {
        type: String,
        required: true,
        trim:true,
        index: true 
       },
       avatar: {
        type: String,       //cloudinary url
        required: true,
       },
       coverImage: {
        type: String,    //cloudinary url
        required: true,
       },
       Password: {
        type: String,
        required: true,
       },
       refreshToken: {
        type: String,
        required: true,
       },
       watchHistory: [
       {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Video"
       }
    ],


    }, {timestamps:true}
)

userSchema.pre('save', async function(next){
    if(!this.isModified('Password')) return next()
   this.Password= bcrypt.hash(this.Password, 10)
    next()
})

userSchema.methods.isPasswordCorrect= async function(Password){
 return await bcrypt.compare(Password,this.Password)    //true or false return whether stored password matches with the user password or not
}

userSchema.methods.generateAccessToken = function(){
  return jwt.sign(
     {
        _id: this.id,
        username: this.username,
        email: this.email,
        
     },
     process.env.accessTokenSecret
  )
  
}

userSchema.methods.generateRefreshToken = function(){
  return jwt.sign(
     {
        _id: this.id,                  //its similar to generate one the only diff is we dont need much info in this token
        
     },
     process.env.refreshTokenSecret
  )
  
}

export const User = mongoose.model('User',userSchema)