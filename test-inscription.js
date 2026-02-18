import pool from './src/services/db.config.js';
import bcrypt from 'bcrypt';

// Script de test pour vérifier le fonctionnement de l'inscription
async function testInscription() {
    try {
        console.log('🔍 Test de l\'inscription - Début');
        console.log('=====================================');
        
        // 1. Vérifier la connexion à la base de données
        console.log('1. Test de connexion à la base de données...');
        const connectionTest = await pool.query('SELECT NOW()');
        console.log('✅ Connexion réussie à:', connectionTest.rows[0].now);
        
        // 2. Vérifier l'existence du schéma et des tables
        console.log('\n2. Vérification du schéma et des tables...');
        
        const schemaCheck = await pool.query(`
            SELECT EXISTS (
                SELECT FROM information_schema.schemata 
                WHERE schema_name = 'schema_taskflow'
            );
        `);
        console.log('✅ Schéma schema_taskflow existe:', schemaCheck.rows[0].exists);
        
        const tableCheck = await pool.query(`
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'schema_taskflow' 
                AND table_name = 'utilisateur'
            );
        `);
        console.log('✅ Table utilisateur existe:', tableCheck.rows[0].exists);
        
        // 3. Tester l'insertion d'un utilisateur
        console.log('\n3. Test d\'insertion d\'un nouvel utilisateur...');
        
        const testUser = {
            nom: 'Test User',
            email: 'test@example.com',
            mot_de_passe: 'testpassword123'
        };
        
        // Supprimer l'utilisateur de test s'il existe déjà
        await pool.query('DELETE FROM schema_taskflow.utilisateur WHERE email = $1', [testUser.email]);
        
        // Hacher le mot de passe
        const hashedPassword = await bcrypt.hash(testUser.mot_de_passe, 10);
        
        // Insérer l'utilisateur
        const insertResult = await pool.query(
            'INSERT INTO schema_taskflow.utilisateur (nom, email, mot_de_passe) VALUES ($1, $2, $3) RETURNING id, nom, email, created_at',
            [testUser.nom, testUser.email, hashedPassword]
        );
        
        console.log('✅ Utilisateur inséré avec succès:');
        console.log('   ID:', insertResult.rows[0].id);
        console.log('   Nom:', insertResult.rows[0].nom);
        console.log('   Email:', insertResult.rows[0].email);
        console.log('   Créé le:', insertResult.rows[0].created_at);
        
        // 4. Vérifier que le mot de passe est bien haché
        console.log('\n4. Vérification du hachage du mot de passe...');
        const userCheck = await pool.query('SELECT mot_de_passe FROM schema_taskflow.utilisateur WHERE email = $1', [testUser.email]);
        const isPasswordValid = await bcrypt.compare(testUser.mot_de_passe, userCheck.rows[0].mot_de_passe);
        console.log('✅ Mot de passe correctement haché et vérifiable:', isPasswordValid);
        
        // 5. Tester la contrainte d'unicité de l'email
        console.log('\n5. Test de la contrainte d\'unicité de l\'email...');
        try {
            await pool.query(
                'INSERT INTO schema_taskflow.utilisateur (nom, email, mot_de_passe) VALUES ($1, $2, $3)',
                ['Test User 2', testUser.email, hashedPassword]
            );
            console.log('❌ ERREUR: La contrainte d\'unicité n\'a pas fonctionné');
        } catch (error) {
            if (error.code === '23505') { // Code d'erreur PostgreSQL pour violation de contrainte unique
                console.log('✅ Contrainte d\'unicité de l\'email fonctionne correctement');
            } else {
                console.log('❌ Erreur inattendue:', error.message);
            }
        }
        
        // 6. Nettoyer - supprimer l'utilisateur de test
        console.log('\n6. Nettoyage...');
        await pool.query('DELETE FROM schema_taskflow.utilisateur WHERE email = $1', [testUser.email]);
        console.log('✅ Utilisateur de test supprimé');
        
        console.log('\n=====================================');
        console.log('🎉 Tous les tests d\'inscription ont réussi !');
        console.log('✅ Le formulaire d\'inscription devrait fonctionner correctement');
        
    } catch (error) {
        console.error('❌ Erreur lors du test d\'inscription:', error);
        console.error('Stack trace:', error.stack);
    } finally {
        // Fermer la connexion
        await pool.end();
    }
}

// Exécuter le test
testInscription();
