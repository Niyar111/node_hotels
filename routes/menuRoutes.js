const express = require('express')
const router = express.Router();
constMenu = require('../models/menu')

router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const newMenu = new Menu(data);
        const savedMenu = await newMenu.save();
        res.status(201).send(savedMenu);
        console.log('Menu created successfully');
    } catch (error) {
        console.error('Error creating menu:', error);
        res.status(500).send(error);
    }
});
router.get('/', async (req, res) => {
    try {
        const menus = await Menu.find();
        res.status(200).send(menus);
    } catch (error) {
        console.error('Error fetching menus:', error);
        res.status(500).send(error);
    }
});

module.exports = router;
