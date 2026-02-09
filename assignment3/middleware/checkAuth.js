const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.js');

const userRole = (req, res, next) => {
    const token = (req.headers.authorization || '').replace(/Bearer\s?/, '');
    
    if (token) {
        try {
            const decoded = jwt.verify(token, 'secret123')
            req.userId = decoded._id;

            next();
        } catch (err) {
            return res.status(403).json({
                message: 'No access'
            }); 
        }
    } else {
        return res.status(403).json({
            message: 'No access'
        });
    }
}

const adminRole = async (req, res, next) => {
    const token = (req.headers.authorization || '').replace(/Bearer\s?/, '');
    
    if (token) {
        try {
            const decoded = jwt.verify(token, 'secret123')
            req.userId = decoded._id;

            const user = await UserModel.findById(decoded._id) 
            if (user.role === 'admin') {
                next();
            }   

            else {
                return res.status(403).json({
                    message: 'No access'
                }); 
            }
        } catch (err) {
            return res.status(403).json({
                message: 'No access'
            }); 
        }
    } else {
        return res.status(403).json({
            message: 'No access'
        });
    }
}

module.exports = {
    userRole,
    adminRole,
};