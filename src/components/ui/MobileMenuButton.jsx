import React from 'react';
import Icon from '../AppIcon';

const MobileMenuButton = ({ isOpen = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`mobile-menu-btn ${isOpen ? 'menu-open' : ''}`}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
    >
      <Icon 
        name={isOpen ? 'X' : 'Menu'} 
        size={24} 
        color="var(--color-accent)" 
      />
    </button>
  );
};

export default MobileMenuButton;