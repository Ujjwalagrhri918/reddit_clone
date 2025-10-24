import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="#ff4500">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 0-.306.137-.306.306v7.068c0 .169.137.306.306.306s.306-.137.306-.306V8.466c0-.169-.137-.306-.306-.306z"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-reddit">reddit</span>
            <span className="logo-clone">clone</span>
          </div>
        </div>
        
        <div className="search-section">
          <div className="search-bar">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="#818384">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
            <input 
              type="text" 
              placeholder="Search Reddit" 
              className="search-input"
            />
          </div>
        </div>
        
        <div className="user-section">
          <button className="user-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#d7dadc">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
