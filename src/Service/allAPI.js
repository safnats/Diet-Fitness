import Exercies from "../Pages/Exercies"
import Meals from "../Pages/Meals"
import commonAPI from "./commonAPI"



const BASEURL = "https://diet-fitne.onrender.com/meals";
const OTHERURL = "https://diet-fitne.onrender.com/exercises";
// using get method meals 
 export const getMealsAPI=async()=>{
    return await commonAPI("GET",`${BASEURL}`,{})
 }

 // using delete method of meals

 export const DeletemealsAPI=async(id)=>{
    return await commonAPI("DELETE",`${BASEURL}/${id}`,{})
 }

 // using post method of meals
  export const AddmealsAPI= async(meals)=>{
   return await commonAPI("POST",`${BASEURL}`,meals)

  }
  // using put method 

  export const EditmealAPI=async(id,meals)=>{
   return await commonAPI("PUT",`${BASEURL}/${id}`,meals)
  }
  // get single meal api

export const getEditmeaLAPI=async(id)=>{
   return await commonAPI("GET",`${BASEURL}/${id}`,{})
}

   ////  EXCERCIES API    ////////


// get exercises method
 export const getexercisesAPI=async()=>{
   return await commonAPI("GET",`${OTHERURL}`,{})
 }
 // DELETE Exercies 
  export const DeleteExerciesAPI=async(id)=>{
   return await commonAPI("DELETE",`${OTHERURL}/${id}`,{})
  }
// post method
export const AddexerciesAPI=async(exercises)=>{
   return await commonAPI("POST",`${OTHERURL}`,exercises)
}
// put method

export const EditexerciseAPI=async(id,exercises)=>{
   return await commonAPI("PUT",`${OTHERURL}/${id}`,exercises)
}
// single get api
export const getnewexercisesAPI=async(id)=>{
   return await commonAPI("GET",`${OTHERURL}/${id}`,{})
}