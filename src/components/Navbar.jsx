import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [likedCount, setLikedCount] = useState(0);

  useEffect(() => {
    const liked = JSON.parse(localStorage.getItem("likedMeals")) || [];
    setLikedCount(liked.length);
  }, []);

  return (
    <nav className="navbar">
      <NavLink to="/">Search</NavLink>
      <NavLink to="/categories">Categories</NavLink>
      <NavLink to="/liked">Liked Meals ({likedCount})</NavLink>
    </nav>
  );
}

export default Navbar;