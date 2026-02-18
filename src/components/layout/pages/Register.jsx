import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import AcceuilNavbar from './AcceuilNavbar';
import axios from 'axios';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    mot_de_passe: '',
    confirmer_mot_de_passe: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    console.log('Soumission du formulaire d\'inscription');
    
    // Validation
    if (!formData.nom || !formData.email || !formData.mot_de_passe || !formData.confirmer_mot_de_passe) {
      setError('Tous les champs sont obligatoires');
      return;
    }
    
    if (formData.mot_de_passe.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    
    if (formData.mot_de_passe !== formData.confirmer_mot_de_passe) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    const userData = {
      nom: formData.nom,
      email: formData.email,
      mot_de_passe: formData.mot_de_passe
    };
    
    console.log('Données à envoyer:', userData);

    try {
      console.log('Envoi de la requête à http://localhost:3001/register');
      console.log('URL complète:', window.location.origin);
      console.log('Données envoyées:', JSON.stringify(userData));

      const response = await axios.post('http://localhost:3001/register', userData, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true,
      });

      console.log('Réponse reçue:', response.status, response.statusText);
      console.log('Données reçues:', response.data);

      if (response.status !== 201) {
        throw new Error(response.data.error || 'Une erreur est survenue lors de l\'inscription');
      }

      setSuccess(true);

      // Utiliser la fonction de connexion du contexte pour mettre à jour l'état global
      login(response.data.user);

      // Rediriger vers le tableau de bord avec React Router
      navigate('/dashboard');
    } catch (err) {
      console.error('Erreur lors de l\'inscription:', err);
      setError(err.message || 'Erreur de connexion au serveur');
    }
  };

  return (
    <div style={{
      fontFamily: "'Inter', sans-serif",
      backgroundColor: 'var(--bg-color-light)',
      color: 'var(--text-color-primary)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '0',
      boxSizing: 'border-box',
      overflowX: 'hidden'
    }}>
      <AcceuilNavbar />

      <div style={{
        maxWidth: '500px',
        width: '100%',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: 'var(--radius-lg)',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
        margin: '3rem auto'
      }}>
        <h1 style={{
          fontSize: '2rem',
          color: 'var(--primary-color)',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>Créer un compte</h1>

        {error && (
          <div style={{
            padding: '0.75rem',
            backgroundColor: '#ffebee',
            color: '#c62828',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1rem',
            fontSize: '0.9rem'
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            padding: '0.75rem',
            backgroundColor: '#e8f5e9',
            color: '#2e7d32',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1rem',
            fontSize: '0.9rem'
          }}>
            Inscription réussie ! Redirection vers votre tableau de bord...
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label htmlFor="nom" style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontSize: '0.95rem',
              fontWeight: '500'
            }}>Nom complet</label>
            <input
              type="text"
              id="nom"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--gray-300)',
                fontSize: '1rem',
                boxSizing: 'border-box'
              }}
              placeholder="Entrez votre nom complet"
            />
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label htmlFor="email" style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontSize: '0.95rem',
              fontWeight: '500'
            }}>Adresse email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--gray-300)',
                fontSize: '1rem',
                boxSizing: 'border-box'
              }}
              placeholder="Entrez votre adresse email"
            />
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label htmlFor="mot_de_passe" style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontSize: '0.95rem',
              fontWeight: '500'
            }}>Mot de passe</label>
            <input
              type="password"
              id="mot_de_passe"
              name="mot_de_passe"
              value={formData.mot_de_passe}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--gray-300)',
                fontSize: '1rem',
                boxSizing: 'border-box'
              }}
              placeholder="Créez un mot de passe sécurisé"
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="confirmer_mot_de_passe" style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontSize: '0.95rem',
              fontWeight: '500'
            }}>Confirmer le mot de passe</label>
            <input
              type="password"
              id="confirmer_mot_de_passe"
              name="confirmer_mot_de_passe"
              value={formData.confirmer_mot_de_passe}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--gray-300)',
                fontSize: '1rem',
                boxSizing: 'border-box'
              }}
              placeholder="Confirmez votre mot de passe"
            />
          </div>

          <button type="submit" style={{
            width: '100%',
            padding: '0.85rem',
            backgroundColor: 'var(--primary-color)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease'
          }}>S'inscrire</button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.95rem' }}>
          Vous avez déjà un compte ? <Link to="/dashboard" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 'bold' }}>Se connecter</Link>
        </div>
      </div>
    </div>
  );
}