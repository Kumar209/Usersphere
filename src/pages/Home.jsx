import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Welcome to the User Management App</h1>
      <p>This is a simple application to manage users using React.</p>
      <Link to="/users" style={{ fontSize: '1.2rem', color: '#3498db' }}>
        View Users
      </Link>
    </div>
  );
};

export default Home;
