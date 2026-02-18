import React, { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import { apiService } from '../services/apiService';
import { useAuth } from '../contexts/AuthContext';

export default function TaskForm({ onClose, onSave }) {
  const { user } = useAuth(); // Utiliser useAuth pour obtenir l'utilisateur
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Utiliser une liste de catégories statique
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState(null);

  const [task, setTask] = useState({
    titre: '',
    description: '',
    categorie_id: '',
    priorite: 'moyenne',
    date_echeance: '',
    temps_estime: '',
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        const fetchedCategories = await apiService.getCategories();
        setCategories(fetchedCategories);
        // Pré-sélectionner la première catégorie si la liste n'est pas vide
        if (fetchedCategories.length > 0) {
          setTask(prevTask => ({
            ...prevTask,
            categorie_id: prevTask.categorie_id || fetchedCategories[0].id
          }));
        }
      } catch (err) {
        console.error("Erreur lors du chargement des catégories:", err);
        setCategoriesError("Impossible de charger les catégories.");
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []); // Le tableau de dépendances vide assure que l'effet ne s'exécute qu'une fois

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prevTask) => ({
      ...prevTask,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    console.log('Soumission du formulaire de tâche');

    if (!user || !user.id) {
      setError('Aucun utilisateur connecté. Veuillez vous reconnecter.');
      setLoading(false);
      return;
    }

    try {
      // Ne pas ajouter l'ID utilisateur ici, il sera ajouté par CreateTask.jsx
      // Appel onSave avec les données de la tâche
      await onSave(task);
      // onClose() sera appelé par CreateTask.jsx après la sauvegarde réussie
    } catch (err) {
      console.error('Erreur lors de la création de la tâche:', err);
      setError('Impossible de créer la tâche. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-form-container">
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="titre">Titre</label>
          <input
            type="text"
            id="titre"
            name="titre"
            value={task.titre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={task.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="categorie_id">Catégorie</label>
            <select
              id="categorie_id"
              name="categorie_id"
              value={task.categorie_id}
              onChange={handleChange}
              disabled={categoriesLoading || categoriesError}
            >
              {categoriesLoading && <option value="">Chargement des catégories...</option>}
              {categoriesError && <option value="">Erreur de chargement des catégories</option>}
              {!categoriesLoading && !categoriesError && categories.length === 0 && <option value="">Aucune catégorie disponible</option>}
              {!categoriesLoading && !categoriesError && categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nom}
                </option>
              ))}
            </select>
        </div>

        <div className="form-group">
          <label htmlFor="priorite">Priorité</label>
          <select
            id="priorite"
            name="priorite"
            value={task.priorite}
            onChange={handleChange}
            required
          >
            <option value="faible">Faible</option>
            <option value="moyenne">Moyenne</option>
            <option value="haute">Haute</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date_echeance">Date d'échéance</label>
          <input
            type="datetime-local"
            id="date_echeance"
            name="date_echeance"
            value={task.date_echeance}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="temps_estime">Temps estimé (minutes)</label>
          <input
            type="number"
            id="temps_estime"
            name="temps_estime"
            value={task.temps_estime}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Création en cours...' : 'Créer la tâche'}
          </button>
          <button type="button" onClick={onClose} className="btn-secondary" disabled={loading}>
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}

