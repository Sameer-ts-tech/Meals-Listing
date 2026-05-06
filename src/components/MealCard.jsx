import "./MealCard.css";

const MealCard = ({ meal }) => {
  return (
    <div className="meal-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      
      <div className="meal-content">
        <h3>{meal.strMeal}</h3>
        <p><b>Category:</b> {meal.strCategory}</p>
        <p><b>Area:</b> {meal.strArea}</p>

        <a href={meal.strYoutube} target="_blank" rel="noreferrer" id="watch">
          Watch Recipe
        </a>
      </div>
    </div>
  );
};

export default MealCard;