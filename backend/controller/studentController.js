import crypto from "node:crypto";
import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

const logStudentChange = (action, student, req) => {
    logger.info(`Student ${action}`, {
        event: `student.${action}`,
        studentId: student._id.toString(),
        ...(req.user?.id ? { actorId: req.user.id } : {})
    });
};

const sanitizeStudent = (studentDoc) => {
    if (!studentDoc) return null;
    const obj = typeof studentDoc.toObject === "function" ? studentDoc.toObject() : { ...studentDoc };
    delete obj.password;
    return obj;
};

const getCookieOptions = (req) => {
    const isHttps =
        process.env.NODE_ENV === "production" ||
        req.secure ||
        req.headers["x-forwarded-proto"] === "https";

    return {
        httpOnly: true,
        secure: isHttps,
        sameSite: isHttps ? "none" : "lax",
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    };
};

// get all students
export const getStudents = async (req, res, next) => {
    try {
        const students = await Student.find().select("-password");
        return res.status(200).json(students);
    } catch (error) {
        return next(error);
    }
};

// get one student
export const getStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id).select("-password");
        if (!student) {
            return res.status(404).json({
                message: "student not found"
            });
        }
        return res.status(200).json({ student });
    } catch (error) {
        return next(error);
    }
};

// add student
export const addStudent = async (req, res, next) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file && req.file.buffer) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const rawPassword = req.body.password
            ? String(req.body.password)
            : crypto.randomBytes(16).toString("hex");

        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: await bcrypt.hash(rawPassword, 10),
            imageurl: imageUrl,
            impagePublicId: imagePublicId
        });

        logStudentChange("added", student, req);
        return res.status(201).json({
            message: "Student created successfully",
            student: sanitizeStudent(student)
        });
    } catch (error) {
        return next(error);
    }
};

// update student
export const updateStudent = async (req, res, next) => {
    try {
        const updates = {};
        if (req.body.name !== undefined) updates.name = req.body.name;
        if (req.body.email !== undefined) updates.email = req.body.email;
        if (req.body.department !== undefined) updates.department = req.body.department;
        if (req.body.age !== undefined) updates.age = Number(req.body.age);
        if (req.body.password) {
            updates.password = await bcrypt.hash(String(req.body.password), 10);
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updates,
            { returnDocument: "after", runValidators: true }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "student not found"
            });
        }

        logStudentChange("updated", student, req);
        return res.status(200).json(student);
    } catch (error) {
        return next(error);
    }
};

// delete student
export const deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({
                message: "student not found"
            });
        }
        logStudentChange("deleted", student, req);
        return res.status(200).json({
            success: true,
            message: "student deleted successfully"
        });
    } catch (error) {
        return next(error);
    }
};

// register student
export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, department, age, password } = req.body || {};
        if (!name || !email || !department || !age || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const hashedPassword = await bcrypt.hash(String(password), 10);
        const student = await Student.create({
            name,
            email,
            department,
            age: Number(age),
            password: hashedPassword,
            role: "admin"
        });

        logStudentChange("added", student, req);
        return res.status(201).json({
            message: "Student registered successfully",
            student: sanitizeStudent(student)
        });
    } catch (error) {
        return next(error);
    }
};

// login student
export const loginStudent = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const student = await Student.findOne({
            email: String(email).trim().toLowerCase()
        }).select("+password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const isMatch = await bcrypt.compare(String(password), student.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: student._id,
                name: student.name,
                role: student.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        const cookieOptions = getCookieOptions(req);
        res.cookie("token", token, cookieOptions);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            student: sanitizeStudent(student)
        });
    } catch (error) {
        return next(error);
    }
};

// logout student
export const logoutStudent = async (req, res) => {
    const cookieOptions = getCookieOptions(req);
    res.clearCookie("token", {
        httpOnly: cookieOptions.httpOnly,
        secure: cookieOptions.secure,
        sameSite: cookieOptions.sameSite
    });
    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};

// check current session without throwing 401 in browser console
export const getSession = async (req, res) => {
    const token = req.cookies?.token;
    if (!token) {
        return res.status(200).json({ authenticated: false, student: null });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const student = await Student.findById(decoded.id)
            .select("name email department age imageurl role");

        if (!student) {
            return res.status(200).json({ authenticated: false, student: null });
        }

        return res.status(200).json({ authenticated: true, student });
    } catch {
        // Clear stale/invalid cookie so it doesn't keep failing socket/auth checks
        const cookieOptions = getCookieOptions(req);
        res.clearCookie("token", {
            httpOnly: cookieOptions.httpOnly,
            secure: cookieOptions.secure,
            sameSite: cookieOptions.sameSite
        });
        return res.status(200).json({ authenticated: false, student: null });
    }
};

// get profile
export const getProfile = async (req, res) => {
    try {
        const student = await Student.findById(req.user.id)
            .select("name email department age imageurl role");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        return res.status(200).json({
            success: true,
            student
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
