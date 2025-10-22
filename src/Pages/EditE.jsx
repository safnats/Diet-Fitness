import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { EditexerciseAPI, getnewexercisesAPI } from '../Service/allAPI'


function EditE() {

    const[editexercise,setEditexercise]=useState({id:"",name:"",duration:"",caloriesBurned:""})
    const navigate=useNavigate()
    const { id } = useParams();
  


 useEffect(() => {
    const fetchExercise = async () => {
      try {
        const res = await getnewexercisesAPI(id);
        setEditexercise(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchExercise();
  }, [id]);

    const handleUpdate=async()=>{
        try {
     
             await EditexerciseAPI(id,editexercise)
              alert("updated successfully!");
      navigate('/exercies');

        } catch (error) {
            console.log(error);
            
        }
    }
  return (
    <>
      <div className="container mt-4">
      <h3 className="text-center mb-3">Edit excercise</h3>
      <div className="card p-4 shadow-sm">
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Excercise Name"
          value={editexercise.name}
          onChange={(e) => setEditexercise({ ...editexercise, name: e.target.value })}
        />
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Duration"
          value={editexercise.duration}
          onChange={(e) => setEditexercise({ ...editexercise, duration: e.target.value })}
        />
         <input
          type="number"
          className="form-control mb-2"
          placeholder="Calories Burned"
          value={editexercise.caloriesBurned}
          onChange={(e) => setEditexercise({ ...editexercise, caloriesBurned: e.target.value })}
        />
       
        <button className="btn btn-success w-100" onClick={handleUpdate}>
          Update 
        </button>
      </div>
    </div>
    
    </>
  )
}

export default EditE
