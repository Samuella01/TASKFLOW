import pool from './src/services/db.config.js';

async function dropCategoryTable() {
    try {
        console.log('Suppression de la table categorie...');
        await pool.query(`DROP TABLE IF EXISTS schema_taskflow.categorie CASCADE;`);
        console.log('Table categorie supprimée avec succès.');
    } catch (error) {
        console.error('Erreur lors de la suppression de la table categorie:', error);
    } finally {
        await pool.end();
    }
}

dropCategoryTable();


