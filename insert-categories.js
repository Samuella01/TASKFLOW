import pool from './src/services/db.config.js';

async function insertCategories() {
  try {
    console.log('📝 Insertion des catégories dans la base de données...');
    
    // Insérer les 5 catégories principales
    const result = await pool.query(`
      INSERT INTO schema_taskflow.categorie (nom, utilisateur_id) VALUES
      ('Personnel', 1),
      ('Travail', 1),
      ('Études', 1),
      ('Urgent', 1),
      ('Important', 1)
      ON CONFLICT (nom, utilisateur_id) DO NOTHING
      RETURNING *;
    `);
    
    console.log('✅ Catégories insérées avec succès:');
    result.rows.forEach(cat => {
      console.log(`  - ID: ${cat.id}, Nom: ${cat.nom}, User ID: ${cat.utilisateur_id}`);
    });
    
    // Vérifier que les catégories sont bien là
    const categories = await pool.query('SELECT * FROM schema_taskflow.categorie');
    console.log('📋 Toutes les catégories dans la table:');
    categories.rows.forEach(cat => {
      console.log(`  - ID: ${cat.id}, Nom: ${cat.nom}, User ID: ${cat.utilisateur_id}`);
    });
    
  } catch (error) {
    console.error('❌ Erreur lors de l\'insertion des catégories:', error.message);
  } finally {
    await pool.end();
  }
}

insertCategories();