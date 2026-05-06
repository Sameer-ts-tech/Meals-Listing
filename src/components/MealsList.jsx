import { useEffect, useState } from "react";
import { getMeals } from "../services/api";
import MealCard from "./MealCard";
import "./MealsList.css";

const MealsList = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const data = await getMeals();
        setMeals(data);
      } catch (error) {
        console.log("Error fetching meals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, []);

  if (loading) return <h2 className="loading">Loading meals...</h2>;

  return (
    <div className="container">
      <h1 className="title">Meals Explorer</h1>

      <div className="grid">
        {meals.map((meal) => (
          <MealCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
};

export default MealsList;