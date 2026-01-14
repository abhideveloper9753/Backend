const express = require('express');
const router = express.Router();
const Person = require('../models/person');
router.get('/:worktype', async function (req, res) {
    try {
        const worktype = req.params.worktype;
        if(worktype == 'Student' || worktype == 'Employed' || worktype == 'Unemployed' || worktype == 'Retired' || worktype == 'Other' || worktype == 'Self-Employed'){
        const persons = await Person.find({ work: worktype });
        console.log('data fetched successfully');
        res.status(200).json(persons);
        } else {
            res.status(400).json({ error: 'Invalid work type' });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
router.get('/', async function (req, res) {
    try {
        const persons = await Person.find();
        console.log('data fetched successfully');
        res.status(200).json(persons);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
router.post('/', function (req, res) {
    const personData = req.body;
    const newPerson = new Person(personData);
    newPerson.save()
        .then(() => {
            res.status(201).send('Person created successfully');
        })
        .catch((err) => {
            res.status(400).send('Error creating person: ' + err.message);
        });  
});
//update person by id
router.put('/:id', async function (req, res) {
    try {
        const personId = req.params.id;
        const updateData = req.body;
        const updatedPerson = await Person.findByIdAndUpdate(personId, updateData,
             { new: true, runValidators: true });

        if (!updatedPerson) {
            return res.status(404).send('Person not found');
        }
        console.log('Person updated successfully');
        res.status(200).json(updatedPerson);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
router.delete('/:id', async function (req, res) {
    try {
        const personId = req.params.id;
        const deletedPerson = await Person.findByIdAndDelete(personId);
        if (!deletedPerson) {
            return res.status(404).send('Person not found');
        }
        console.log('Person deleted successfully');
        res.status(200).send('Person deleted successfully');
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
module.exports = router;