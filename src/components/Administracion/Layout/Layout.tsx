// components/Layout/Layout.tsx
import React from 'react';
import { Header } from '../Header/Header';
import { Sidebar } from '../Sidebar/Sidebar';
import { Footer } from '../Footer/Footer';
import { Toast } from '../Toast/Toast';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  return (
    <div className="app-wrapper">
      <Header title={title} />
      <Sidebar />
      <main className="app-main">
        {children}
      </main>
      <Footer />
      <Toast />
    </div>
  );
};
