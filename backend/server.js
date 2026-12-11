const express=require('express');
const cors=require('cors');
require('dotenv').config();

const app=express();
app.use(cors());
app.use(express.json());

//To test API
app.get('/',(req,res)=>{res.send('Sweety Blood Glucose Tracker API is running!');});

//To start the server
const PORT=process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//Temporary code
const pool = require('./config/db');

pool.query('SELECT NOW()', (err, result) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('PostgreSQL connected successfully!');
        console.log(result.rows[0]);
    }
});