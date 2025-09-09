const express =require('express')

const router = express.Router();
const Person = require('../models/person')

//Post route to create a new person
router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const newPerson = new Person(data);
        const savedPerson = await newPerson.save();
        res.status(201).send(savedPerson);
        console.log('Person created successfully');
    } catch (error) {
        console.error('Error creating person:', error);
        res.status(500).send(error);
    }

});

//Get method to get the person data
router.get('/', async (req, res) => {
    try {
        const people = await Person.find();
        res.status(200).send(people);
    } catch (error) {
        console.error('Error fetching people:', error);
        res.status(500).send(error);
    }
});

//Parameterized API calls
router.get('/:work', async (req, res) => {
    try {
        const workType = req.params.work;
        if (workType == "chef"|| workType == "waiter"|| workType == "manager") {//Validating work type before hitting the db operation
            const people = await Person.find({ workType: workType });
            res.json(people);
            

        } else {
            res.status(400).json({ error: 'Invalid work type' });
        }
    } catch (error) {
        console.error("Error fetching person:", error);
        res.status(500).json({ error: 'Internal Server Error' });

    }
});

// PUT route to update a person by ID
router.put('/:id', async (req, res) => {
    try {
        const personId = req.params.id;
        const updatedData = req.body;
        const updatedPerson = await Person.findByIdAndUpdate(personId, updatedData, { new: true });//findById is a pre-built mongoose method
        if (!updatedPerson) {
            return res.status(404).json({ error: 'Person not found' });
        }
        res.json(updatedPerson);
    } catch (error) {
        console.error("Error updating person:", error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
    //Delete route to remove a person by ID
    router.delete('/:id', async (req, res) => {
        try {
            const personId = req.params.id;
            const deletedPerson = await Person.findByIdAndDelete(personId);
            if (!deletedPerson) {
                return res.status(404).json({ error: 'Person not found' });
            }
            res.json({ message: 'Person deleted successfully' });
        } catch (error) {
            console.error("Error deleting person:", error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    });
});

module.exports = router;
