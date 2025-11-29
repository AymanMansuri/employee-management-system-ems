"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const notice_controller_1 = require("../controllers/notice.controller");
const auth_1 = __importDefault(require("../middlewires/auth"));
const admin_1 = __importDefault(require("../middlewires/admin"));
const router = express_1.default.Router();
router.route("/").get(notice_controller_1.getNotice).post(auth_1.default, admin_1.default, notice_controller_1.createNotice);
exports.default = router;
