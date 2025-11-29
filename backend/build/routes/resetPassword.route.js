"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const forgetPassword_controller_1 = require("../controllers/forgetPassword.controller");
const router = express_1.default.Router();
router.route("/:id/:token").get(forgetPassword_controller_1.getRestPassword);
router.route("/newPassword").put(forgetPassword_controller_1.postRestPassword);
exports.default = router;
