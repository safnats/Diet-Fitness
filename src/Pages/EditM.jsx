import React, { useEffect, useState } from 'react'
import { EditmealAPI, getEditmeaLAPI} from '../Service/allAPI'
import { useNavigate, useParams } from 'react-router-dom';



function EditM() {
 const [editmeal, setEditmeal] = useState({ id: "", name: "", calories: "", type: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const result = await getEditmeaLAPI(id);
        setEditmeal(result.data);
      } catch (error) {
        console.error("Error fetching meal:", error);
      }
    };
    fetchMeal();
  }, [id]);

  const handleUpdate = async () => {
    try {
      const updatedMeal = { ...editmeal, id }; // ensure id included
      await EditmealAPI(id, updatedMeal);
      alert("Meal updated successfully!");
      navigate('/mealplan');

    } catch (error) {
      console.error("Error updating meal:", error);
      alert("Failed to update meal");
    }
  };
  return (
  
    <>
    <div className="container mt-4">
      <h3 className="text-center mb-3">Edit Meal 🍴</h3>
      <div className="card p-4 shadow-sm">
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Meal Name"
          value={editmeal.name}
          onChange={(e) => setEditmeal({ ...editmeal, name: e.target.value })}
        />
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Calories"
          value={editmeal.calories}
          onChange={(e) => setEditmeal({ ...editmeal, calories: e.target.value })}
        />
        <select
          className="form-control mb-2"
          value={editmeal.type}
          onChange={(e) => setEditmeal({ ...editmeal, type: e.target.value })}
        >
          <option value="">Select Type</option>
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Snack</option>
        </select>
        <button className="btn btn-success w-100" onClick={handleUpdate}>
          Update Meal
        </button>
      </div>
    </div>
    </>
  )
}

export default EditM
