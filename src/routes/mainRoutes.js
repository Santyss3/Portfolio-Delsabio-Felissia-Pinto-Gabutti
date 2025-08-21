const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainControllers.js');

router.get('/home', mainController.Piel);
router.get('/contact', mainController.Infiniti);
router.get('/about', mainController.Platense);

/*router.get('/home', (req,res)=> res.send("Platense Mania"));*/
module.exports=router;
