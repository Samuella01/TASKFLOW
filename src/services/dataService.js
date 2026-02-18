// Service de données simple en mémoire pour prototyper l'UI
// Reflète le schéma SQL fourni: utilisateur, categorie, tache

/**
 * Types (documentation):
 * utilisateur: { id:number, nom:string, email:string }
 * categorie: { id:number, nom:string, utilisateur_id:number }
 * tache: {
 *   id:number, titre:string, description?:string,
 *   date_echeance?:string (ISO), temps_estime?:number (minutes),
 *   priorite:'faible'|'moyenne'|'haute',
 *   utilisateur_id:number, categorie_id?:number|null
 * }
 */

// Utilisateur démo par défaut (utilisé avant l'authentification)
const demoUser = { id: 1, nom: 'Utilisateur Démo', email: 'demo@example.com' };

// Note: Les catégories sont maintenant gérées par l'API et stockées dans PostgreSQL
// Les IDs des catégories dans la base de données sont différents (4, 5, 6)

let tasks = [
  {
    id: 1,
    titre: 'Préparer le rapport hebdomadaire',
    description: 'Inclure les KPIs et les risques',
    date_echeance: new Date().toISOString(),
    temps_estime: 120,
    priorite: 'haute',
    utilisateur_id: 1,
    categorie_id: 1,
    statut: 'en_cours',
  },
  {
    id: 2,
    titre: 'Réviser le cours IA',
    description: 'Chapitre NLP',
    date_echeance: new Date(Date.now() + 86400000 * 2).toISOString(),
    temps_estime: 90,
    priorite: 'moyenne',
    utilisateur_id: 1,
    categorie_id: 3,
    statut: 'terminee',
  },
  {
    id: 3,
    titre: 'Courses',
    description: 'Fruits et légumes',
    date_echeance: new Date(Date.now() + 86400000 * 5).toISOString(),
    temps_estime: 45,
    priorite: 'faible',
    utilisateur_id: 1,
    categorie_id: 2,
    statut: 'en_cours',
  },
];

function generateId(collection) {
  return collection.length ? Math.max(...collection.map((i) => i.id)) + 1 : 1;
}

export const dataService = {
  // Utilisateurs (version démo: un seul utilisateur connecté)
  getCurrentUser() {
    return demoUser;
  },

  // Catégories - Maintenant gérées par l'API
  async listCategories(userId) {
    try {
      // Importer apiService dynamiquement pour éviter les dépendances circulaires
      const { apiService } = await import('./apiService');
      return await apiService.getCategories(userId);
    } catch (error) {
      console.error('Erreur lors de la récupération des catégories:', error);
      return [];
    }
  },
  async createCategory(userId, nom) {
    try {
      // Importer apiService dynamiquement pour éviter les dépendances circulaires
      const { apiService } = await import('./apiService');
      return await apiService.createCategory({ nom, utilisateur_id: userId });
    } catch (error) {
      console.error('Erreur lors de la création de la catégorie:', error);
      throw error;
    }
  },

  // Tâches
  listTasks(userId) {
    return tasks.filter((t) => t.utilisateur_id === userId);
  },
  createTask(taskInput) {
    const task = { id: generateId(tasks), ...taskInput };
    tasks.push(task);
    return task;
  },
  updateTask(taskId, updates) {
    tasks = tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t));
    return tasks.find((t) => t.id === taskId) || null;
  },
  deleteTask(taskId) {
    tasks = tasks.filter((t) => t.id !== taskId);
  },
};

export function computeKpis(userId) {
  const taches = dataService.listTasks(userId);
  const total = taches.length;
  const parPriorite = {
    faible: taches.filter((t) => t.priorite === 'faible').length,
    moyenne: taches.filter((t) => t.priorite === 'moyenne').length,
    haute: taches.filter((t) => t.priorite === 'haute').length,
  };
  const maintenant = Date.now();
  const enRetard = taches.filter((t) => t.date_echeance && new Date(t.date_echeance).getTime() < maintenant).length;
  const tempsTotal = taches.reduce((acc, t) => acc + (t.temps_estime || 0), 0);
  const prochaines72h = taches.filter((t) => {
    if (!t.date_echeance) return false;
    const diff = new Date(t.date_echeance).getTime() - maintenant;
    return diff >= 0 && diff <= 72 * 60 * 60 * 1000;
  }).length;

  return { total, parPriorite, enRetard, tempsTotal, prochaines72h };
}


