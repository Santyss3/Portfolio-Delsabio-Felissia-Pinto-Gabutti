const express = require('express');
const app=express();
const mainRoutes=require('./src/routes/mainRoutes.js')
PORT=3000;
app.use(express.static('public'));
app.use('/',mainRoutes);
app.listen(PORT, ()=> console.log('Servidor corriendo en http://localhost:${PORT}'));