// Service pour les appels API vers le backend
const API_BASE_URL = 'http://localhost:3001';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Méthode utilitaire pour les requêtes
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Créer une nouvelle tâche
  async createTask(taskData) {
    return this.request('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  // Récupérer toutes les tâches d'un utilisateur
  async getTasks(userId) {
    return this.request(`/tasks/${userId}`);
  }

  // Récupérer une tâche spécifique
  async getTask(taskId) {
    return this.request(`/tasks/${taskId}`);
  }

  // Mettre à jour une tâche
  async updateTask(taskId, taskData) {
    return this.request(`/tasks/${taskId}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  // Supprimer une tâche
  async deleteTask(taskId) {
    return this.request(`/tasks/${taskId}`, {
      method: 'DELETE',
    });
  }

  // Récupérer les catégories d'un utilisateur
  async getCategories(userId) {
    return this.request(`/categories/${userId}`);
  }

  // Créer une nouvelle catégorie
  async createCategory(categoryData) {
    return this.request('/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData),
    });
  }

  // Inscription d'un nouvel utilisateur
  async register(userData) {
    return this.request('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // Connexion d'un utilisateur
  async login(credentials) {
    return this.request('/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }
}

// Instance singleton
export const apiService = new ApiService();
export default apiService;
