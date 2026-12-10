import jwt from "jsonwebtoken";
import request from "supertest";
import app from "../app.js";
import Student from "../model/Student.js";
import { clearTestDB, closeTestDB, connectTestDB } from "./setup.js";

process.env.JWT_SECRET = "test-jwt-secret";

const adminCookie = `token=${jwt.sign(
    { id: "test-admin", role: "admin" },
    process.env.JWT_SECRET
)}`;

beforeAll(async () => {
    await connectTestDB();
}, 60_000);

beforeEach(async () => {
    await clearTestDB();
}, 30_000);

afterAll(async () => {
    await closeTestDB();
}, 60_000);

describe("Student API", () => {
    test("GET students returns the list for an admin", async () => {
        const response = await request(app)
            .get("/api/students")
            .set("Cookie", adminCookie);

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual([]);
    });

    test("POST register creates a student", async () => {
        const response = await request(app)
            .post("/api/students/register")
            .send({
                name: "Test Student",
                email: "student@example.com",
                department: "CSBS",
                age: 20,
                password: "password123"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student registered successfully");
        expect(response.body.student.email).toBe("student@example.com");
    });

    test("PUT student updates a student for an admin", async () => {
        const student = await Student.create({
            name: "Test Student",
            email: "student@example.com",
            department: "CSBS",
            age: 20,
            password: "password123"
        });

        const response = await request(app)
            .put(`/api/students/${student._id}`)
            .set("Cookie", adminCookie)
            .send({
                name: "Updated Student",
                email: "updated@example.com",
                department: "ECE",
                age: 22
            });

        expect(response.statusCode).toBe(200);
        const updatedStudent = await Student.findById(student._id);
        expect(updatedStudent.name).toBe("Updated Student");
        expect(updatedStudent.email).toBe("updated@example.com");
    });

    test("POST, GET by id, and DELETE student work end-to-end", async () => {
        const createRes = await request(app)
            .post("/api/students")
            .set("Cookie", adminCookie)
            .send({
                name: "Alice",
                email: "alice@example.com",
                department: "CSE",
                age: 21
            });

        expect(createRes.statusCode).toBe(201);
        const createdId = createRes.body.student._id;
        expect(createRes.body.student.password).toBeUndefined();

        const getRes = await request(app)
            .get(`/api/students/${createdId}`)
            .set("Cookie", adminCookie);

        expect(getRes.statusCode).toBe(200);
        expect(getRes.body.student.email).toBe("alice@example.com");

        const deleteRes = await request(app)
            .delete(`/api/students/${createdId}`)
            .set("Cookie", adminCookie);

        expect(deleteRes.statusCode).toBe(200);

        const missingRes = await request(app)
            .get(`/api/students/${createdId}`)
            .set("Cookie", adminCookie);

        expect(missingRes.statusCode).toBe(404);
    });

    test("POST login, GET profile, and POST logout work with cookies", async () => {
        await request(app)
            .post("/api/students/register")
            .send({
                name: "Login User",
                email: "loginuser@example.com",
                department: "IT",
                age: 22,
                password: "secret123"
            });

        const loginRes = await request(app)
            .post("/api/students/login")
            .send({
                email: "loginuser@example.com",
                password: "secret123"
            });

        expect(loginRes.statusCode).toBe(200);
        expect(loginRes.body.success).toBe(true);
        const setCookie = loginRes.headers["set-cookie"];
        expect(setCookie).toBeDefined();

        const profileRes = await request(app)
            .get("/api/students/profile")
            .set("Cookie", setCookie);

        expect(profileRes.statusCode).toBe(200);
        expect(profileRes.body.student.email).toBe("loginuser@example.com");

        const logoutRes = await request(app)
            .post("/api/students/logout")
            .set("Cookie", setCookie);

        expect(logoutRes.statusCode).toBe(200);
        expect(logoutRes.body.success).toBe(true);
    });

    test("GET session returns authenticated:false without 401 when unauthenticated", async () => {
        const res = await request(app).get("/api/students/session");
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ authenticated: false, student: null });
    });

    test("Registered student is not auto-added to students list and cannot delete others", async () => {
        // 1. Register as a normal student
        const regRes = await request(app)
            .post("/api/students/register")
            .send({
                name: "Normal Student",
                email: "normal@example.com",
                department: "CSE",
                age: 20,
                password: "password123"
            });
        expect(regRes.statusCode).toBe(201);
        expect(regRes.body.student.role).toBe("student");

        // 2. Login as that student
        const loginRes = await request(app)
            .post("/api/students/login")
            .send({ email: "normal@example.com", password: "password123" });
        const studentCookie = loginRes.headers["set-cookie"];

        // 3. Students list is still empty (not auto-added)
        const listRes = await request(app)
            .get("/api/students")
            .set("Cookie", studentCookie);
        expect(listRes.statusCode).toBe(200);
        expect(listRes.body).toEqual([]);

        // 4. Student can add themselves (or another student) after login
        const addRes = await request(app)
            .post("/api/students")
            .set("Cookie", studentCookie)
            .send({
                name: "Normal Student",
                email: "normal@example.com",
                department: "CSE",
                age: 20
            });
        expect(addRes.statusCode).toBe(201);
        const studentId = addRes.body.student._id;

        // 5. Student CANNOT delete students (403 Access Denied)
        const delByStudent = await request(app)
            .delete(`/api/students/${studentId}`)
            .set("Cookie", studentCookie);
        expect(delByStudent.statusCode).toBe(403);

        // 6. Admin CAN delete students (200)
        const delByAdmin = await request(app)
            .delete(`/api/students/${studentId}`)
            .set("Cookie", adminCookie);
        expect(delByAdmin.statusCode).toBe(200);
    });
});
