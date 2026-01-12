const { count } = require("node:console");

const UserRateMap = new Map();

const LIMIT = 5;
const WINDOW_MS = 60 * 1000;
// we can use wrapper function
const rateLimitter = async (req, res, next) => {
  try {
      const ip = req.ip;
      const currentTime = Date.now();
      const userdata = UserRateMap.get(ip);
      if (!userdata) {
          UserRateMap.set(ip, {
              count: 1,
              startTime: currentTime,
          });
           return next();
         
      }
          if (currentTime - userdata.startTime > WINDOW_MS) { 
               UserRateMap.set(ip, {
                 count: 1,
                 startTime: currentTime,
               });
          }
      
   
  if (userdata.count >= LIMIT) {
    return res.status(429).json({
      message: "Too many requests. Please try again later.",
    });
  }

  userdata.count += 1;
  UserRateMap.set(ip, userdata);

  next();




  } catch (error) {
    console.log(error);
  }
};


module.exports = rateLimitter;