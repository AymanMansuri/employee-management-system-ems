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
exports.addEmployeeInfo = void 0;
const employeeInfoModel_1 = __importDefault(require("../models/employeeInfoModel"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const addEmployeeInfo = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, email, password, role, phone, address, salary, image, designation, employeeStatus, joingDate, projectName, responsiblity, status, bonus, totalLeave, recentLeave, } = req.body;
    const employeeExists = yield employeeInfoModel_1.default.findOne({ email });
    if (employeeExists) {
        res.status(400);
        throw new Error("User already exists");
    }
    const pass = password;
    const salt = yield bcrypt_1.default.genSalt(10);
    const hash = yield bcrypt_1.default.hash(pass, salt);
    const newEmpolyee = yield employeeInfoModel_1.default.create({
        name,
        email,
        password: hash,
        role,
        phone,
        address,
        salary,
        image,
        designation,
        employeeStatus,
        joingDate,
        currentProjects: {
            projectName,
            responsiblity,
            status,
        },
        professionalInfo: {
            bonus,
            totalLeave,
            recentLeave,
        },
    });
    if (newEmpolyee) {
        res
            .status(201)
            .send({ newEmpolyee, message: "Employee added successfully" });
    }
    else {
        res.status(400).send("Invalid employee data");
        throw new Error("Invalid employee data");
    }
});
exports.addEmployeeInfo = addEmployeeInfo;
