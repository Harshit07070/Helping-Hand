const express = require('express');
const ConnectDB = require('./config/db.js');
const router1 = require('./routes/donation.route.js');
const router2 = require('./routes/stories.route.js');
const ejs = require('ejs');

const path = require('path');

const app = new express();

//middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'public'));

// application routes
app.use('/donation', router1);
app.use('/stories', router2);

console.log(__dirname);

app.get('/home', (req, res) => {
    res.render('home');
})

app.get('/about', (req, res) => {
    res.render('about');
})


app.get('/donatenow', (req, res) => {
    res.render('donatenow');
})

ConnectDB();

app.listen(3000, () => {
    console.log("Listening at http://localhost:3000/home");
})