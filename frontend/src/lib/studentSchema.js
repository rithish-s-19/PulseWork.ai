import {z} from "zod";

const clean=(text)=>text.replace(/[<>]/g,"");

const studentSchema=z.object({
    name:z
    .string().min(4,"needs to be minimum 4 characters")
    .max(20,"maximum 20 characters")
    .trim()
    .transform(clean),

    email:z
    .string()
    .transform(clean),

    age:z.coerce
    .number({message:"ENTER VALID AGE NUMBER"})
    .max(80,"YOU ARE TOO OLD TO BE HERE")
    .min(18,"YOU ARE TOO YOUNG TO BE HERE"),
    
    course:z
    .enum(["MERN","C++","PYTHON","JAVA"],"SELECT VALID COURSE"),

})
export default studentSchema;