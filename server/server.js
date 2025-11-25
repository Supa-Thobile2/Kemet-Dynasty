const express = require('express');
const errorHandler = require('./middleware/errorHandling');
const dotenv = require('dotenv').config()

//Initialize express server 
const app = express();

//initialize port for service
const PORT =  process.env.PORT;

//Middleware

//body parsing middleware
app.use(express.json())

//error handling middleware
app.use(errorHandler)


//Routes
app.use('/api/products', require('./Routes/productsRoutes'));



// Starting up the server
app.listen(PORT,()=>{
    console.log(`check out our node product server on: ${PORT}`)

})