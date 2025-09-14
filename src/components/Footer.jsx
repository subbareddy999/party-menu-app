import React from 'react';

const Footer = ({ totalSelected }) => {
  return (
    <footer className="app-footer">
      <div className="total-dishes">
        Total Dish Selected {totalSelected}
      </div>
      <button className="continue-btn">Continue</button>
    </footer>
  );
};

export default Footer;
