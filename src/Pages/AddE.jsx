import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AddexerciesAPI } from '../Service/allAPI'


function AddE() {
    const[addexercies,setAddexercies]=useState({id:"",name:"",duration:"",caloriesBurned:""})
    const navigate=useNavigate()

    const handleAddexcerise=async(e)=>{
        e.preventDefault()
        try {
             await AddexerciesAPI(addexercies)  // send post request
             setAddexercies({id:"",name:"",duration:"",caloriesBurned:""}) // resert fields
             navigate('/exercies')
              alert("✅  added successfully!")
        } catch (error) {
            console.log(error);
            
            
        }
    }
  return (
    <>
     <form onSubmit={handleAddexcerise} className="p-4 bg-light rounded shadow">
      <h4>Add New Exercise</h4>

        <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter ID"
        value={addexercies.id}
        onChange={(e)=>setAddexercies({...addexercies,id:(e.target.value)})}
       
      />
       <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter Your Name"
      value={addexercies.name}
        onChange={(e)=>setAddexercies({...addexercies,name:(e.target.value)})}
       
       
      />
       <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter duration"
       value={addexercies.duration}
        onChange={(e)=>setAddexercies({...addexercies,duration:(e.target.value)})}
       
       
      />
       <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter caloriesBurned"
        value={addexercies.caloriesBurned}
        onChange={(e)=>setAddexercies({...addexercies,caloriesBurned:(e.target.value)})}
       
       
      />
         <button type="submit" className="btn btn-success w-100">
          Add Meal
        </button>
</form>
    </>
  )
}

export default AddE
