const express = require('express');



//Express routing - this is where the magic happens
const router = express.Router();

//Imports from controller - all the logic comes from these guys
const { getProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productsController')


// Get all products route
router.route('/').get(getProducts)


// Get a single product route
router.route('/:id').get(getProduct)


// Create a product route
router.route('/').post(createProduct)


// Update a product route
router.route('/:id').put(updateProduct)



// Delete a product route
router.route('/:id').delete(deleteProduct)


module.exports = router