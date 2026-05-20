const express = require('express');
const path = require('path')
const app = express();
const bodyparser = require("body-parser");
// mongoose is not working 
var mongoose = require('mongoose');
main().catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://localhost/contactDance');
}

const port = 8000;

// define mongoose schema 
const ContactSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    address: String,
    desc: String,
});

const Contact = mongoose.model('Contact', ContactSchema);

app.use('/static', express.static('static'))
app.use(express.urlencoded())


// PUG SPECIFIC STUFF
app.set('view engine', 'pug')   // set the template engine as pug
app.set('views', path.join(__dirname, 'views'))  // set the views directory

// ENDPOINTS
app.get("/", (req, res) => {
    const params = {}
    res.status(200).render('home.pug', params)     // yha pe hum index.pug b likh skte hai 
});

app.get("/contact", (req, res) => {
    const params = {}
    res.status(200).render('contact.pug', params)
});

app.post("/contact", (req, res) => {
    var myData = new Contact(req.body);
    myData.save().then(() => {
        res.send("Saved!")
    }).catch(() => {
        res.status(400).send("Not saved!")
    });
})
// web page is working but data is not getting saved bcuz mongoose and mongod hi nhi chl rha hai 

// START THE SERVER 
app.listen(port, () => {
    console.log(`The application started successfully on port ${port}`);
})