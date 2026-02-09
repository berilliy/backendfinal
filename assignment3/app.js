var mongoose = require("mongoose")
var express = require("express")
var cors = require("cors")
require('dotenv').config();
const productsRoutes = require("./routes/productsRoutes.js");
const reviewsRoutes = require("./routes/reviewsRoutes.js");
const usersRoutes = require("./routes/usersRoutes.js");
const ordersRoutes = require("./routes/ordersRoutes.js");
const DBCredentials = process.env.DB_CREDENTIALS

mongoose
.connect(`mongodb+srv://${DBCredentials}@cluster0.qe9pxvh.mongodb.net/?appName=Cluster0`)
.then(() => console.log('DB ok'))
.catch((err) => console.log('DB error', err));

const app = express();
app.use(express.json());

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'], 
  }));

app.use('/products', productsRoutes);
app.use('/reviews', reviewsRoutes);
app.use('/users', usersRoutes);
app.use('/orders', ordersRoutes);





app.listen(5500, (err) => {
    if (err) {
        return console.log(err)
    }

    console.log('Server OK')
});