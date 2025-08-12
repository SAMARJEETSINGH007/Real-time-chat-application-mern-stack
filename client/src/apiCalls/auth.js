import {axiosInstance} from './index';
const signupUser=async(user)=>
{
    try {
        const response=await axiosInstance.post('api/authsignup',user);
        return response.data;   
    } catch (error) {
        return error;        
    }
}