import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import AcceuilNavbar from './AcceuilNavbar';
import axios from 'axios';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    mot_de_passe: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
    setLoading(true);
    
    // Validation: email requis, mot de passe facultatif
    if (!formData.email) {
      setError("L'email est obligatoire");
      setLoading(false);
      return;
    }

    const credentials = {
      email: formData.email,
      mot_de_passe: formData.mot_de_passe
    };
    
    console.log('Tentative de connexion avec:', credentials);

    try {
      console.log('Envoi de la requête à http://localhost:3001/login');
      const response = await axios.post('http://localhost:3001/login', credentials);

      console.log('Réponse reçue:', response.status, response.statusText);
      console.log('Données reçues:', response.data);

      if (response.status !== 200) {
        throw new Error(response.data.error || 'Échec de la connexion');
      }

      // Connexion réussie: utiliser la fonction de connexion du contexte
      console.log('Connexion réussie:', response.data);
      login(response.data.user);

      // Rediriger vers le tableau de bord avec React Router
      navigate('/dashboard');
      
    } catch (err) {
      console.error('Erreur lors de la connexion:', err);
      setError(err.message || 'Erreur de connexion. Vérifiez vos identifiants.');
    } finally {
      setLoading(false);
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
        maxWidth: '450px',
        width: '100%',
        padding: '2.5rem',
        backgroundColor: 'white',
        borderRadius: 'var(--radius-lg)',
        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.12)',
        margin: '4rem auto',
        border: '1px solid var(--gray-100)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <i className="fas fa-sign-in-alt" style={{
            fontSize: '3rem',
            color: 'var(--primary-color)',
            marginBottom: '1rem'
          }}></i>
          <h1 style={{
            fontSize: '2.2rem',
            color: 'var(--primary-color)',
            marginBottom: '0.5rem',
            fontWeight: '700'
          }}>Connexion</h1>
          <p style={{
            color: 'var(--text-color-secondary)',
            fontSize: '1.1rem',
            margin: 0
          }}>Accédez à votre espace TaskFlow</p>
        </div>

        {error && (
          <div style={{
            padding: '1rem',
            backgroundColor: '#ffebee',
            color: '#c62828',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            fontSize: '0.95rem',
            border: '1px solid #ffcdd2'
          }}>
            <i className="fas fa-exclamation-circle" style={{ marginRight: '0.5rem' }}></i>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="email" style={{
              display: 'block',
              marginBottom: '0.75rem',
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-color-primary)'
            }}>
              <i className="fas fa-envelope" style={{ marginRight: '0.5rem', color: 'var(--primary-color)' }}></i>
              Adresse email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                border: '2px solid var(--gray-300)',
                fontSize: '1rem',
                boxSizing: 'border-box',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                backgroundColor: 'var(--gray-50)'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--primary-color)';
                e.target.style.boxShadow = '0 0 0 3px rgba(var(--primary-color-rgb), 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--gray-300)';
                e.target.style.boxShadow = 'none';
              }}
              placeholder="votre@email.com"
              // Le mot de passe est optionnel pour la connexion par email uniquement
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label htmlFor="mot_de_passe" style={{
              display: 'block',
              marginBottom: '0.75rem',
              fontSize: '1rem',
              fontWeight: '600',
              color: 'var(--text-color-primary)'
            }}>
              <i className="fas fa-lock" style={{ marginRight: '0.5rem', color: 'var(--primary-color)' }}></i>
              Mot de passe
            </label>
            <input
              type="password"
              id="mot_de_passe"
              name="mot_de_passe"
              value={formData.mot_de_passe}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                border: '2px solid var(--gray-300)',
                fontSize: '1rem',
                boxSizing: 'border-box',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                backgroundColor: 'var(--gray-50)'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--primary-color)';
                e.target.style.boxShadow = '0 0 0 3px rgba(var(--primary-color-rgb), 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--gray-300)';
                e.target.style.boxShadow = 'none';
              }}
              placeholder="Votre mot de passe (optionnel)"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '1.25rem',
              backgroundColor: loading ? 'var(--gray-400)' : 'var(--primary-color)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease',
              boxShadow: '0 4px 15px rgba(var(--primary-color-rgb), 0.3)'
            }}
            onMouseOver={(e) => {
              if (!loading) {
                e.target.style.backgroundColor = 'var(--primary-dark-color)';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(var(--primary-color-rgb), 0.4)';
              }
            }}
            onMouseOut={(e) => {
              if (!loading) {
                e.target.style.backgroundColor = 'var(--primary-color)';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(var(--primary-color-rgb), 0.3)';
              }
            }}
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin" style={{ marginRight: '0.5rem' }}></i>
                Connexion...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt" style={{ marginRight: '0.5rem' }}></i>
                Se connecter
              </>
            )}
          </button>
        </form>

        <div style={{
          marginTop: '2rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--gray-200)',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, color: 'var(--text-color-secondary)', fontSize: '1rem' }}>
            Pas encore de compte ?{' '}
            <Link 
              to="/register" 
              style={{
                color: 'var(--primary-color)',
                textDecoration: 'none',
                fontWeight: '600',
                transition: 'color 0.2s ease'
              }}
              onMouseOver={(e) => e.target.style.color = 'var(--primary-dark-color)'}
              onMouseOut={(e) => e.target.style.color = 'var(--primary-color)'}
            >
              Créer un compte
            </Link>
          </p>
        </div>

        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          backgroundColor: 'var(--gray-50)',
          borderRadius: 'var(--radius-md)',
          textAlign: 'center'
        }}>
          <p style={{
            margin: 0,
            color: 'var(--text-color-secondary)',
            fontSize: '0.9rem'
          }}>
            <i className="fas fa-info-circle" style={{ marginRight: '0.5rem', color: 'var(--primary-color)' }}></i>
            Démo : Utilisez test@example.com / testpassword123
          </p>
        </div>
      </div>
    </div>
  );
}