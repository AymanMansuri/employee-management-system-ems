"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const employeeInfo_contollers_1 = require("../controllers/employeeInfo.contollers");
const auth_1 = __importDefault(require("../middlewires/auth"));
const admin_1 = __importDefault(require("../middlewires/admin"));
const router = express_1.default.Router();
router.route("/").get(auth_1.default, admin_1.default, employeeInfo_contollers_1.allEmployeeInfo);
router
    .route("/:id")
    .get(auth_1.default, admin_1.default, employeeInfo_contollers_1.employeeInfo)
    .put(auth_1.default, admin_1.default, employeeInfo_contollers_1.editEmployeeInfo)
    .delete(auth_1.default, admin_1.default, employeeInfo_contollers_1.deleteEmployeeInfo);
exports.default = router;
