
const express = require('express');
const router = express.Router();

const {
    createItem, 
    getAllItems, 
    getLostItems, 
    getFoundItems, 
    getItemById, 
    deleteItem,
    getMyItems,
    getMatches, 
    resolveItem
} = require("../controllers/itemController")

const protect = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAllItems);
router.get('/lost', getLostItems);
router.get('/found', getFoundItems);

router.get('/:id/matches', protect, getMatches);
router.patch('/:id/resolve', protect, resolveItem);

router.get('/my-items', protect, getMyItems);

router.get('/:id', getItemById);

// Protected route
router.post('/', protect, createItem);

// Deletion will be owner-protected in the next backend update
router.delete('/:id', protect, deleteItem);

module.exports = router;
