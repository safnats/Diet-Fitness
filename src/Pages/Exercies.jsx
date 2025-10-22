import React, { useEffect, useState } from 'react'
import { DeleteExerciesAPI, getexercisesAPI } from '../Service/allAPI'
import { Link } from 'react-router-dom'



function Exercies() {

    const[exercises,setExercises]=useState([])
    useEffect(()=>{
        getExercies()
    },[])
    const getExercies=async()=>{

      try {
      const   result= await getexercisesAPI()
     
        setExercises(result.data)
        
      } catch (error) {
        console.log(error);
        
      }
    }

    const DeleteExcerieses=async(id)=>{
  try {
    await DeleteExerciesAPI(id)
    getExercies()
    
  } catch (error) {
    console.log(error);
    
  }
    }
  return (
    <>
       <div className="container ex-bg mt-4">
                <h2 className="text-center text-light fw-bold mt-2  "style={{fontFamily:"cursive"}}>Exercise Plan</h2>
                <table className="table table-bordered table mt-4">
                    <thead className="table-info ">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>duration </th>
                            <th>caloriesBurned</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            exercises.map(ex => (
                                <tr key={ex.id}>
                                    <td>{ex.id}</td>
                                    <td>{ex.name}</td>
                                    <td>{ex.duration}</td>
                                    <td>{ex.caloriesBurned}</td>
                                 <td>
                                             <Link to={`/editE/${ex.id}`}><button className='btn btn'><i class="fa-solid fa-pencil text-success"></i></button></Link>
                                     <button onClick={()=>DeleteExcerieses(ex.id)} className="btn btn ms-5" ><i class="fa-solid fa-trash text-danger"></i></button>
                                 </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
                <Link to={`/addE`}>
                    <button className='btn btn-success me-2'>Add Meal</button>
                </Link>
                 <Link to={`/`}>
                                    <button className='btn btn-success me-2'>Back</button>
                                    
                                </Link>
                


            </div>

    </>
  )
}

export default Exercies
