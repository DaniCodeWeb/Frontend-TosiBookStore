// components/Footer/Footer.tsx
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-text">
          <strong>
            Copyright © 2025-{currentYear}&nbsp;
            <a href="#" className="footer-link">TosiBookStore</a>.
          </strong>
          {' '}Todos los derechos reservados
        </div>
        <div>Todo lo que buscas</div>
      </div>
    </footer>
  );
};