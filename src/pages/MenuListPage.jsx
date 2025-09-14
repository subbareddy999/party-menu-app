import React, { useMemo, useState } from 'react';
import CategoryTabs from '../components/CategoryTabs';
import DishCard from '../components/DishCard';
import DishDetailModal from '../components/DishDetailModal';
import Footer from '../components/Footer';
import Header from '../components/Header';
import ToggleSwitch from '../components/ToggleSwitch';
import { dishes } from '../data/dishes';

const mealCategories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

const MenuListPage = () => {
  const [activeCategory, setActiveCategory] = useState("MAIN COURSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [showVeg, setShowVeg] = useState(true);
  const [showNonVeg, setShowNonVeg] = useState(true);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [modalDish, setModalDish] = useState(null);

  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      if (dish.mealType !== activeCategory) return false;
      const showAllTypes = showVeg === showNonVeg;
      if (!showAllTypes) {
        const isVeg = dish.type === "VEG";
        if (showVeg && !isVeg) return false;
        if (showNonVeg && isVeg) return false;
      }
      if (searchTerm && !dish.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [activeCategory, searchTerm, showVeg, showNonVeg]);

  const handleAddDish = (dishId) => { if (!selectedDishes.includes(dishId)) { setSelectedDishes([...selectedDishes, dishId]); } };
  const handleRemoveDish = (dishId) => { setSelectedDishes(selectedDishes.filter(id => id !== dishId)); };

  const selectedCounts = useMemo(() => {
    return mealCategories.reduce((acc, category) => {
      acc[category] = selectedDishes.filter(id => {
        const dish = dishes.find(d => d.id === id);
        return dish && dish.mealType === category;
      }).length;
      return acc;
    }, {});
  }, [selectedDishes]);

  const availableCounts = useMemo(() => {
    return mealCategories.reduce((acc, category) => {
      acc[category] = dishes.filter(dish => dish.mealType === category).length;
      return acc;
    }, []);
  }, []);

  return (
    <div className="menu-list-page">
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <main>
        {/* NEW WRAPPER for sticky content */}
        <div className="sticky-content">
          <CategoryTabs
            categories={mealCategories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            selectedCounts={selectedCounts}
            availableCounts={availableCounts}
          />
          <div className="sub-header-filters">
            <h4>{activeCategory} Selected ({selectedCounts[activeCategory] || 0})</h4>
            <div className="filters">
              <ToggleSwitch type="veg" checked={showVeg} onChange={() => setShowVeg(!showVeg)} />
              <ToggleSwitch type="non-veg" checked={showNonVeg} onChange={() => setShowNonVeg(!showNonVeg)} />
            </div>
          </div>
        </div>
        {/* END of WRAPPER */}

        <div className="dish-list">
          {filteredDishes.length > 0 ? (
            filteredDishes.map(dish => (
              <DishCard
                key={dish.id} dish={dish} isSelected={selectedDishes.includes(dish.id)}
                onAdd={() => handleAddDish(dish.id)} onRemove={() => handleRemoveDish(dish.id)}
                onCardClick={(d) => setModalDish(d)}
              />
            ))
          ) : ( <p className="no-results">No dishes match your criteria.</p> )}
        </div>
      </main>

      <Footer totalSelected={selectedDishes.length} />

      <DishDetailModal
        dish={modalDish} onClose={() => setModalDish(null)}
        isSelected={modalDish && selectedDishes.includes(modalDish.id)}
        onRemove={() => handleRemoveDish(modalDish.id)}
      />
    </div>
  );
};

export default MenuListPage;
