const express = require('express');
const bodyParser = require('body-parser');
//const fs = require('fs');
//const path = require('path');
const shopRoutes = require('./routes/shop');
const adminRoutes = require('./routes/admin');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');
app.use('/admin', adminRoutes);
//const adminRoutes = require('./routes/admin');
//const dataPath = path.join(__dirname, 'data.json');
//const jsonData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

//module.exports = jsonData;
const shopRoutes = require('./routes/shop');

app.use(bodyParser.urlencoded({extended: false}));

//app.use('/admin', adminRoutes);
app.use(express.static('public'));

app.use(shopRoutes);

app.use((req, res, next) => {
    res.status(404).send('<h1>Page not found</h1>');
});
const port = 3000;
app.listen(port, () => console.log(
    `Example app listening at http://localhost:${port}`,));

