const express = require("express");
const dotenv = require('dotenv').config()

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs')
app.use(express.static(__dirname + '/public'));

app.get('*', async (req, res) => {
    res.render('home')
})

app.listen(3000, async () => {
    console.log(`Server is listening on port ${port}.`)
});
