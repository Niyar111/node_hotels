
//This file is responsible for connecting to the MongoDB database

const mongoose = require('mongoose')
const db_url = 'mongodb://localhost:27017/hotel'//Database URL(Database name: hotel)

//Set mongoose connection 
mongoose.connect(db_url,{ useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log("Database connected");
    })
    .catch((err) => {
        console.log("Database connection failed");
        console.log(err);
    });

    //Get the default connection 
    const db = mongoose.connection;

    //Event listeners for the database connection
    db.on('connected', () => {
        console.log("Database connection established");
    });
    db.on('error', (err) => {
        console.log("Database connection error");
        console.log(err);
    });
    db.on('disconnected', () => {
        console.log("Database connection disconnected");
    });
    
    //Export the connection
    module.exports = db;//db represent my database connection
