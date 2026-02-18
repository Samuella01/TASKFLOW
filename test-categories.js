import pool from './src/services/db.config.js';

async function testCategories() {
  try {
    console.log('🔍 Test de la connexion à la base de données...');

    // Vérifier la connexion
    const client = await pool.connect();
    console.log('✅ Connexion à la base de données réussie');

    // Vérifier si les tables existent
    const tablesResult = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'schema_taskflow'
      AND table_name IN ('utilisateur', 'categorie', 'tache')
    `);

    console.log('📋 Tables trouvées:', tablesResult.rows.map(row => row.table_name));

    // Vérifier les utilisateurs
    const usersResult = await pool.query('SELECT id, nom, email FROM schema_taskflow.utilisateur');
    console.log('👥 Utilisateurs trouvés:', usersResult.rows.length);
    usersResult.rows.forEach(user => {
      console.log(`  - ID: ${user.id}, Nom: ${user.nom}, Email: ${user.email}`);
    });

    // Vérifier les catégories pour chaque utilisateur
    for (const user of usersResult.rows) {
      console.log(`\n🏷️ Catégories pour l'utilisateur ${user.nom} (ID: ${user.id}):`);
      const categoriesResult = await pool.query(
        'SELECT id, nom FROM schema_taskflow.categorie WHERE utilisateur_id = $1',
        [user.id]
      );

      if (categoriesResult.rows.length === 0) {
        console.log('  ❌ Aucune catégorie trouvée');

        // Créer des catégories par défaut
        console.log('  🔧 Création de catégories par défaut...');
        const defaultCategories = ['Travail', 'Personnel', 'Apprentissage', 'Santé', 'Loisirs'];

        for (const catName of defaultCategories) {
          const insertResult = await pool.query(
            'INSERT INTO schema_taskflow.categorie (nom, utilisateur_id) VALUES ($1, $2) RETURNING id',
            [catName, user.id]
          );
          console.log(`    ✅ Catégorie "${catName}" créée avec ID: ${insertResult.rows[0].id}`);
        }
      } else {
        console.log(`  ✅ ${categoriesResult.rows.length} catégories trouvées:`);
        categoriesResult.rows.forEach(cat => {
          console.log(`    - ID: ${cat.id}, Nom: ${cat.nom}`);
        });
      }
    }

    // Vérifier les tâches
    const tasksResult = await pool.query('SELECT COUNT(*) as count FROM schema_taskflow.tache');
    console.log(`\n📝 Nombre total de tâches: ${tasksResult.rows[0].count}`);

    client.release();
    console.log('\n🎉 Test terminé avec succès!');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error);
    console.error('Détails:', error.message);
  } finally {
    process.exit(0);
  }
}

testCategories();
