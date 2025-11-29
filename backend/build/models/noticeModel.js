"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const noticeSchema = new mongoose_1.default.Schema({
    email: {
        type: String,
    },
    noticeTitle: {
        type: String,
        required: true,
    },
    noticeBody: {
        type: String,
    },
    noticeDate: {
        type: Date,
        default: Date.now,
    },
    noticeFile: {
        type: String,
    },
});
const Notice = mongoose_1.default.model("Notice", noticeSchema);
exports.default = Notice;
