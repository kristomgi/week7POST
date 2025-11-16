const express = require('express');
const bodyParser = require('body-parser');
const pumpkinRouter = require('./routes/pumpkin');
const rke143Router = require('./routes/rke143');

const app = express();
const pumpkinData = require('./data/pumpkin.json');

app.use(bodyParser.json());

app.post('/', (req, res) => {
    res.status(200).json({ message: 'Welcome' });
});

app.post('/random-pumpkin', (req, res) => {
    const pumpkinDrinks = pumpkinData.Categories['Pumpkin Drinks'];
    const randomIndex = Math.floor(Math.random() * pumpkinDrinks.length);
    const randomDrinkRecipe = pumpkinDrinks[randomIndex];

    res.status(200).json({ randomDrinkRecipe });
});

app.use('/pumpkin', pumpkinRouter);
app.use('/rke143', rke143Router);

app.listen(3000, () => {
    console.log('Server is running on port 3000.');
});