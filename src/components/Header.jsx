import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/users">User List</Link>
        <Link to="/add-user">Add New User</Link>
      </nav>
    </header>
  );
};

export default Header;
