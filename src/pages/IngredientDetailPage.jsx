import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { dishes } from '../data/dishes';
import { IoChevronBack } from 'react-icons/io5';

const IngredientDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dish = dishes.find(d => d.id === parseInt(id));

  if (!dish) return <div>Dish not found!</div>;

  return (
    <div className="ingredient-page">
      <header className="ingredient-header">
        <button onClick={() => navigate(-1)} className="back-button">
          <IoChevronBack />
        </button>
        <h2>Ingredient list</h2>
      </header>

      <div className="dish-summary-container">
        <div className="dish-summary-info">
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
        </div>
        <div className="dish-summary-image-wrapper">
          <img src={dish.image} alt={dish.name} />
        </div>
      </div>

      <div className="ingredients-list-section">
        <h4>Ingredients</h4>
        <p>For {dish.ingredients.length} people</p>
        <ul className="ingredients-list">
          {dish.ingredients.map((ing, index) => (
            <li key={index}>
              <span>{ing.name}</span>
              <span>{ing.quantity}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default IngredientDetailPage;
