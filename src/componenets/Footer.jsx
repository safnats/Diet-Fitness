import React from 'react'
import { Link } from 'react-router-dom'


function Footer() {
  return (
    <>
  <div className='row bg-success d-flex p-5 text-light' style={{fontFamily:"cursive"}}>

  <div className="col-lg-4">
    <h1>About Diet&Fitness</h1>
    <p className='mt-4'>A healthy diet and regular exercise are fundamental to overall well-being, providing the energy and nutrients the body needs to function and thrive. A balanced diet, rich in fruits, vegetables, lean proteins, and whole grains, fuels the body while reducing the risk of chronic diseases like heart disease and diabetes. </p>
   
  </div>
  <div className="col-lg-4 ">
    <h1>Meals Pages</h1>
    <Link to="/mealplan" className='d-flex text-decoration-none mt-3'><button className='btn btn-success'>MealsPlan</button></Link>
    <Link to="/addM" className='d-flex text-decoration-none'><button className='btn btn-success'>Add Meal</button></Link>
   <Link to="/editM/:id" className='d-flex text-decoration-none'><button className='btn btn-success'>Edit Meal</button></Link>
  </div>
  <div className="col-lg-4">
    <h1>Exercise Pages</h1>
    <Link to="/exercies" className='d-flex text-decoration-none mt-3'><button className='btn btn-success'>Exercise Plan</button></Link>
    <Link to="/addM" className='d-flex text-decoration-none'><button className='btn btn-success'>Add Exercise</button></Link>
   <Link to="/editE/:id" className='d-flex text-decoration-none'><button className='btn btn-success'>Edit Exercise</button></Link>
  </div>
  </div>
  
    </>
  )
}

export default Footer
