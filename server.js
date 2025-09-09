const express = require('express')
const app = express();

const db = require('./db')//importing database connection

const Person = require('./models/person')//importing person model

const bodyParser = require('body-parser');
app.use(bodyParser.json())//store the data in request body

app.get('/', function (req, res) {
    res.send('Welcome to my hotel... How i can help you ?, we have list of menus')
})

const personRoutes = require('./routes/personRoutes')//importing person routes

app.use('/person', personRoutes);//When the route starts with /person, then it go to the personRoutes then check is it a get , post or parameterized api call.

const menuRoutes = require('./routes/menuRoutes')//importing menu routes

app.use('/menu', menuRoutes);

app.listen(3000, () => {
        console.log('listening on port 3000');
    });
