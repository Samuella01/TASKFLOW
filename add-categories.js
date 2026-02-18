import pool from './src/services/db.config.js';

async function addDefaultCategories() {
  try {
    // Vérifier si des catégories existent
    const result = await pool.query('SELECT COUNT(*) FROM schema_taskflow.categorie');
    console.log('Nombre de catégories dans la base:', result.rows[0].count);

    if (result.rows[0].count === '0') {
      console.log('Aucune catégorie trouvée. Ajout de catégories par défaut...');

      // Ajouter des catégories par défaut
      const categories = [
        { nom: 'Travail', utilisateur_id: 1 },
        { nom: 'Personnel', utilisateur_id: 1 },
        { nom: 'Apprentissage', utilisateur_id: 1 },
        { nom: 'Santé', utilisateur_id: 1 },
        { nom: 'Loisirs', utilisateur_id: 1 }
      ];

      for (const cat of categories) {
        await pool.query(
          'INSERT INTO schema_taskflow.categorie (nom, utilisateur_id) VALUES ($1, $2)',
          [cat.nom, cat.utilisateur_id]
        );
        console.log('Catégorie ajoutée:', cat.nom);
      }

      console.log('Catégories par défaut ajoutées avec succès!');
    } else {
      console.log('Des catégories existent déjà dans la base de données.');
    }
  } catch (error) {
    console.error('Erreur:', error);
  } finally {
    process.exit(0);
  }
}

addDefaultCategories();
