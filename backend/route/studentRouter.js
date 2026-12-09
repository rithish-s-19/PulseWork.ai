import express from "express"
import {
    getStudents,
    getStudent,
    addStudent,
    deleteStudent,
    updateStudent,
    registerStudent,
    loginStudent

} from '../controller/studentController.js';

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { getProfile } from "../controller/studentController.js";
import roleMiddleware from "../middleware/roleMiddleware.js";


const router=  express.Router();

router.post("/login",loginStudent);
router.get("/profile",authMiddleware,getProfile);

router.get('/',authMiddleware,roleMiddleware("admin","student"),getStudents)
// router.post("/",upload.single("file"),(req,res,next)=>{
//     const body = req.body || {};
//     const studentFields = ["name","email","department","age"];
//     const includesStudentData = studentFields.some((field)=>
//         Object.prototype.hasOwnProperty.call(body,field)
//     );

//     if(req.file && !includesStudentData){
//         const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${encodeURIComponent(req.file.filename)}`;
//         return res.status(201).json({
//             success: true,
//             message: "Image uploaded successfully",
//             filename: req.file.filename,
//             imageUrl,
//         });
//     }

//     next();
// },validateSchema,addStudent)



router.post('/',authMiddleware,roleMiddleware("admin","student"),addStudent)
router.post("/register",registerStudent)
router.post("/login",loginStudent)
router.get('/:id',getStudent)
router.put('/:id',authMiddleware,roleMiddleware("admin"),updateStudent)
router.delete('/:id',authMiddleware,roleMiddleware("admin"),deleteStudent)

export default router;