const errorMiddleware = async (req, res, next)=>{
    console.log("errorMiddleware");
    next();
}
 
module.exports = errorMiddleware;