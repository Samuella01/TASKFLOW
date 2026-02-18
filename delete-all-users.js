import pool from './src/services/db.config.js';

async function deleteAllUsersAndRelatedData() {
    try {
        console.log('Début de la suppression de toutes les tâches, catégories et utilisateurs...');

        // 1. Supprimer toutes les tâches
        const tasksResult = await pool.query(`DELETE FROM schema_taskflow.tache;`);
        console.log(`${tasksResult.rowCount} tâches supprimées.`);

        // 2. Supprimer toutes les catégories
        const categoriesResult = await pool.query(`DELETE FROM schema_taskflow.categorie;`);
        console.log(`${categoriesResult.rowCount} catégories supprimées.`);

        // 3. Supprimer tous les utilisateurs
        const usersResult = await pool.query(`DELETE FROM schema_taskflow.utilisateur;`);
        console.log(`${usersResult.rowCount} utilisateurs supprimés.`);

        console.log('Suppression terminée avec succès.');
    } catch (error) {
        console.error('Erreur lors de la suppression:', error);
    } finally {
        await pool.end(); // Ferme la connexion à la base de données
    }
}

deleteAllUsersAndRelatedData();


