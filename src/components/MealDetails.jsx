import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => setMeal(data.meals[0]));
  }, [id]);

  const handleLike = () => {
    let liked = JSON.parse(localStorage.getItem("likedMeals")) || [];
    if (!liked.includes(id)) {
      liked.push(id);
      localStorage.setItem("likedMeals", JSON.stringify(liked));
      alert("Meal Liked!");
    }
  };

  if (!meal) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <img src={meal.strMealThumb} alt={meal.strMeal} width="300" />
      <h2>{meal.strMeal}</h2>
      <p>Category: {meal.strCategory}</p>
      <p>Area: {meal.strArea}</p>
      <p>{meal.strInstructions.substring(0, 200)}...</p>

      <h4>Ingredients:</h4>
      <ul>
        {[1,2,3,4,5].map(num => (
          meal[`strIngredient${num}`] && (
            <li key={num}>{meal[`strIngredient${num}`]}</li>
          )
        ))}
      </ul>

      <button onClick={handleLike}>Like</button>
    </div>
  );
}

export default MealDetails;