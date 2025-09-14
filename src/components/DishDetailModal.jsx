import React from 'react';
import { Link } from 'react-router-dom';
import { FaLeaf, FaDrumstickBite, FaTimes } from 'react-icons/fa';
import { BsHandbag } from 'react-icons/bs';

const DishDetailModal = ({ dish, onClose, onRemove, isSelected }) => {
  if (!dish) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}><FaTimes /></button>
        <img src={dish.image} alt={dish.name} className="modal-image" />
        <div className="modal-info">
          <h4>
            {dish.name} {dish.type === 'VEG' ? <FaLeaf color="green" /> : <FaDrumstickBite color="red" />}
          </h4>
          <p>{dish.description}</p>
          <Link to={`/dish/${dish.id}`} className="ingredient-link" onClick={(e) => onClose()}> 
            <BsHandbag /> Ingredient
          </Link>
          {isSelected && (
             <button className="modal-remove-btn" onClick={() => { onRemove(); onClose(); }}>
                Remove
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DishDetailModal;
