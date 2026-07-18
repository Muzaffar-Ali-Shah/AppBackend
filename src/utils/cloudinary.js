import {v2} from 'cloudinary'
import fs from 'fs'


 cloudinary.config({ 
        cloud_name: process.env.cloudinary_cloudName, 
        api_key: process.env.cloudinary_api_key, 
        api_secret: process.env.cloudinary_api_secret
    });


    const uploadOnCloudinary = async (LocalFilePath) =>{
    try {

          if(!LocalFilePath)  return null
        const response= await cloudinary.v2.uploader.upload (LocalFilePath,{resource_type: 'auto'})
          //file uploaded successfully
          console.log('file is uploaded on cloudinary',response.url)
          return response
          
    } catch (error) {
        fs.unlinkSync(LocalFilePath) //remove the local save temp file as upload fails
    }
   
    }

    export {uploadOnCloudinary}
