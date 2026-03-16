require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { sequelize } = require('./models');

const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);

const PORT = process.env.PORT || 4000;

sequelize.authenticate().then(()=>{
  console.log('DB connected');
  app.listen(PORT, ()=>console.log(`Server running on ${PORT}`));
}).catch(err=>console.error('DB error', err));