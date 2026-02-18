
import express from 'express';
import bodyParser from 'body-parser';
import bcrypt from 'bcrypt';
import cors from 'cors';
import pool from './src/services/db.config.js';
import initializeDatabase from './src/services/db.init.js'; // Importer la fonction d'initialisation

const app = express();
const PORT = process.env.PORT || 3001;

// Initialiser la base de données avant de démarrer le serveur
initializeDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Serveur Node.js en cours d'exécution sur le port ${PORT}`);
    });
}).catch(error => {
    console.error("Impossible de démarrer le serveur car l'initialisation de la base de données a échoué.", error);
    process.exit(1);
});

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Configuration CORS avec le package 'cors'
app.use(cors({
  origin: function (origin, callback) {
    // Autoriser les requêtes sans origine (comme Postman) et depuis localhost
    if (!origin || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true // Important pour les cookies et les sessions
}));

// Route d'inscription des utilisateurs
app.post('/register', async (req, res) => {
    console.log('Début de la route /register');
    console.log('Corps de la requête:', req.body);
    const { nom, email, mot_de_passe } = req.body;

    // Validation des données
    if (!nom || !email || !mot_de_passe) {
        console.log('Validation échouée: champs manquants');
        return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
    }
    console.log('Validation des données réussie');

    // Validation de l'email avec une expression régulière simple
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.log('Validation échouée: format d\'email invalide');
        return res.status(400).json({ error: 'Format d\'email invalide' });
    }
    console.log('Validation du format d\'email réussie');

    // Validation du mot de passe (minimum 6 caractères)
    if (mot_de_passe.length < 6) {
        console.log('Validation échouée: mot de passe trop court');
        return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 6 caractères' });
    }
    console.log('Validation du mot de passe réussie');

    try {
        console.log('Vérification de l\'existence de l\'email dans la base de données...');
        // Vérifier si la table existe
        console.log('Vérification de l\'existence de la table...');
        const tableCheck = await pool.query(`
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'schema_taskflow' 
                AND table_name = 'utilisateur'
            );
        `);
        
        console.log('Résultat de la vérification de la table:', tableCheck.rows[0]);
        
        if (!tableCheck.rows[0].exists) {
            console.log('La table utilisateur n\'existe pas');
            throw new Error('La table schema_taskflow.utilisateur n\'existe pas');
        }
        console.log('La table utilisateur existe');
        
        // Vérifier si l'email existe déjà
        console.log('Vérification si l\'email existe déjà...');
        const emailCheck = await pool.query('SELECT * FROM schema_taskflow.utilisateur WHERE email = $1', [email]);
        console.log('Résultat de la vérification de l\'email:', emailCheck.rows.length > 0 ? 'Email existe déjà' : 'Email disponible');
        
        if (emailCheck.rows.length > 0) {
            return res.status(409).json({ error: 'Cet email est déjà utilisé' });
        }

        console.log('Hachage du mot de passe...');
        // Hacher le mot de passe
        const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

        console.log('Insertion de l\'utilisateur dans la base de données...');
        const result = await pool.query(
            'INSERT INTO schema_taskflow.utilisateur (nom, email, mot_de_passe) VALUES ($1, $2, $3) RETURNING id, nom, email',
            [nom, email, hashedPassword]
        );

        const newUser = result.rows[0];
        // Les catégories sont maintenant globales, plus besoin de les créer ici.
        res.status(201).json({ message: 'Utilisateur enregistré avec succès', user: newUser });
    } catch (error) {
        console.error('Erreur lors de l\'inscription de l\'utilisateur:', error);
        console.error('Stack trace:', error.stack);
        console.error('Message d\'erreur:', error.message);
        console.error('Code d\'erreur:', error.code);
        console.error('Détail de l\'erreur:', error.detail);
        res.status(500).json({ error: 'Erreur lors de l\'inscription de l\'utilisateur', details: error.message });
    }
});

// Route de connexion des utilisateurs
app.post('/login', async (req, res) => {
    console.log('Début de la route /login');
    console.log('Corps de la requête reçu:', req.body); // Ajout du log
    const { email, mot_de_passe } = req.body;

    // Email obligatoire, mot de passe facultatif
    if (!email) {
        return res.status(400).json({ error: 'L\'email est obligatoire' });
    }

    try {
        const userCheck = await pool.query('SELECT * FROM schema_taskflow.utilisateur WHERE email = $1', [email]);

        if (userCheck.rows.length === 0) {
            return res.status(400).json({ error: 'Email ou mot de passe incorrect' });
        }

        const user = userCheck.rows[0];

        // Si un mot de passe est fourni, on vérifie; sinon, login par email uniquement
        if (typeof mot_de_passe === 'string' && mot_de_passe.trim().length > 0) {
            console.log('Tentative de comparaison de mot de passe...');
            const passwordMatch = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
            console.log('Résultat de la comparaison:', passwordMatch);
            if (!passwordMatch) {
                console.log('Échec de la comparaison de mot de passe.');
                return res.status(400).json({ error: 'Email ou mot de passe incorrect' });
            }
            console.log('Comparaison de mot de passe réussie.');
        }

        // Connexion réussie, renvoyer les informations de l'utilisateur (sans le mot de passe haché)
        const { mot_de_passe: hashedPassword, ...userData } = user;
        res.json({ message: 'Connexion réussie', user: userData });

    } catch (dbError) {
        console.error('Erreur de base de données lors de la connexion:', dbError);
        res.status(503).json({ error: 'Service momentanément indisponible. Veuillez réessayer plus tard.' });
    }
});

// Routes pour les catégories
app.get('/categories', async (req, res) => {
    try {
        console.log(`[Backend] Récupération de toutes les catégories globales`);
        const result = await pool.query('SELECT * FROM schema_taskflow.categorie ORDER BY nom');
        console.log(`[Backend] Catégories trouvées: ${result.rows.length}`);
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des catégories:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération des catégories' });
    }
});

app.post('/categories', async (req, res) => {
    try {
        const { nom, utilisateur_id } = req.body;
        const result = await pool.query(
            'INSERT INTO schema_taskflow.categorie (nom, utilisateur_id) VALUES ($1, $2) RETURNING *',
            [nom, utilisateur_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Erreur lors de la création de la catégorie:', error);
        res.status(500).json({ error: 'Erreur lors de la création de la catégorie' });
    }
});

// Routes pour les tâches
app.get('/tasks/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const result = await pool.query(
            'SELECT * FROM schema_taskflow.tache WHERE utilisateur_id = $1',
            [userId]
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des tâches:', error);
        res.status(500).json({ error: 'Erreur lors de la récupération des tâches' });
    }
});

app.post('/tasks', async (req, res) => {
    try {
        const { titre, description, date_echeance, temps_estime, priorite, utilisateur_id, categorie_id } = req.body;

        // Convertir les chaînes vides en null pour les champs facultatifs
        const finalDateEcheance = date_echeance === '' ? null : date_echeance;
        const finalTempsEstime = temps_estime === '' ? null : parseInt(temps_estime, 10);
        const finalCategorieId = categorie_id === '' ? null : categorie_id;

        const result = await pool.query(
            `INSERT INTO schema_taskflow.tache
            (titre, description, date_echeance, temps_estime, priorite, utilisateur_id, categorie_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [titre, description, finalDateEcheance, finalTempsEstime, priorite, utilisateur_id, finalCategorieId]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Erreur lors de la création de la tâche:', error);
        res.status(500).json({ error: 'Erreur lors de la création de la tâche' });
    }
});



app.put('/tasks/:taskId', async (req, res) => {
    try {
        const { taskId } = req.params;
        const { titre, description, date_echeance, temps_estime, priorite, categorie_id } = req.body;
        const result = await pool.query(
            `UPDATE schema_taskflow.tache 
            SET titre = $1, description = $2, date_echeance = $3, temps_estime = $4, 
            priorite = $5, categorie_id = $6 
            WHERE id = $7 RETURNING *`,
            [titre, description, date_echeance, temps_estime, priorite, categorie_id, taskId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Tâche non trouvée' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Erreur lors de la mise à jour de la tâche:', error);
        res.status(500).json({ error: 'Erreur lors de la mise à jour de la tâche' });
    }
});

app.delete('/tasks/:taskId', async (req, res) => {
    try {
        const { taskId } = req.params;
        const result = await pool.query('DELETE FROM schema_taskflow.tache WHERE id = $1 RETURNING *', [taskId]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Tâche non trouvée' });
        }
        res.json({ message: 'Tâche supprimée avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression de la tâche:', error);
        res.status(500).json({ error: 'Erreur lors de la suppression de la tâche' });
    }
});

// Démarrer le serveur
async function startServer() {
    await initializeDatabase(); // Attendre que la base de données soit initialisée
    app.listen(PORT, () => {
        console.log(`Serveur Node.js en cours d\'exécution sur le port ${PORT}`);
    });
}

startServer();
