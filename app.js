// INFR 3120 - Assignment 3 (Bonus Authentication)
// TechVault Directory Web Application

require('dotenv').config();
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const session = require('express-session');
const passport = require('passport');
const connectDB = require('./config/db');

const app = express();

// Establish Database Connection
connectDB();

// Configure Passport Strategies
require('./config/passport')(passport);

// Trust Render's reverse proxy for HTTPS sessions
app.set('trust proxy', 1);

// View Engine Setup (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body Parser & Method Override Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Session & Passport Middleware
app.use(session({
    secret: process.env.SESSION_SECRET || 'techvault_secret_123',
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

// Make logged-in user available in all EJS templates
app.use((req, res, next) => {
    res.locals.user = req.user || null;
    next();
});

// Static Assets
app.use(express.static(path.join(__dirname, 'public')));

// Mount Routes
const indexRoutes = require('./routes/index');
const itemRoutes = require('./routes/items');
const authRoutes = require('./routes/auth');

app.use('/', indexRoutes);
app.use('/items', itemRoutes);
app.use('/auth', authRoutes);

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