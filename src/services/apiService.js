// Service API pour communiquer avec le backend Node.js

const API_URL = 'http://localhost:3001';

export const apiService = {
  // Utilisateurs
  async registerUser(userData) {
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de l\'inscription');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erreur API:', error);
      throw error;
    }
  },
  
  // Catégories
  async getCategories() {
    try {
      const response = await fetch(`${API_URL}/categories`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la récupération des catégories');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erreur API:', error);
      throw error;
    }
  },
  
  async createCategory(categoryData) {
    try {
      const response = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(categoryData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la création de la catégorie');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erreur API:', error);
      throw error;
    }
  },
  
  // Tâches
  async getTasks(userId) {
    try {
      const response = await fetch(`${API_URL}/tasks/${userId}`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la récupération des tâches');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erreur API:', error);
      throw error;
    }
  },
  
  async createTask(taskData) {
    console.log('apiService.createTask - Début', { url: `${API_URL}/tasks`, taskData });
    try {
      // Vérifier que les données requises sont présentes
      if (!taskData.titre) {
        console.error('apiService.createTask - Erreur: titre manquant');
        throw new Error('Le titre de la tâche est requis');
      }
      
      if (!taskData.utilisateur_id) {
        console.error('apiService.createTask - Erreur: utilisateur_id manquant');
        throw new Error('L\'ID utilisateur est requis');
      }
      
      console.log('apiService.createTask - Envoi de la requête');
      const response = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
        credentials: 'same-origin'
      });
      
      console.log('apiService.createTask - Réponse reçue', { 
        status: response.status, 
        statusText: response.statusText 
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('apiService.createTask - Erreur de réponse', errorData);
        throw new Error(errorData.error || 'Erreur lors de la création de la tâche');
      }
      
      const data = await response.json();
      console.log('apiService.createTask - Données reçues', data);
      return data;
    } catch (error) {
      console.error('apiService.createTask - Exception:', error);
      throw error;
    }
  },
  
  async updateTask(taskId, taskData) {
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la mise à jour de la tâche');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erreur API:', error);
      throw error;
    }
  },
  
  async deleteTask(taskId) {
    try {
      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la suppression de la tâche');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erreur API:', error);
      throw error;
    }
  },
};