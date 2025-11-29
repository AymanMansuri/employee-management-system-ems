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
exports.createNotice = exports.getNotice = void 0;
const noticeModel_1 = __importDefault(require("../models/noticeModel"));
const getNotice = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const notice = yield noticeModel_1.default.find({});
        res.status(200).json(notice);
    }
    catch (error) {
        res.status(404).json({ message: error.message });
    }
});
exports.getNotice = getNotice;
const createNotice = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const notice = req.body;
    const newNotice = new noticeModel_1.default(notice);
    try {
        yield newNotice.save();
        res.status(201).json(newNotice);
    }
    catch (error) {
        res.status(409).json({ message: error.message });
    }
});
exports.createNotice = createNotice;
