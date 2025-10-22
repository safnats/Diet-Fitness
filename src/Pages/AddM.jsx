import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AddmealsAPI } from '../Service/allAPI'


function AddM() {
  const[addMeal,setaddmeal]=useState({id:"",name:"",calories:"",type:""})


  const navigate=useNavigate() //re-direct to otherpage





  const handleaddmeal=async(e)=>{


    e.preventDefault();


    try {
      await AddmealsAPI(addMeal)  //send post request




      setaddmeal({id:"",name:"",calories:"",type:""})  // clear the input field


      navigate("/mealplan")  // other page 

      alert("✅ Meal added successfully!")


    } catch (error) {
      console.log(error);
      
    }
  }
  return (
    <>
    <form onSubmit={handleaddmeal} className="p-4 bg-light rounded shadow">
      <h4>Add New Meal 🍎</h4>

        <input
                type="text"
        className="form-control mb-2"
        placeholder="Enter ID"
        value={addMeal.id}
        onChange={(e)=>setaddmeal({...addMeal,id:(e.target.value)})}
       
      />
       <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter Your Name"
        value={addMeal.name}
        onChange={(e)=>setaddmeal({...addMeal,name:(e.target.value)})}
       
      />
       <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter Your Calorie"
        value={addMeal.calories}
        onChange={(e)=>setaddmeal({...addMeal,calories:(e.target.value)})}
       
      />
       <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter Your Type"
        value={addMeal.type}
        onChange={(e)=>setaddmeal({...addMeal,type:(e.target.value)})}
       
      />
         <button type="submit" style={ { minLength:"30px"}} className="btn btn-success w-100">
          Add Meal
        </button>
</form>
    </>
    
  )
}

export default AddM
