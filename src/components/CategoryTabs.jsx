import React from 'react';

const CategoryTabs = ({ categories, activeCategory, setActiveCategory, availableCounts }) => {
  return (
    <div className="category-tabs">
      {categories.map(category => (
        <button
          key={category}
          className={`tab ${activeCategory === category ? 'active' : ''}`}
          onClick={() => setActiveCategory(category)}
        >
          {`${category} ${availableCounts[category] || 0}`}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
