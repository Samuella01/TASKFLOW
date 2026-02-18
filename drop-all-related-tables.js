import pool from './src/services/db.config.js';

async function dropAllRelatedTables() {
    try {
        console.log('Début de la suppression des tables priorite, tache et categorie...');
        // L'ordre de suppression est important en raison des clés étrangères
        await pool.query(`DROP TABLE IF EXISTS schema_taskflow.tache CASCADE;`);
        console.log('Table tache supprimée (si existante).');
        await pool.query(`DROP TABLE IF EXISTS schema_taskflow.categorie CASCADE;`);
        console.log('Table categorie supprimée (si existante).');
        await pool.query(`DROP TABLE IF EXISTS schema_taskflow.priorite CASCADE;`);
        console.log('Table priorite supprimée (si existante).');
        console.log('Suppression des tables terminée.');
    } catch (error) {
        console.error('Erreur lors de la suppression des tables:', error);
    } finally {
        await pool.end();
    }
}

dropAllRelatedTables();


