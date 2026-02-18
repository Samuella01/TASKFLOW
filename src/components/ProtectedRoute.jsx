import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    // Affichez un indicateur de chargement pendant que l'état d'authentification est vérifié
    return <div>Chargement de la session...</div>;
  }

  if (!user) {
    // Si l'utilisateur n'est pas connecté, redirigez-le vers la page de connexion
    return <Navigate to="/login" replace />;
  }

  // Si l'utilisateur est connecté, affichez le contenu de la page protégée
  return children;
};

export default ProtectedRoute;
