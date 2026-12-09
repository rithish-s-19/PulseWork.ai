import axios from "axios";

const API_URL='${import meta.env.VITE_API_URL}/api/students'; // Replace with your backend URL

// Get all students
 export const getStudents = async () => {
    const response = await axios.get(API_URL);
    return response.data;
 };

// Add a new student
 export const addStudent = async (student) => {
    const response = await axios.post(API_URL, student);
    return response.data;
 };

// Update a student
 export const updateStudent = async (id, student) => {
    const response = await axios.put(`${API_URL}/${id}`, student);
    return response.data;
 };

// Delete a student
 export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
 };

 //register student
 export const registerStudent = async (student) => {
   try {
     const response = await axios.post(`${API_URL}/register`, student);
     return response.data;
   } catch (error) {
     throw new Error("cannot register student")
     
   }
};

//login student
export const loginStudent=async(data)=>{
    try{const response=await axios.post(`${API_URL}/login`,data,{withCredentials:true})
        return response.data}
    catch(error) {throw new Error("Cannot login student")}}


//get student profile
export const getProfile=async()=>{
   const response=await axios.get(`${API_URL}/profile`,{withCredentials:true})
   return response.data
}

//logout student
export const logoutStudent=async()=>{
   const response=await axios.post(`${API_URL}/logout`,{withCredentials:true})
}







