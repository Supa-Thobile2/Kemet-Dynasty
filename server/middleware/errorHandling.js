//import from constant - error codes
const { VALIDATION_ERROR, UNAUTHORIZED, FORBIDDEN, NOT_FOUND, SERVER_ERROR } = require('../constants')

const errorHandler = (err, res, req, next)=>{

    const status = res.status ? res.status : 500;

    switch(status){
        case VALIDATION_ERROR:
             res.json({title: 'Validation Error', message: err.message, stackTrace: err.stack});
             break;
        

         case UNAUTHORIZED:
             res.json({title: 'Authorization Error', message: err.message, stackTrace: err.stack});
             break;


         case FORBIDDEN:
             res.json({title: 'Forbidden Error', message: err.message, stackTrace: err.stack});
             break;
        
        case NOT_FOUND:
             res.json({title: 'Not Found', message: err.message, stackTrace: err.stack});
             break;

        case SERVER_ERROR:
             res.json({title: 'Server', message: err.message, stackTrace: err.stack});
             break;


    }

   
    


};

module.exports = errorHandler