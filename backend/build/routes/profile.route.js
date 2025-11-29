"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const profile_controllers_1 = require("../controllers/profile.controllers");
const auth_1 = __importDefault(require("../middlewires/auth"));
const router = express_1.default.Router();
router.route("/").get(auth_1.default, profile_controllers_1.employeeProfile);
router.route("/changePassword").put(auth_1.default, profile_controllers_1.changeEmployeePassword);
router.route("/edit").put(auth_1.default, profile_controllers_1.updateEmployeeProfile);
exports.default = router;
