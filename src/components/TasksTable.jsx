import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/apiService';

const PRIORITES = ['faible', 'moyenne', 'haute'];

export default function TasksTable() {
  const { user } = useAuth();
  const [taches, setTaches] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtreTexte, setFiltreTexte] = useState('');
  const [filtrePriorite, setFiltrePriorite] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user && user.id) {
      const fetchData = async () => {
        try {
          setLoading(true);
          const [fetchedTasks, fetchedCategories] = await Promise.all([
            apiService.getTasks(user.id),
            apiService.getCategories(),
          ]);
          setTaches(fetchedTasks);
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

  const lignes = useMemo(() => {
     return taches
       .filter((t) =>
         filtreTexte
           ? `${t.titre} ${t.description || ''}`
               .toLowerCase()
               .includes(filtreTexte.toLowerCase())
           : true,
       )
       .filter((t) => (filtrePriorite ? t.priorite === filtrePriorite : true))
       .map((t) => ({
         ...t,
         categorieNom: categories.find((c) => c.id === t.categorie_id)?.nom || '—',
       }));
   }, [taches, categories, filtreTexte, filtrePriorite]);

  return (
    <div className="tasks-container">
      <>
          <div className="tasks-filters">
            <input
              placeholder="🔍 Rechercher titre/description"
              value={filtreTexte}
              onChange={(e) => setFiltreTexte(e.target.value)}
              className="search-input"
            />
            <select
              value={filtrePriorite}
              onChange={(e) => setFiltrePriorite(e.target.value)}
              className="priority-select"
            >
              <option value="">🎯 Toutes priorités</option>
              {PRIORITES.map((p) => (
                <option key={p} value={p}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>

          </div>

          <div className="tasks-table-container">
            <table className="tasks-table">
              <thead>
                <tr>
                  <Th>📝 Titre</Th>
                  <Th>🏷️ Catégorie</Th>
                  <Th>⚡ Priorité</Th>
                  <Th>⏰ Échéance</Th>
                  <Th>⏱️ Temps estimé (min)</Th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((t) => (
                  <tr key={t.id}>
                    <Td>
                      <div style={{ fontWeight: 500 }}>{t.titre}</div>
                      {t.description && (
                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginTop: '4px' }}>
                          {t.description}
                        </div>
                      )}
                    </Td>
                    <Td>{t.categorieNom}</Td>
                    <Td>
                      <PriorityBadge priority={t.priorite} />
                    </Td>
                    <Td>
                      {t.date_echeance ? (
                        <div>
                          <div style={{ fontWeight: 500 }}>
                            {new Date(t.date_echeance).toLocaleDateString()}
                          </div>
                          <div style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>
                            {new Date(t.date_echeance).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      ) : (
                        '—'
                      )}
                    </Td>
                    <Td>{t.temps_estime ?? '—'}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
    </div>
  );
}

function Th({ children }) {
  return <th>{children}</th>;
}

function Td({ children, style }) {
  return <td style={style}>{children}</td>;
}

function PriorityBadge({ priority }) {
  return (
    <span className={`priority-badge ${priority}`}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  );
}


