import axiosInstance from "./axiosInstance";
const apiService=async(httpMethod,url,reqBody,reqHeader)=>//reqHeader used only for media content
{
   const reqConfig={
    method:httpMethod,
    url,
    data:reqBody,
    headers:reqHeader
   }
   try
   {
      const response=await axiosInstance(reqConfig)
      return response 
   }
   catch(error)
   {
     return error
   }
}
export default apiService
