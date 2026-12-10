import express from "express";
import {
    getStudents,
    getStudent,
    addStudent,
    deleteStudent,
    updateStudent,
    registerStudent,
    loginStudent,
    logoutStudent,
    getSession,
    getProfile
} from "../controller/studentController.js";

import validateSchema from "../middleware/validateSchema.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import authRateLimiter from "../middleware/authRateLimiter.js";

const router = express.Router();

router.post("/register", authRateLimiter, registerStudent);
router.post("/login", authRateLimiter, loginStudent);
router.post("/logout", logoutStudent);
router.get("/session", getSession);
router.get("/profile", authMiddleware, getProfile);

router.get("/", authMiddleware, roleMiddleware("admin", "student"), getStudents);
router.post("/", authMiddleware, roleMiddleware("admin", "student"), validateSchema, addStudent);
router.get("/:id", authMiddleware, roleMiddleware("admin", "student"), getStudent);
router.put("/:id", authMiddleware, roleMiddleware("admin"), validateSchema, updateStudent);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteStudent);

export default router;