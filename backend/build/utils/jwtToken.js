"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const generatedToken = (id, name, email, role) => {
    const token = jsonwebtoken_1.default.sign({ id, name, email, role }, process.env.JWT_KEY, { expiresIn: "2h" });
    return token;
};
exports.default = generatedToken;
