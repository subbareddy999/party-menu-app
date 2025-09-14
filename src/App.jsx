import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MenuListPage from './pages/MenuListPage';
import IngredientDetailPage from './pages/IngredientDetailPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<MenuListPage />} />
          <Route path="/dish/:id" element={<IngredientDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
