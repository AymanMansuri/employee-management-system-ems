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
exports.getLeaveRequests = exports.resolveLeaveRequest = exports.addLeaveRequest = void 0;
const leaveReqModel_1 = __importDefault(require("../models/leaveReqModel"));
const addLeaveRequest = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { leaveRequestDate, leaveType, leaveReason, employee } = req.body;
    const newLeaveReq = yield leaveReqModel_1.default.create({
        leaveRequestDate,
        leaveType,
        leaveReason,
        employee: employee,
    });
    if (newLeaveReq) {
        res.status(201).json(newLeaveReq);
    }
    else {
        res.status(400);
        throw new Error("Invalid leave request data");
    }
});
exports.addLeaveRequest = addLeaveRequest;
const resolveLeaveRequest = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { leaveStatus, resolvedBy } = req.body;
    const leaveReq = yield leaveReqModel_1.default.findById(req.params.id);
    if (leaveReq) {
        leaveReq.leaveStatus = leaveStatus;
        leaveReq.resolvedBy = resolvedBy;
        const updatedLeaveReq = yield leaveReq.save();
        res.json(updatedLeaveReq);
    }
    else {
        res.status(404);
        throw new Error("Leave request not found");
    }
});
exports.resolveLeaveRequest = resolveLeaveRequest;
const getLeaveRequests = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const leaveRequests = yield leaveReqModel_1.default.find({}).populate("employee");
    res.json(leaveRequests);
});
exports.getLeaveRequests = getLeaveRequests;
