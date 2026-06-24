import express from 'express';
import { registerAdmin, loginAdmin } from '../controllers/adminControllers.js';

const adminRouter=express.Router();
//const express = require('express');
//const router = express.Router();
//const { registerAdmin } = require('../controllers/adminControllers');

//router.post('/register', registerAdmin);

//module.exports = router;
//Admin Registration Route
adminRouter.post('/register', registerAdmin);   
//Admin Login Route
adminRouter.post('/login', loginAdmin);

export default adminRouter;