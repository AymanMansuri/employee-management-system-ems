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
exports.deleteEmployeeInfo = exports.editEmployeeInfo = exports.employeeInfo = exports.allEmployeeInfo = void 0;
const employeeInfoModel_1 = __importDefault(require("../models/employeeInfoModel"));
const allEmployeeInfo = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const users = yield employeeInfoModel_1.default.find({});
    if (!users) {
        res.status(400).send({ message: "No users found" });
        throw new Error("No users found");
    }
    res.status(200).json(users);
});
exports.allEmployeeInfo = allEmployeeInfo;
const employeeInfo = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield employeeInfoModel_1.default.findById(req.params.id);
    if (!user) {
        res.status(400).send({ message: "User not found" });
        throw new Error("User not found");
    }
    res.status(200).json(user);
});
exports.employeeInfo = employeeInfo;
const editEmployeeInfo = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield employeeInfoModel_1.default.findByIdAndUpdate(req.params.id, req.body);
    if (!user) {
        res.status(400).send({ message: "User not found" });
        throw new Error("User not found");
    }
    res.status(200).json({ message: "User updated successfully" });
});
exports.editEmployeeInfo = editEmployeeInfo;
const deleteEmployeeInfo = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield employeeInfoModel_1.default.findByIdAndDelete(req.params.id);
    if (!user) {
        res.status(400).json({ user, message: "Oops! Something went wrong" });
    }
    res.status(200).send({ user, message: "User Sucessfully Deleted" });
});
exports.deleteEmployeeInfo = deleteEmployeeInfo;
