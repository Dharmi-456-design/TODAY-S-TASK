import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchMeals from "./components/SearchMeals";
import MealDetails from "./components/MealDetails";
import Categories from "./components/Categories";
import LikedMeals from "./components/LikedMeals";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<SearchMeals />} />
        <Route path="/meal/:id" element={<MealDetails />} />
        <Route path="/liked" element={<LikedMeals />} />
        <Route path="/categories" element={<Categories />} />
      </Routes>
    </>
  );
}

export default App;