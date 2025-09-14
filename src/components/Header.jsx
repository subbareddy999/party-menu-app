import React from 'react';
import { IoChevronBack, IoSearch } from 'react-icons/io5';

const Header = ({ searchTerm, setSearchTerm }) => {
  return (
    <header className="app-header">
      <div className="search-container">
        <IoChevronBack className="back-icon" />
        <input
          type="text"
          placeholder="Search dish for your party....."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />
        <IoSearch className="search-icon" />
      </div>
    </header>
  );
};

export default Header;
