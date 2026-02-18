import pool from './src/services/db.config.js';

async function cleanupCategories() {
    try {
        console.log('Suppression des catégories non désirées...');
        const result = await pool.query(
            `DELETE FROM schema_taskflow.categorie
             WHERE nom NOT IN ('Travail', 'Personnel', 'Études');`
        );
        console.log(`${result.rowCount} catégories non désirées supprimées.`);
    } catch (error) {
        console.error('Erreur lors du nettoyage des catégories:', error);
    } finally {
        await pool.end(); // Ferme la connexion à la base de données
    }
}

cleanupCategories();


