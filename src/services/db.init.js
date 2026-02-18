import pool from './db.config.js';

// Script pour initialiser la base de données avec le schéma et les tables nécessaires
async function initializeDatabase() {
    try {
        console.log('Vérification de la connexion à la base de données...');
        // Utiliser pool.query est plus sûr car il gère automatiquement la libération du client.
        const res = await pool.query('SELECT NOW()');
        console.log('Connecté à PostgreSQL avec succès à:', res.rows[0].now);
    } catch (error) {
        console.error('Erreur critique: Impossible de se connecter à la base de données.', error);
        // Il est important de quitter le processus si la BDD n'est pas accessible au démarrage.
        process.exit(1);
    }
}

export default initializeDatabase;