import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <h1 className="title">VTN Motors Admin</h1>
      <span className="date">ວັນທີ: {new Date().toLocaleDateString()}</span>
    </header>
  );
}

export default Header;
