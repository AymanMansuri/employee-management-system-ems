"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const socket_io_1 = require("socket.io");
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const config_1 = __importDefault(require("./config/config"));
const addEmployee_route_1 = __importDefault(require("./routes/addEmployee.route"));
const login_route_1 = __importDefault(require("./routes/login.route"));
const employeeInfo_route_1 = __importDefault(require("./routes/employeeInfo.route"));
const addProject_route_1 = __importDefault(require("./routes/addProject.route"));
const projects_route_1 = __importDefault(require("./routes/projects.route"));
const profile_route_1 = __importDefault(require("./routes/profile.route"));
const forgetPassword_route_1 = __importDefault(require("./routes/forgetPassword.route"));
const resetPassword_route_1 = __importDefault(require("./routes/resetPassword.route"));
const error_1 = require("./middlewires/error");
const imageUpload_route_1 = __importDefault(require("./routes/imageUpload.route"));
const leaveRequest_route_1 = __importDefault(require("./routes/leaveRequest.route"));
const noticeFileUploads_route_1 = __importDefault(require("./routes/noticeFileUploads.route"));
const notice_route_1 = __importDefault(require("./routes/notice.route"));
dotenv_1.default.config();
(0, config_1.default)();
const dirname = path_1.default.resolve();
const app = (0, express_1.default)();
const allowedOrigins = ["http://localhost:3000", "http://localhost:3001"];
const options = {
    origin: allowedOrigins,
};
app.use((0, cors_1.default)({
    origin: "http://localhost:3000",
    methods: "GET,POST,PUT,DELETE,PATCH,OPTIONS",
    allowedHeaders: "Content-Type, Authorization",
    credentials: true, // Allow credentials (cookies, authentication)
}));
// Enable pre-flight requests for all routes
app.options("*", (0, cors_1.default)());
app.use((0, cors_1.default)(options));
app.use(express_1.default.json());
app.use("/api/v1/addemployee", addEmployee_route_1.default);
app.use("/api/v1/login", login_route_1.default);
app.use("/api/v1/employee", employeeInfo_route_1.default);
app.use("/api/v1/addprojects", addProject_route_1.default);
app.use("/api/v1/projects", projects_route_1.default);
app.use("/api/v1/profile", profile_route_1.default);
app.use("/api/v1/uploads", imageUpload_route_1.default);
app.use("/api/v1/forgetPassword", forgetPassword_route_1.default);
app.use("/api/v1/resetPassword", resetPassword_route_1.default);
app.use("/api/v1/leaveRequest", leaveRequest_route_1.default);
app.use("/api/v1/noticeFileUploads", noticeFileUploads_route_1.default);
app.use("/api/v1/notice", notice_route_1.default);
app.use("/uploads", express_1.default.static(path_1.default.join(dirname, "/uploads")));
app.use("/noticeFileUploads", express_1.default.static(path_1.default.join(dirname, "/noticeFileUploads")));
app.use(error_1.notFound);
var server = app.listen(process.env.PORT || 3001, () => console.log(`Listening on port ${process.env.PORT}`));
const io = new socket_io_1.Server(server, {
    cors: {
        origin: ["http://localhost:3000", "http://localhost:3001"],
    },
});
let onlineUsers = [];
const addNewUser = (username, socketId) => {
    if (onlineUsers.length === 0) {
        onlineUsers.push({ username, socketId });
    }
    if (onlineUsers.length > 0) {
        onlineUsers = onlineUsers.filter((user) => user.username !== username);
        onlineUsers.push({ username, socketId });
    }
    console.log("onilne users connected with eachother", onlineUsers);
};
const getUser = (username) => {
    return onlineUsers.find((user) => user.username === username);
};
io.on("connection", (socket) => {
    console.log("a user connected");
    console.log(socket.id);
    socket.on("newUser", (username) => {
        console.log("username", username);
        console.log("socketId", socket.id);
        addNewUser(username, socket.id);
    });
    socket.on("sendNotification", ({ senderName, receiverName, action }) => {
        console.log("senderName", senderName, "receiverName", receiverName);
        const receiver = getUser(receiverName);
        io.to(receiver === null || receiver === void 0 ? void 0 : receiver.socketId).emit("getNotification", {
            senderName,
            action,
        });
    });
    socket.on("disconnect", () => {
        console.log("user disconnected", socket.id);
        onlineUsers = onlineUsers.filter((user) => user.socketId !== socket.id);
    });
});
