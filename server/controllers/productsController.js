const asyncHandler = require('express-async-handler')


//@descr Get all products
//@route Get /api/products
//get @access public

const getProducts = asyncHandler(async(res, req)=>{
    res.send('Get All Blogs');
})

//@descr Get a product
//@route Get /api/products
//get @access public

const  getProduct = asyncHandler(async(res, req)=>{
    res.send('Get A Single Blog');
})

//@descr create a product
//@route post /api/products
//get @access create
//Only admin can create new product

const createProduct = asyncHandler(async(res, req)=> {
    // const {title, author, post} = req.body;
    // if(!title || !author || !post ){
    //     res.status(400);
    //     throw new Error ('All fields must be filled')
    // }
    res.send('Create a Blog');
    
})



//@descr update a product
//@route put /api/products/:id
//get @access private
//Only admin can update products

const updateProduct = asyncHandler(async(res, req)=>{
    res.send('Update a Blog');
})

//@descr delete a blogs
//@route delete /api/products/:id
//get @access private

const deleteProduct =asyncHandler(async(res, req)=> {
    res.send('Delete a Blog');
})

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct}