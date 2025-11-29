"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const projectsSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: true,
    },
    client: {
        type: String,
        required: true,
    },
    pm: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
    },
    duration: {
        type: Array,
        required: true,
    },
}, {
    timestamps: true,
});
const Projects = mongoose_1.default.model("Projects", projectsSchema);
exports.default = Projects;
