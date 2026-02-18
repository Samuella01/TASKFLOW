import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import TaskForm from '../../TaskForm';
import { apiService } from '../../../services/apiService';
import { useAuth } from '../../../contexts/AuthContext'; // Correction du chemin d'importation

export default function CreateTask() {
  const navigate = useNavigate();
  const [taskCreated, setTaskCreated] = useState(false);
  const { user } = useAuth(); // Récupérer l'utilisateur connecté

  const handleClose = () => {
    navigate('/tasks'); // Retour à la page des tâches
  };

  const handleSave = async (taskData) => {
    try {
      if (!user || !user.id) {
        console.error("ID utilisateur non trouvé.");
        // Gérer l'erreur, peut-être rediriger vers la page de connexion
        return;
      }
      const taskWithUserId = { ...taskData, utilisateur_id: user.id };
      await apiService.createTask(taskWithUserId);
      setTaskCreated(true);
      navigate('/tasks', { state: { refreshTasks: true } });
    } catch (error) {
      console.error("Erreur lors de la création de la tâche:", error);
      // Gérer l'erreur, afficher un message à l'utilisateur
    }
  };

  return (
    <div className="create-task-page">
      <div className="back-button">
        <Link to="/tasks" className="btn-back">
          <i className="fas fa-arrow-left"></i> Retour aux tâches
        </Link>
      </div>
      <div className="page-header">
        <h1>Créer une nouvelle tâche</h1>
        <p>Remplissez le formulaire ci-dessous pour créer une nouvelle tâche</p>
      </div>
      <div className="task-form-container">
        <TaskForm onClose={handleClose} onSave={handleSave} />
      </div>
    </div>
  );
}