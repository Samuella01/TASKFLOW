import { useMemo, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/apiService';

export default function RecentTasks() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && user.id) {
      const fetchData = async () => {
        try {
          setLoading(true);
          const [fetchedTasks, fetchedCategories] = await Promise.all([
            apiService.getTasks(user.id),
            apiService.getCategories(),
          ]);
          setTasks(fetchedTasks);
          setCategories(fetchedCategories);
        } catch (err) {
          setError('Impossible de charger les données.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [user, location.state]); // Re-fetch si l'utilisateur change ou si on est redirigé après une création

  const recent = useMemo(() => {
    return [...tasks]
      .sort((a, b) => new Date(b.date_echeance || 0) - new Date(a.date_echeance || 0))
      .slice(0, 5)
      .map((t) => ({
        ...t,
        categorieNom: categories.find((c) => c.id === t.categorie_id)?.nom || '—',
      }))
  }, [tasks, categories])

  // Les actions sont désactivées pour l'instant car les données sont statiques
  const markDone = (id) => console.log(`Marquer comme terminée (ID: ${id}) - non implémenté`);
  const deleteTask = (id) => console.log(`Supprimer (ID: ${id}) - non implémenté`);

  const getCategoryColor = (name) => {
    const n = (name || '').toLowerCase()
    if (n.includes('travail')) return '#7C3AED' // violet
    if (n.includes('person')) return '#F59E0B' // orange
    if (n.includes('apprent') || n.includes('étud') || n.includes('etud')) return '#14B8A6' // teal
    if (n.includes('sant')) return '#10B981' // green
    if (n.includes('loisir')) return '#3B82F6' // blue
    return '#CBD5E1' // slate-300 fallback
  }

  const formatEstimate = (minutes) => {
    if (minutes == null || isNaN(minutes)) return null
    const m = Number(minutes)
    if (m >= 60) {
      const h = Math.round(m / 60)
      return `${h}h estimées`
    }
    return `${m} min estimées`
  }

  const formatDate = (value) => {
    try {
      const d = new Date(value)
      return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })
    } catch (e) {
      return ''
    }
  }

  return (
    <section className="tasks-section">
      <div className="tasks-section-header">
        <h2>Mes tâches récentes</h2>
        <button className="btn-primary" onClick={() => navigate('/create-task')}>
          <i className="fas fa-plus"></i> Ajouter une tâche
        </button>
      </div>

      {error && (
        <div className="error-message" style={{ marginBottom: '12px' }}>{error}</div>
      )}

      {loading ? (
        <div className="loading-indicator">Chargement des tâches…</div>
      ) : recent.length === 0 ? (
        <div className="empty-state" style={{
          background: '#fff',
          border: '1px solid var(--gray-200)',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center',
          color: 'var(--gray-600)'
        }}>
          <div style={{ fontSize: '1rem', marginBottom: '8px' }}>Aucune tâche récente</div>
          <div style={{ fontSize: '0.9rem' }}>Créez votre première tâche pour la voir ici.</div>
        </div>
      ) : (
        <div className="tasks-list">
          {recent.map((t) => (
            <article key={t.id} className={`task-card priority-${t.priorite}`} style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '6px',
                background: getCategoryColor(t.categorieNom),
                borderTopLeftRadius: '12px',
                borderBottomLeftRadius: '12px'
              }}/>
              <div className="task-card-body" style={{ paddingLeft: '16px' }}>
                <h3 className="task-title">{t.titre}</h3>
                {t.description && (
                  <p className="task-desc" style={{ color: 'var(--gray-600)' }}>{t.description}</p>
                )}
                <div className="task-meta">
                  <span className="chip chip-soft" style={{
                    background: `${getCategoryColor(t.categorieNom)}20`,
                    color: getCategoryColor(t.categorieNom),
                    border: `1px solid ${getCategoryColor(t.categorieNom)}33`
                  }}>
                    {t.categorieNom}
                  </span>
                  {t.date_echeance && (
                    <span className="meta-item">
                      <i className="far fa-calendar"></i>
                      {formatDate(t.date_echeance)}
                    </span>
                  )}
                  {typeof t.temps_estime !== 'undefined' && t.temps_estime !== null && (
                    <span className="meta-item">
                      <i className="far fa-clock"></i>
                      {formatEstimate(t.temps_estime)}
                    </span>
                  )}
                </div>
              </div>
              <div className="task-actions">
                <button className="icon-btn" title="Terminer" onClick={() => markDone(t.id)}>
                  <i className="fas fa-check"></i>
                </button>
                <button className="icon-btn" title="Modifier" onClick={() => navigate('/tasks')}>
                  <i className="fas fa-pen"></i>
                </button>
                <button className="icon-btn" title="Supprimer" onClick={() => deleteTask(t.id)}>
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function s(minutes) {
  const hours = Math.round((minutes || 0) / 60)
  return hours > 1 ? 's' : ''
}


