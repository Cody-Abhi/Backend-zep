const express = require('express');
const db = require('./Config/db');
require('./Models/UserModel');
const userRoutes = require('./Routes/UserRoute');

const app = express();
const PORT = 8000;

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

app.get('/', (req, res) => {
  res.send('Backend is running');
});

app.use('/api/users', userRoutes);

const startServer = async () => {
  try {
    await db.authenticate();
    console.log('Database connected successfully');

    await db.sync();
    console.log('Database synced successfully');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error.message);
  }
};

startServer();
