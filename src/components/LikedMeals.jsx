import { useEffect, useState } from "react";

function LikedMeals() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    const liked = JSON.parse(localStorage.getItem("likedMeals")) || [];

    Promise.all(
      liked.map(id =>
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
          .then(res => res.json())
          .then(data => data.meals[0])
      )
    ).then(data => setMeals(data));
  }, []);

  if (meals.length === 0) return <h2>No liked meals yet.</h2>;

  return (
    <div className="container">
      <h2>Liked Meals</h2>
      <div className="grid">
        {meals.map(meal => (
          <div key={meal.idMeal} className="card">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
            <p>{meal.strCategory}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LikedMeals;