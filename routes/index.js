const express = require('express');
const router = express.Router();

// GET: Landing / Splash Page
router.get('/', (req, res) => {
    res.render('index', { 
        title: 'TechVault | IT & Hardware Directory'
    });
});

module.exports = router;
