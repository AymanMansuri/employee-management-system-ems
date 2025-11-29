"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const addEmployee_controllers_1 = require("../controllers/addEmployee.controllers");
const auth_1 = __importDefault(require("../middlewires/auth"));
const admin_1 = __importDefault(require("../middlewires/admin"));
const router = express_1.default.Router();
router.route("/").post(auth_1.default, admin_1.default, addEmployee_controllers_1.addEmployeeInfo);
exports.default = router;
