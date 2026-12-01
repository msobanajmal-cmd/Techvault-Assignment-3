const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// Middleware: Only allow logged-in users to perform Create, Update, or Delete
function requireAuth(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/auth/login');
}

// 1. READ: Display all items in the directory (Public listing page)
router.get('/', async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });
        res.render('items/list', {
            title: 'Directory Catalog',
            items: items
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error retrieving inventory catalog');
    }
});

// 2. CREATE: Render form to add a new item (Protected)
router.get('/new', requireAuth, (req, res) => {
    res.render('items/add', {
        title: 'Register New Asset'
    });
});

// 3. CREATE: Handle form POST submission (Protected)
router.post('/', requireAuth, async (req, res) => {
    try {
        const { name, category, manufacturer, price, status, description } = req.body;
        await Item.create({
            name,
            category,
            manufacturer,
            price: parseFloat(price),
            status,
            description
        });
        res.redirect('/items');
    } catch (err) {
        console.error(err);
        res.status(400).render('items/add', {
            title: 'Register New Asset',
            errorMessage: 'Please fill in all required fields accurately.'
        });
    }
});

// 4. UPDATE: Render edit form with pre-populated values (Protected)
router.get('/edit/:id', requireAuth, async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) {
            return res.status(404).redirect('/items');
        }
        res.render('items/edit', {
            title: `Edit ${item.name}`,
            item: item
        });
    } catch (err) {
        console.error(err);
        res.redirect('/items');
    }
});

// 5. UPDATE: Process edit form submission (Protected)
router.put('/:id', requireAuth, async (req, res) => {
    try {
        const { name, category, manufacturer, price, status, description } = req.body;
        await Item.findByIdAndUpdate(req.params.id, {
            name,
            category,
            manufacturer,
            price: parseFloat(price),
            status,
            description
        }, { runValidators: true });
        
        res.redirect('/items');
    } catch (err) {
        console.error(err);
        res.redirect(`/items/edit/${req.params.id}`);
    }
});

// 6. DELETE: Remove document from MongoDB collection (Protected)
router.delete('/:id', requireAuth, async (req, res) => {
    try {
        await Item.findByIdAndDelete(req.params.id);
        res.redirect('/items');
    } catch (err) {
        console.error(err);
        res.redirect('/items');
    }
});

module.exports = router;