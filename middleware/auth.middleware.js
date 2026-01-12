const express = require('express')
const logger=require('../utils/logger');
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;


const authMiddleware = async (req, res, next) => { 
    logger.info(`${req.method} ${req.originalUrl}`);
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "Token missing" });
    }
    const token = authHeader.split(" ")[1];
    const decode = jwt.verify(token, secret);
    req.userId = decode.userId;
    next();

}

module.exports = authMiddleware;