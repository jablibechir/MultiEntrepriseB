const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');

const app = express();

// Configure CORS 
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'user']
}));


app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

const utilisateurRoutes = require('./routes/utilisateurRoutes');
app.use('/api/utilisateurs', utilisateurRoutes);

const societeRoutes = require('./routes/societeRoutes');
app.use('/api/societes', societeRoutes);

// Routes API
const clientRoutes = require('./routes/clientRoutes');
const produitRoutes = require('./routes/produitRoutes');
const documentRoutes = require('./routes/documentRoutes'); 

app.use('/api/clients', clientRoutes);
app.use('/api/produits', produitRoutes);
app.use('/api/documents', documentRoutes); 

app.get('/', (req, res) => {
  res.send('API backend opérationnelle !');
});

sequelize.authenticate()
  .then(() => console.log('Connexion SQL Server OK'))
  .catch(err => console.error('Erreur connexion SQL Server:', err));

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Serveur backend démarré sur http://localhost:${PORT}`);
});
