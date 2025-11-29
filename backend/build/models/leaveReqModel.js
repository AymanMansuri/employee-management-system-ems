"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const leaveReqSchema = new mongoose_1.default.Schema({
    leaveRequestDate: {
        type: Array,
        required: true,
    },
    leaveType: {
        type: String,
        required: true,
    },
    leaveReason: {
        type: String,
    },
    leaveStatus: {
        type: String,
        required: true,
        default: "Pending",
    },
    employee: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Employee",
        required: true,
    },
    resolvedBy: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Employee",
    },
});
const LeaveReq = mongoose_1.default.model("LeaveReq", leaveReqSchema);
exports.default = LeaveReq;
