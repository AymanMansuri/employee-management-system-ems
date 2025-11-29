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
exports.deleteProject = exports.editProject = exports.projectDeatils = exports.allProjects = void 0;
const projectModel_1 = __importDefault(require("../models/projectModel"));
const allProjects = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    let { currentPage: pages, currentLimit: limit } = req.query;
    if (pages && limit) {
        const skip = (pages - 1) * limit;
        const projects = yield projectModel_1.default.find({}).skip(skip).limit(limit);
        if (!projects) {
            res.status(400).send("No projects found");
            throw new Error("No projects found");
        }
        res.status(200).json({ projects, pages, limit });
    }
    else {
        const projects = yield projectModel_1.default.find({});
        if (!projects) {
            res.status(400).send("No projects found");
            throw new Error("No projects found");
        }
        res.status(200).json({ projects, pages, limit });
    }
});
exports.allProjects = allProjects;
const projectDeatils = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const project = yield projectModel_1.default.findById(req.params.id);
    if (!project) {
        res.status(400).send("Project not found");
        throw new Error("Project not found");
    }
    res.status(200).json(project);
});
exports.projectDeatils = projectDeatils;
const editProject = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const project = yield projectModel_1.default.findByIdAndUpdate(req.params.id, req.body);
    if (!project) {
        res.status(400).send("Project not found");
        throw new Error("Project not found");
    }
    res.status(200).json({ message: "Project updated successfully" });
});
exports.editProject = editProject;
const deleteProject = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const project = yield projectModel_1.default.findByIdAndDelete(req.params.id);
    if (!project) {
        res.status(400).json({ project, message: "Oops! Something went wrong" });
    }
    res.status(200).send({ project, message: "Project Sucessfully Deleted" });
});
exports.deleteProject = deleteProject;
