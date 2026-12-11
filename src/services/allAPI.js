import apiService from "../API/apiService";

//register api:Called by Auth Component when register button clicked

export const registerAPI=async(userData)=>
{
    return await apiService("POST","/register",userData)
}   

//Logn api:Called by Auth Component when login button clicked

export const loginAPI=async(userData)=>
{
    return await apiService("POST","/login",userData)
}   