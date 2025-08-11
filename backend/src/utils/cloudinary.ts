import cloudinary from 'cloudinary';
import fs from 'fs';

// Configuration
cloudinary.v2.config({
    cloud_name: process.env.CLOUDI_API_NAME, 
    api_key: process.env.CLOUDI_API_KEY, 
    api_secret: process.env.CLOUDI_API_SECRET
});


const uploadOneCloudinary = async(localFilePath: string)=>{
    try {
        if(!localFilePath){
            return null
        }else{
            const response = await cloudinary.v2.uploader.upload(localFilePath as string, {
                resource_type: 'auto'
            })
    
            // console.log(response.url)
            fs.unlinkSync(localFilePath as string)
            return response
        }
    } catch (error) {
        fs.unlinkSync(localFilePath as string)
        return null
    }
}

export default uploadOneCloudinary;