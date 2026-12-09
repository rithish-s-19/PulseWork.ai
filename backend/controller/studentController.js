import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import {uploadToCloudinary} from "../utils/uploadToCloudinary.js";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

const logStudentChange = (action, student, req) => {
    logger.info(`Student ${action}`, {
        event: `student.${action}`,
        studentId: student._id.toString(),
        ...(req.user?.id ? { actorId: req.user.id } : {})
    });
};



//get all students
export const getStudents=async(req,res)=>{
    try{
    const students=await Student.find();
    res.status(200).json(students);
    }catch(error){
        res.status(500).json(error.message)
    }
}


//get one student
export const getStudent=async(req,res)=>{
    const student =await Student.findById(req.params.id);
    if(!student){
        res.status(404).json({
            "message":"student not found",
        })
    }
    res.status(200).json({student});
}

//add student
export const addStudent = async (req, res, next) => {
   try{
        let imageUrl = '';
        let imagePublicId = '';
        if(req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;}
        else{return res.status(400).json({message:"No file uploaded"})}
        const student = await Student.create({
                name: req.body.name,
                email: req.body.email,
                department: req.body.department,
                age: req.body.age,
                password: await bcrypt.hash(req.body.password, 10),
                imageurl: imageUrl,
                impagePublicId: imagePublicId})
        logStudentChange("added", student, req);
        res.status(201).json({message:"Student created successfully",student})
    }catch(error){next(error)}
}


//update student
export const updateStudent=async(req,res)=>{
    const student=await Student.findByIdAndUpdate(req.params.id,req.body);
    if(!student){
        return res.status(404).json({
            "message":"student not found",
        })
    }

    logStudentChange("updated", student, req);
    res.status(201).json(student);
}

//delete student
export const deleteStudent=async(req,res)=>{
    const student=await Student.findByIdAndDelete(req.params.id);
    if(!student){
        return res.status(404).json({
            "message":"student not found",
        })
    }
    logStudentChange("deleted", student, req);
    res.status(200).json({
        "message":"student deleted successfully"
    })
}

//register student
export const registerStudent = async (req, res, next) => {
    try {const hashedPassword = await bcrypt.hash(req.body.password, 10);
         const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            role: "admin"});
        logStudentChange("added", student, req);
        res.status(201).json({ message: "Student registered successfully", student });
    } catch (error) {
        next(error);
    }
};

//login student
export const loginStudent = async (req, res) => {
  try {
    const student = await Student.findOne({
      email: req.body.email,
    }).select("+password");

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    //password comparison
    const isMatch = await bcrypt.compare(req.body.password, student.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }
//create jwt token
    const token = jwt.sign(
      { id: student._id,
      name: student.name ,
      role: student.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    //stores token in httpOnly cookie
    res.clearCookie("token", { path: "/api/students" });
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    res.json({
      success: true,
      message: "Login successful",
    });
  } catch (error) {
    console.log("Login error:", error.response?.data);
    alert(error.response?.data?.message || "Login failed");
  }
};

//get profile
export const getProfile =async (req,res)=>{
    try{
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
    }catch(error){
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}
