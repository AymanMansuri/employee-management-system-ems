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
exports.addProjects = void 0;
const projectModel_1 = __importDefault(require("../models/projectModel"));
const addProjects = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, client, pm, status, duration } = req.body;
    const isProjectExists = yield projectModel_1.default.findOne({ name });
    if (isProjectExists) {
        res.status(400).send("Project already exists");
        throw new Error("Project already exists");
    }
    const newProject = yield projectModel_1.default.create({
        name,
        client,
        pm,
        status,
        duration,
    });
    if (newProject) {
        res.status(201).send({
            _id: newProject._id,
            name: newProject.name,
            client: newProject.client,
            pm: newProject.pm,
            status: newProject.status,
            duration: newProject.duration,
            successMessage: "Project created successfully",
        });
    }
    else {
        res.status(400);
        throw new Error("Invalid project data");
    }
});
exports.addProjects = addProjects;
