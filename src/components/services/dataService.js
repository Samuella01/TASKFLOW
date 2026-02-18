// Service pour la gestion des données locales et utilisateur
class DataService {
  constructor() {
    this.USER_STORAGE_KEY = 'currentUser';
  }

  // Récupérer l'utilisateur actuel depuis le localStorage
  getCurrentUser() {
    try {
      const userData = localStorage.getItem(this.USER_STORAGE_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  // Sauvegarder l'utilisateur actuel dans le localStorage
  setCurrentUser(userData) {
    try {
      localStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(userData));
    } catch (error) {
      console.error('Error setting current user:', error);
    }
  }

  // Supprimer l'utilisateur actuel du localStorage
  clearCurrentUser() {
    try {
      localStorage.removeItem(this.USER_STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing current user:', error);
    }
  }

  // Vérifier si un utilisateur est connecté
  isUserLoggedIn() {
    return this.getCurrentUser() !== null;
  }

  // Récupérer l'ID de l'utilisateur actuel
  getCurrentUserId() {
    const user = this.getCurrentUser();
    return user ? user.id : null;
  }

  // Récupérer le nom de l'utilisateur actuel
  getCurrentUserName() {
    const user = this.getCurrentUser();
    return user ? user.nom : null;
  }

  // Récupérer l'email de l'utilisateur actuel
  getCurrentUserEmail() {
    const user = this.getCurrentUser();
    return user ? user.email : null;
  }

  // Sauvegarder les tâches localement (optionnel, pour le cache)
  saveTasksLocally(tasks) {
    try {
      localStorage.setItem('userTasks', JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks locally:', error);
    }
  }

  // Récupérer les tâches depuis le localStorage
  getTasksLocally() {
    try {
      const tasksData = localStorage.getItem('userTasks');
      return tasksData ? JSON.parse(tasksData) : [];
    } catch (error) {
      console.error('Error getting tasks locally:', error);
      return [];
    }
  }

  // Vider le cache des tâches locales
  clearTasksLocally() {
    try {
      localStorage.removeItem('userTasks');
    } catch (error) {
      console.error('Error clearing tasks locally:', error);
    }
  }
}

// Instance singleton
export const dataService = new DataService();
export default dataService;
