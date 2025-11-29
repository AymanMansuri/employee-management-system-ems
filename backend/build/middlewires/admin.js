"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const admin = (req, res, next) => {
    if (req.userInfo.role === "admin") {
        next();
    }
    else {
        res.status(403).send("Contact admin for access");
    }
};
exports.default = admin;
