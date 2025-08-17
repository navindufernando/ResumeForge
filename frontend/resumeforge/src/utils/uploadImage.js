import { API_URL } from "./apiPaths";
import axiosInstance from "./axiosInstance";

const uploadImage = async (imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile);

    try {
        const response = await axiosInstance.post(API_URL.IMAGE.UPLOAD_IMAGE, formData, {
            headers: {
                'Content-Type': 'multipart/form-data', // see header for file update 
            },
        });

        return response.data; // Assuming the response contains the image URL
    }catch (error) {
        console.error('Error uploading image:', error);
        throw error; // Rethrow the error to handle it in the calling function
    }
};

export default uploadImage;