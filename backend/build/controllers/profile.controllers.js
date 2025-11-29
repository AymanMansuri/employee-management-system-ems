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
exports.updateEmployeeProfile = exports.changeEmployeePassword = exports.employeeProfile = void 0;
const employeeInfoModel_1 = __importDefault(require("../models/employeeInfoModel"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const employeeProfile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield employeeInfoModel_1.default.findById(req.userInfo.id);
    if (!user) {
        res.status(400).send({ message: "User not found" });
        throw new Error("User not found");
    }
    res.status(200).json(user);
});
exports.employeeProfile = employeeProfile;
const updateEmployeeProfile = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // const { name, address, image } = req.body;
    const user = yield employeeInfoModel_1.default.findByIdAndUpdate(req.userInfo.id, req.body);
    if (!user) {
        res.status(400).send({ message: "User not found" });
        throw new Error("User not found");
    }
    res.status(200).json({ message: "Profile updated successfully" });
});
exports.updateEmployeeProfile = updateEmployeeProfile;
const changeEmployeePassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const updatePassword = req.body.password;
    if (!updatePassword) {
        res.status(400).send({
            message: "Ops! Something worng. Please contact with admin",
        });
    }
    const user = yield employeeInfoModel_1.default.findById(req.userInfo.id);
    if (!user) {
        res.status(400).send({ message: "User not found" });
        throw new Error("User not found");
    }
    const salt = yield bcrypt_1.default.genSalt(10);
    const hash = yield bcrypt_1.default.hash(updatePassword, salt);
    user.password = hash;
    yield user.save();
    res.status(200).json({ message: "Password updated successfully" });
});
exports.changeEmployeePassword = changeEmployeePassword;
