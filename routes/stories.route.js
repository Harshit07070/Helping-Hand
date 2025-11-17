const express = require('express');
const router = express.Router();
const Story = require('../Model/stories.model.js');

router.get('/', async (req, res) => {
    try {
        const storyList = await Story.find();
        res.render('stories', { data: storyList });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
})

router.get("/api/stories", async (req, res) => {
    try {
        const storyList = await Story.find();
        res.json({ data: storyList });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// POST create new story
router.post("/addStory", async (req, res) => {
    try {
        const { name, location, description } = req.body;

        const story = await Story.create({
            name,
            location,
            description
        });

        res.status(201).json({
            message: "Story added successfully!",
            data: story
        });
    } catch (error) {
        res.status(500).json({
            message: "Error saving story",
            error: error.message
        });
    }
});


// PUT update story
router.put('/:id', async (req, res) => {
    try {
        const story = await Story.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!story) {
            return res.status(404).json({
                success: false,
                message: 'Story not found'
            });
        }

        res.json({
            success: true,
            message: 'Story updated successfully',
            story
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating story',
            error: error.message
        });
    }
});

// DELETE story
router.delete('/:id', async (req, res) => {
    try {
        const story = await Story.findByIdAndDelete(req.params.id);

        if (!story) {
            return res.status(404).json({
                success: false,
                message: 'Story not found'
            });
        }

        res.json({
            success: true,
            message: 'Story deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting story',
            error: error.message
        });
    }
});

module.exports = router;