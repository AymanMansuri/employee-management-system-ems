"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const employeeInfoModel_1 = __importDefault(require("../models/employeeInfoModel"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const jwtToken_1 = __importDefault(require("../utils/jwtToken"));
const loginUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    const employeeExists = yield employeeInfoModel_1.default.findOne({
        email,
    });
    if (!employeeExists) {
        res.status(400).send({ message: "Invalid email or password" });
        throw new Error("User does not exists");
    }
    try {
        const dataPassword = yield bcrypt_1.default.compare(password, employeeExists.password);
        if (!dataPassword) {
            res.status(400);
            throw new Error("Invalid credentials");
        }
        const token = (0, jwtToken_1.default)(employeeExists._id, employeeExists.name, employeeExists.email, employeeExists.role);
        if (!token) {
            res.status(400);
            throw new Error("Token not generated");
        }
        res.status(200).json({ token: token, employeeExists: employeeExists });
    }
    catch (error) {
        res.status(400).send("Invalid email or password");
    }
});
exports.default = loginUser;
