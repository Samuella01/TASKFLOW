import pool from './src/services/db.config.js';

async function checkDatabase() {
  try {
    console.log('🔍 Vérification de la base de données...');
    
    // Vérifier si la table categorie existe
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'schema_taskflow' 
        AND table_name = 'categorie'
      );
    `);
    
    if (!tableCheck.rows[0].exists) {
      console.log('❌ La table categorie n\'existe pas');
      return;
    }
    
    console.log('✅ La table categorie existe');
    
    // Vérifier les catégories
    const categories = await pool.query('SELECT * FROM schema_taskflow.categorie');
    console.log('📋 Catégories trouvées:');
    categories.rows.forEach(cat => {
      console.log(`  - ID: ${cat.id}, Nom: ${cat.nom}, User ID: ${cat.utilisateur_id}`);
    });
    
    // Vérifier les utilisateurs
    const users = await pool.query('SELECT * FROM schema_taskflow.utilisateur');
    console.log('👥 Utilisateurs trouvés:');
    users.rows.forEach(user => {
      console.log(`  - ID: ${user.id}, Nom: ${user.nom}, Email: ${user.email}`);
    });
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await pool.end();
  }
}

checkDatabase();