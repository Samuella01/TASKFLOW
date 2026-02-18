import React from 'react';
import { Link } from 'react-router-dom';

export default function AcceuilNavbar() {
  return (
    <nav style={{
      width: '100%',
      padding: 'var(--spacing-lg) var(--spacing-3xl)',
      minHeight: '100px',
      backgroundColor: 'var(--white)',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxSizing: 'border-box'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-md)'
      }}>
        <i className="fas fa-calendar-days" style={{ fontSize: '2rem', color: 'var(--primary-color)' }}></i>
        <Link to="/" style={{ textDecoration: 'none', color: 'var(--primary-color)', fontSize: '1.6rem', fontWeight: 'bold' }}>TaskFlow</Link>
      </div>
      <div style={{
        display: 'flex',
        gap: 'var(--spacing-2xl)',
        alignItems: 'center'
      }}>
        <Link to="/accueil" style={{
          textDecoration: 'none',
          color: 'var(--text-color-secondary)',
          fontSize: '1.05rem',
          fontWeight: '500',
          transition: 'color 0.2s ease, transform 0.2s ease'
        }} onMouseOver={(e) => { e.currentTarget.style.color = 'var(--primary-color)'; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-color-secondary)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
          Accueil
        </Link>
        {/* Le lien "Fonctionnalités" est supprimé ici */}
        <Link to="/login" style={{
          textDecoration: 'none',
          color: 'var(--text-color-secondary)',
          fontSize: '1.05rem',
          fontWeight: '500',
          transition: 'color 0.2s ease, transform 0.2s ease'
        }} onMouseOver={(e) => { e.currentTarget.style.color = 'var(--primary-color)'; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-color-secondary)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
          Se connecter
        </Link>
        <Link to="/register" style={{
          padding: '12px 28px',
          backgroundColor: 'var(--primary-color)',
          color: 'var(--white)',
          textDecoration: 'none',
          borderRadius: 'var(--radius-md)',
          fontSize: '1.05rem',
          fontWeight: 'bold',
          transition: 'background-color 0.3s ease, transform 0.2s ease',
          boxShadow: '0 6px 20px rgba(var(--primary-color-rgb), 0.25)'
        }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-dark-color)'; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-color)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
          S'inscrire
        </Link>
      </div>
    </nav>
  );
}
