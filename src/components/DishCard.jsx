import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaDrumstickBite } from 'react-icons/fa';
import { BsHandbag } from 'react-icons/bs';

const DishCard = ({ dish, isSelected, onAdd, onRemove, onCardClick }) => {
  const { id, name, description, image, type } = dish;

  return (
    <div className="dish-card" onClick={() => onCardClick(dish)}>
      <div className="dish-info">
        <h4>
          {dish.type === 'VEG' ?
            <span className="veg-icon"></span> :
            <span className="non-veg-icon"></span>
          }
          {name}
        </h4>
        <p>{description.substring(0, 50)}... <span className="read-more">Read more</span></p>
        <Link to={`/dish/${id}`} className="ingredient-link" onClick={(e) => e.stopPropagation()}>
          <BsHandbag /> Ingredient
        </Link>
      </div>
      <div className="dish-image-container">
        <img src={image} alt={name} className="dish-image" />
        {isSelected ? (
          <button className="remove-btn" onClick={(e) => { e.stopPropagation(); onRemove(); }}>Remove</button>
        ) : (
          <button className="add-btn" onClick={(e) => { e.stopPropagation(); onAdd(); }}>Add +</button>
        )}
      </div>
    </div>
  );
};

export default DishCard;
