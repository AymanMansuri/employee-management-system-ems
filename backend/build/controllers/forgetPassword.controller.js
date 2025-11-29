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
exports.postRestPassword = exports.getRestPassword = exports.postForgetPassword = void 0;
const employeeInfoModel_1 = __importDefault(require("../models/employeeInfoModel"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const postForgetPassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email } = req.body;
    const employeeExists = yield employeeInfoModel_1.default.findOne({ email });
    if (!employeeExists) {
        res.status(400);
        throw new Error("User not exists");
    }
    const screct = process.env.JWT_KEY + employeeExists.password;
    const token = jsonwebtoken_1.default.sign({ _id: employeeExists._id, email: employeeExists.email }, screct, {
        expiresIn: "15m",
    });
    const link = `http://localhost:3000/resetPassword/${employeeExists._id}/${token}`;
    const client = nodemailer_1.default.createTransport({
        service: "Gmail",
        auth: {
            user: "test.development1001@gmail.com",
            pass: "mtvzvtgpowpqsrou",
        },
    });
    client.sendMail({
        from: "resetPassword@abccompany.com",
        to: "aymanmansuri12@gmail.com",
        subject: "Reset Password",
        text: `
    Hello ${employeeExists.name},
    Please click on the link to reset your password: ${link}
    Regards,
    ABC Company
    `,
    });
    res.status(200).json({ link });
});
exports.postForgetPassword = postForgetPassword;
const getRestPassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id, token } = req.params;
    // res.send(req.params);
    const employeeExists = yield employeeInfoModel_1.default.findById(id);
    if (!employeeExists) {
        res.status(400);
        throw new Error("User not exists");
    }
    const screct = process.env.JWT_KEY + employeeExists.password;
    try {
        const decoded = jsonwebtoken_1.default.verify(token, screct);
        res.status(200).json({ decoded });
    }
    catch (error) {
        res.status(400).json({ error });
    }
});
exports.getRestPassword = getRestPassword;
const postRestPassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id, email, password } = req.body;
    const employeeExists = yield employeeInfoModel_1.default.findById(id);
    if (!employeeExists) {
        res.status(400);
        throw new Error("User not exists");
    }
    const salt = yield bcrypt_1.default.genSalt(10);
    const hash = yield bcrypt_1.default.hash(password, salt);
    employeeExists.password = hash;
    yield employeeExists.save();
    res.status(200).json({ message: "Password updated successfully" });
});
exports.postRestPassword = postRestPassword;
