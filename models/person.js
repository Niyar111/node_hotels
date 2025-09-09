const mongoose = require('mongoose')

//Define person schema
const personSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true, unique: true },
    salary: { type: Number, required: true },
    address: { type: String, required: true },
    workType: { type: String, required: true }
});

const Person = mongoose.model('Person', personSchema);

module.exports = Person;
