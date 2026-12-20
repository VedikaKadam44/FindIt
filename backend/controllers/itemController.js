const Item = require('../models/Item');
const calculateMatchScore = require('../utils/matching');

// 1. Create a new item

const createItem = async (req, res) => {
    try {
        const newItem = new Item({
            ...req.body,
            userId: req.user.id
        });

        const savedItem = await newItem.save();

        res.status(201).json({
            message: 'Item reported successfully!',
            item: savedItem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



// 2. Get all items
const getAllItems = async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });

        res.status(200).json(items);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. Get lost items
const getLostItems = async (req, res) => {
    try {
        const items = await Item.find({
            status: 'Lost'
        }).sort({ createdAt: -1 });

        res.status(200).json(items);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 4. Get found items
const getFoundItems = async (req, res) => {
    try {
        const items = await Item.find({
            status: 'Found'
        }).sort({ createdAt: -1 });

        res.status(200).json(items);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 5. Get item by ID
const getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json(item);

    } catch (error) {
        res.status(400).json({
            message: "Invalid item ID"
        });
    }
};


// 6. Delete item

const deleteItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        // Check whether item exists
        if (!item) {
            return res.status(404).json({
                message: 'Item not found.'
            });
        }

        // Check whether the logged-in user owns this item
        if (!item.userId || String(item.userId) !== req.user.id) {
            return res.status(403).json({
                message: 'You are not authorized to delete this item.'
            });
        }

        await item.deleteOne();

        res.status(200).json({
            message: 'Item deleted successfully!'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getMyItems = async (req, res) => {
    try {
        const items = await Item.find({
            userId: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: items.length,
            items
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getMatches = async (req, res) => {
    try {
        const lostItem = await Item.findById(req.params.id);

        if (!lostItem) {
            return res.status(404).json({
                message: 'Lost item not found.'
            });
        }

        if (lostItem.status !== 'Lost') {
            return res.status(400).json({
                message: 'Matching is only available for lost items.'
            });
        }

        if (!lostItem.userId ||
            String(lostItem.userId) !== req.user.id) {
            return res.status(403).json({
                message: 'Not authorized.'
            });
        }

        const foundItems = await Item.find({
            status: 'Found'
        }).populate('userId', 'name email');

        const matches = foundItems
            .map(foundItem => ({
                item: foundItem,
                matchScore: calculateMatchScore(
                    lostItem,
                    foundItem
                ),
                finder: foundItem.userId ? {
                    name: foundItem.userId.name,
                    email: foundItem.userId.email
                } : null
            }))
            .filter(match => match.matchScore >= 40)
            .sort((a, b) => b.matchScore - a.matchScore);

        res.status(200).json({
            count: matches.length,
            matches
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const resolveItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: 'Item not found.'
            });
        }

        // Only the owner can resolve their report
        if (String(item.userId) !== req.user.id) {
            return res.status(403).json({
                message: 'You are not authorized to resolve this item.'
            });
        }

        if (item.status !== 'Lost') {
            return res.status(400).json({
                message: 'Only lost items can be marked as resolved.'
            });
        }

        item.status = 'Resolved';

        await item.save();

        res.status(200).json({
            message: 'Item marked as resolved successfully!',
            item
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createItem,
    getAllItems,
    getLostItems,
    getFoundItems,
    getItemById,
    deleteItem,
    getMyItems,
    getMatches,
    resolveItem
};