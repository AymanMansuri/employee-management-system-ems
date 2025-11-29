"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const projects_controller_1 = require("../controllers/projects.controller");
const auth_1 = __importDefault(require("../middlewires/auth"));
const admin_1 = __importDefault(require("../middlewires/admin"));
const router = express_1.default.Router();
router.route("/").get(projects_controller_1.allProjects);
router
    .route("/:id")
    .get(projects_controller_1.projectDeatils)
    .delete(auth_1.default, admin_1.default, projects_controller_1.deleteProject)
    .put(auth_1.default, admin_1.default, projects_controller_1.editProject);
// router.route("/edit/:id").put(auth, admin, editProject);
// router.route("/delete/:id").delete(auth, admin, deleteProject);
exports.default = router;
