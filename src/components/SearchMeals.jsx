import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function SearchMeals() {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");

  // Default load meals starting with 'a'
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
      .then(res => res.json())
      .then(data => setMeals(data.meals || []));
  }, []);

  const handleSearch = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      .then(res => res.json())
      .then(data => setMeals(data.meals || []));
  };

  const handleLike = (id) => {
    let liked = JSON.parse(localStorage.getItem("likedMeals")) || [];
    if (!liked.includes(id)) {
      liked.push(id);
      localStorage.setItem("likedMeals", JSON.stringify(liked));
      alert("Meal Liked!");
    }
  };

  return (
    <div className="container">
      <h2>Search Meals</h2>

      <input
        type="text"
        placeholder="Search meal..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <div className="grid">
        {meals.map((meal) => (
          <div key={meal.idMeal} className="card">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
            <p>{meal.strCategory}</p>
            <button onClick={() => handleLike(meal.idMeal)}>Like</button>
            <Link to={`/meal/${meal.idMeal}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchMeals;