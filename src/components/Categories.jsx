import { useEffect, useState } from "react";

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(res => res.json())
      .then(data => setCategories(data.categories));
  }, []);

  return (
    <div className="container">
      <h2>Meal Categories</h2>

      <div className="grid">
        {categories.map((cat) => (
          <div key={cat.idCategory} className="card">
            <img src={cat.strCategoryThumb} alt={cat.strCategory} />
            <h3>{cat.strCategory}</h3>
            <p>{cat.strCategoryDescription.substring(0, 100)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;