import React, { useEffect, useState } from 'react'

import { Link } from 'react-router-dom'
import { DeletemealsAPI, getMealsAPI } from '../Service/allAPI'




function Mealplan() {
    const [meal, setmeals] = useState([])

    useEffect(() => {
        getmeal()
        
    }, [])



    const getmeal = async () => {
        try {
            const result = await getMealsAPI()
            console.log(result);
            setmeals(result.data)}
             catch (error) {
            console.log(error);} }

       const Deletemeal = async (id) => {
        try {
            await DeletemealsAPI(id)
            getmeal()
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
            <div className=" diet-bg container mt-4">
                <h2 className="text-center text-light fw-bold mb-3"style={{fontFamily:"cursive"}}>MEALS PLAN</h2>
                <table className="table border shadow p-5 rounded table-bordered table-striped">
                    <thead className="">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Calories</th>
                            <th>Type</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            meal.map(meals => (
                                <tr key={meals.id}>
                                    <td>{meals.id}</td>
                                    <td>{meals.name}</td>
                                    <td>{meals.calories}</td>
                                    <td>{meals.type}</td>
                                    <td>
                                     <Link to={`/editM/${meals.id}`}><button className='btn btn'><i class="fa-solid fa-pencil text-success"></i></button></Link>
                               
                                        <button onClick={()=>Deletemeal(meals.id)} className="btn btn ms-5" ><i class="fa-solid fa-trash text-danger"></i></button>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
                <Link to={`/addM`}>
                    <button className='btn btn-success me-2 ' sa>Add Meal</button>

                </Link>
                <Link to={`/`}>
                    <button className='btn btn-success  ' >Back</button>
                    
                </Link>


            </div>

        </>
    )
}

export default Mealplan
