// INFR 3120 - Assignment 3
// TechVault Directory Web Application

require('dotenv').config();
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const connectDB = require('./config/db');

const app = express();

// Establish Database Connection
connectDB();

// View Engine Setup (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body Parser & Method Override Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Static Assets
app.use(express.static(path.join(__dirname, 'public')));

// Mount Routes
const indexRoutes = require('./routes/index');
const itemRoutes = require('./routes/items');

app.use('/', indexRoutes);
app.use('/items', itemRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).render('index', { 
        title: '404 - Not Found',
        errorMessage: 'The requested resource was not found.' 
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
