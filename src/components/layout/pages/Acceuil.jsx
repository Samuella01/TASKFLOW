import React from 'react';
import { Link } from 'react-router-dom';
import AcceuilNavbar from './AcceuilNavbar';

export default function Acceuil() {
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

      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: 'var(--spacing-4xl) var(--spacing-xl)',
        maxWidth: '1000px',
        margin: 'var(--spacing-3xl) auto var(--spacing-4xl) auto',
        flexShrink: 0,
        position: 'relative',
        zIndex: 1
      }}>
        <h1 style={{
          fontSize: '4.5rem',
          color: 'var(--primary-color)',
          marginBottom: 'var(--spacing-md)',
          fontWeight: '800',
          lineHeight: '1.2',
          textShadow: '2px 2px 8px rgba(0, 0, 0, 0.1)'
        }}>
          Gérez vos projets, optimisez votre temps avec <span style={{ color: 'var(--accent-color)' }}>TaskFlow</span>
        </h1>
        <p style={{
          fontSize: '1.6rem',
          color: 'var(--text-color-secondary)',
          maxWidth: '700px',
          margin: '0 auto var(--spacing-xl) auto',
          lineHeight: '1.5'
        }}>
          Transformez la façon dont votre équipe collabore. Planifiez, suivez et livrez des projets réussis, tout en gardant une vue d'ensemble claire.
        </p>
        <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center' }}>
          <Link to="/dashboard" style={{
            padding: '15px 35px',
            backgroundColor: 'var(--primary-color)',
            color: 'var(--white)',
            textDecoration: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            transition: 'background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease',
            boxShadow: '0 5px 15px rgba(var(--primary-color-rgb), 0.3)'
          }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-dark-color)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(var(--primary-color-rgb), 0.4)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-color)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 5px 15px rgba(var(--primary-color-rgb), 0.3)'; }}>
            Commencer Gratuitement
          </Link>
          <Link to="/dashboard" style={{
            padding: '15px 35px',
            backgroundColor: 'var(--gray-200)',
            color: 'var(--text-color-primary)',
            textDecoration: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            transition: 'background-color 0.3s ease, transform 0.2s ease',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
          }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--gray-300)'; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--gray-200)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
            Découvrir les fonctionnalités
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'var(--spacing-3xl)',
        maxWidth: '1200px',
        width: '100%',
        padding: 'var(--spacing-3xl) var(--spacing-xl)',
        marginBottom: 'var(--spacing-4xl)',
        textAlign: 'left',
        flexShrink: 0
      }}>
        <FeatureItem
          icon="fas fa-tasks"
          title="Gestion de tâches intuitive"
          description="Créez, assignez et suivez vos tâches avec une facilité déconcertante."
        />
        <FeatureItem
          icon="fas fa-calendar-alt"
          title="Planification visuelle claire"
          description="Visualisez vos échéances et événements grâce à un calendrier interactif."
        />
        <FeatureItem
          icon="fas fa-chart-line"
          title="Suivi de performance en temps réel"
          description="Obtenez des statistiques détaillées sur l'avancement de vos projets."
        />
        <FeatureItem
          icon="fas fa-users"
          title="Collaboration simplifiée"
          description="Travaillez en équipe efficacement grâce aux fonctionnalités de partage et de commentaires."
        />
        <FeatureItem
          icon="fas fa-mobile-alt"
          title="Accès partout, tout le temps"
          description="Disponible sur tous vos appareils pour une productivité sans limites."
        />
        <FeatureItem
          icon="fas fa-lock"
          title="Sécurité et confidentialité"
          description="Vos données sont protégées avec les meilleures pratiques de sécurité du marché."
        />
      </section>

      {/* Call to Action Section 2 */}
      <section style={{
        backgroundColor: 'var(--primary-50)',
        padding: 'var(--spacing-4xl) var(--spacing-xl)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
        maxWidth: '1100px',
        width: '100%',
        textAlign: 'center',
        marginBottom: 'var(--spacing-5xl)',
        flexShrink: 0
      }}>
        <h2 style={{
          fontSize: '3.2rem',
          color: 'var(--primary-color)',
          fontWeight: '700',
          marginBottom: 'var(--spacing-lg)'
        }}>
          Rejoignez la communauté TaskFlow
        </h2>
        <p style={{
          fontSize: '1.5rem',
          color: 'var(--text-color-secondary)',
          marginBottom: '3rem',
          maxWidth: '800px',
          margin: '0 auto 3rem auto',
          lineHeight: '1.6'
        }}>
          Commencez dès aujourd'hui à organiser vos tâches comme jamais auparavant. C'est simple, rapide et efficace.
        </p>
        <Link to="/dashboard" style={{
          padding: '18px 40px',
          backgroundColor: 'var(--accent-color)',
          color: 'var(--white)',
          textDecoration: 'none',
          borderRadius: 'var(--radius-md)',
          fontSize: '1.4rem',
          fontWeight: 'bold',
          transition: 'background-color 0.3s ease, transform 0.2s ease',
          boxShadow: '0 8px 25px rgba(var(--accent-color-rgb), 0.35)'
        }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#138496'; e.currentTarget.style.transform = 'translateY(-3px)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
          Commencer à Gérer
        </Link>
      </section>

      {/* Espace supplémentaire avant le footer */}
      <div style={{ height: '5rem', width: '100%' }}></div>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#212121',
        color: 'var(--white)',
        padding: 'var(--spacing-4xl) var(--spacing-xl)', // Padding ajusté
        width: '100%',
        boxSizing: 'border-box',
        flexShrink: 0,
        marginTop: 'var(--spacing-5xl)', // Marge supérieure ajustée pour éviter le chevauchement
        borderTop: '6px solid var(--accent-color)', // Bordure plus fine
        boxShadow: '0 -8px 25px rgba(0, 0, 0, 0.3)' // Ombre ajustée
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 'var(--spacing-4xl)', // Espacement ajusté
          textAlign: 'left'
        }}>
          <div>
            <h4 style={{ fontSize: '1.8rem', marginBottom: 'var(--spacing-lg)', color: 'var(--white)', fontWeight: '700' }}>TaskFlow</h4>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--gray-300)' }}>
              Simplifiez la gestion de vos projets et maximisez votre productivité avec TaskFlow. Organisez, suivez et collaborez en toute simplicité.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.8rem', marginBottom: 'var(--spacing-lg)', color: 'var(--white)', fontWeight: '700' }}>Liens Rapides</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: 'var(--spacing-sm)' }}><Link to="/accueil" style={{ textDecoration: 'none', color: 'var(--gray-300)', fontSize: '1.1rem', transition: 'color 0.2s ease, transform 0.2s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateX(8px)'; }} onMouseOut={(e) => { e.currentTarget.style.color = 'var(--gray-300)'; e.currentTarget.style.transform = 'translateX(0)'; }}>Accueil</Link></li>
              {/* Le lien "Fonctionnalités" est aussi supprimé du footer ici, car il n'est plus dans la navbar */}
              <li style={{ marginBottom: 'var(--spacing-sm)' }}><Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--gray-300)', fontSize: '1.1rem', transition: 'color 0.2s ease, transform 0.2s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateX(8px)'; }} onMouseOut={(e) => { e.currentTarget.style.color = 'var(--gray-300)'; e.currentTarget.style.transform = 'translateX(0)'; }}>Tableau de bord</Link></li>
              <li style={{ marginBottom: 'var(--spacing-sm)' }}><Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--gray-300)', fontSize: '1.1rem', transition: 'color 0.2s ease, transform 0.2s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateX(8px)'; }} onMouseOut={(e) => { e.currentTarget.style.color = 'var(--gray-300)'; e.currentTarget.style.transform = 'translateX(0)'; }}>S'inscrire</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: '1.8rem', marginBottom: 'var(--spacing-lg)', color: 'var(--white)', fontWeight: '700' }}>Contact</h4>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--gray-300)' }}>
              Email: <a href="mailto:contact@taskflow.com" style={{ color: 'var(--gray-300)', textDecoration: 'none' , transition: 'color 0.2s ease'}} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--gray-300)'}>contact@taskflow.com</a><br/>
              Téléphone: <a href="tel:+1234567890" style={{ color: 'var(--gray-300)', textDecoration: 'none' , transition: 'color 0.2s ease'}} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--gray-300)'}>+123 456 7890</a>
            </p>
            <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-xl)' }}>
              <a href="#" style={{ color: 'var(--gray-300)', fontSize: '2rem', transition: 'color 0.2s ease, transform 0.2s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateY(-5px)'; }} onMouseOut={(e) => { e.currentTarget.style.color = 'var(--gray-300)'; e.currentTarget.style.transform = 'translateY(0)'; }}><i className="fab fa-facebook-f"></i></a>
              <a href="#" style={{ color: 'var(--gray-300)', fontSize: '2rem', transition: 'color 0.2s ease, transform 0.2s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateY(-5px)'; }} onMouseOut={(e) => { e.currentTarget.style.color = 'var(--gray-300)'; e.currentTarget.style.transform = 'translateY(0)'; }}><i className="fab fa-twitter"></i></a>
              <a href="#" style={{ color: 'var(--gray-300)', fontSize: '2rem', transition: 'color 0.2s ease, transform 0.2s ease' }} onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateY(-5px)'; }} onMouseOut={(e) => { e.currentTarget.style.color = 'var(--gray-300)'; e.currentTarget.style.transform = 'translateY(0)'; }}><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
        <div style={{
          borderTop: '1px solid var(--gray-700)',
          paddingTop: 'var(--spacing-2xl)',
          marginTop: 'var(--spacing-4xl)',
          textAlign: 'center',
          fontSize: '1rem',
          color: 'var(--gray-400)'
        }}>
          <p>&copy; {new Date().getFullYear()} TaskFlow. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureItem({ icon, title, description }) {
  return (
    <div style={{
      backgroundColor: 'var(--white)',
      padding: 'var(--spacing-2xl)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 'var(--spacing-md)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'default'
    }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.15)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.08)'; }}>
      <i className={`${icon}`} style={{
        fontSize: '3rem',
        color: 'var(--accent-color)',
        marginBottom: 'var(--spacing-sm)'
      }}></i>
      <h3 style={{
        fontSize: '1.6rem',
        color: 'var(--text-color-primary)',
        marginBottom: 'var(--spacing-xs)',
        fontWeight: '700'
      }}>{title}</h3>
      <p style={{
        color: 'var(--text-color-secondary)',
        lineHeight: '1.6',
        fontSize: '1rem'
      }}>{description}</p>
    </div>
  );
}
