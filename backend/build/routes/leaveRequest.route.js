"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const leaveRequest_controllers_1 = require("../controllers/leaveRequest.controllers");
const auth_1 = __importDefault(require("../middlewires/auth"));
const admin_1 = __importDefault(require("../middlewires/admin"));
const router = express_1.default.Router();
router.route("/").post(auth_1.default, leaveRequest_controllers_1.addLeaveRequest);
router.route("/").get(auth_1.default, leaveRequest_controllers_1.getLeaveRequests);
router.route("/resolve/:id").put(auth_1.default, admin_1.default, leaveRequest_controllers_1.resolveLeaveRequest);
exports.default = router;
