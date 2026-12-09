import React, { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from '../services/StudentApi';

function Student() {
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    age: ""
  });
  const [editId, setEditId] = useState(null);

  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }

  };
  
  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const studentData = {
        ...formData,
        age:Number(formData.age) // Convert age to number

      };

      if(editId) {
        await updateStudent(editId, studentData);
        alert("Student updated successfully");
      } else {
        await addStudent(studentData);
        alert("Student added successfully");
      }
      setFormData({ name: "", email: "", department: "", age: "" });
      setEditId(null);

      fetchStudents();
    }catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
  }
};

  const handleEdit=(student)=>{
    setFormData({ name: student.name, email: student.email, department: student.department, age: student.age });
    setEditId(student.id);
  };

  const handleCancel =()=>{
    setEditId(null);
    setFormData({ name: "", email: "", department: "", age: "" });
  };

  const handleDelete = async (id) => {
    try{
      await deleteStudent(id);
      alert("Student deleted successfully");
      fetchStudents();
    }catch(error){
      console.log(error);
      alert("Error Deleting Student");
    }
  }





  return (
    <div className="container mx-auto p-4">

    <h1>Student Management System</h1>
    <h2>
      {editId ? "Edit Student" : "Add Student"}
    </h2>

    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        name="name"
        placeholder="Enter name"
        value={formData.name}
        onChange={handleChange}
        required
        className="border p-2 m-2"
      />
      <br></br>
      <input
        type="email"
        name="email"
        placeholder="Enter email"
        value={formData.email}
        onChange={handleChange}
        required
        className="border p-2 m-2"
      />
      <br></br>
      <input
        type="text"
        name="department"
        placeholder="Enter department"
        value={formData.department}
        onChange={handleChange}
        required
        className="border p-2 m-2"
      />
      <br></br>
      <input
        type="number"
        name="age"
        placeholder="Enter age"
        value={formData.age}
        onChange={handleChange}
        min="18"
        max="50"
        required
        className="border p-2 m-2"
      />
<br></br>

<button type="submit" onSubmit={handleSubmit} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        {editId ? "Update Student" : "Add Student"}
</button>

{editId && (
          <button type="button" onClick={handleCancel}>Cancel

            </button>
)}


    </form>

    <hr/>

    <h2>Student List</h2>
    <table className="table-auto border-collapse border border-gray-400">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>{student.age}</td>
              <td>
                <button onClick={() => handleEdit(student)} className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded">
                  Edit
                </button>
                <button onClick={() => handleDelete(student.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))
        }
      </tbody>

    </table>

    </div>
  );
}
export default Student;





//const allowedDomains = 'https://jsonplaceholder.typicode.com';

// const api = axios.create({
//   baseURL: allowedDomains,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// api.interceptors.request.use((config) => {
//   const url = new URL(config.url, config.baseURL);

//   if (url.origin !== allowedDomains) {
//     throw new Error('Request to unallowed domain');
//   }

//   return config;
// });

// export const Student = () => {

//   const [students, setStudents] = useState([]);
//   const [name, setname] = useState("");
//   const [email, setemail] = useState("");
//   const [id, setid] = useState("");

  

//   // Update student
//   const updatestudent = async (id) => {
//     try {
//       const response = await api.put(`/users/${id}`, {

//         name: name,
//         email: email,

//       });

//       setStudents(students.map((student) =>
//         student.id === Number(id)
//           ? response.data
//           : student
//       ));

//       setid("");
//       setname("");
//       setemail("");

//     } catch (error) {
//       console.error("Error updating student:", error);
//     }
//   };

//   // Get students
//   const getstudents = async () => {
//     try {
//       const response = await api.get("/users");
//       setStudents(response.data);
//     } catch (error) {
//       console.error("Error fetching students:", error);
//     }
//   };

//   // Add students
//   const addstudents = async () => {
//     try {
//       const response = await api.post("/users", {
//         name: name,
//         email: email
//       });

//       setStudents([...students, response.data]);

//       setid("");
//       setname("");
//       setemail("");

//     } catch (error) {
//       console.error("Error adding student:", error);
//     }
//   };

//  return (
//     <div className="m-4 max-w-3xl rounded-xl border border-gray-200 bg-white p-8 text-left shadow-sm">
//       <p>Students data</p>
//       <br/>

//       <button onClick={getstudents} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
//         Get Students
//       </button>
//       <br/>

//       <br />

//       <input
//         type="number"
//         placeholder="Enter student ID"
//         value={id}
//         onChange={(e) => setid(e.target.value)} className="border border-gray-300 rounded px-2 py-1 mr-2"
//       />

//       <input
//         type="text"
//         placeholder="Enter name"
//         value={name}
//         onChange={(e) => setname(e.target.value)} className="border border-gray-300 rounded px-2 py-1 mr-2"
//       />

//       <input
//         type="email"
//         placeholder="Enter email"
//         value={email}
//         onChange={(e) => setemail(e.target.value)} className="border border-gray-300 rounded px-2 py-1 mr-2"
//       />
// <br/>
// <br/>
// <div>
//       <button onClick={addstudents} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"  >
//         Add Student
//       </button>

//       <button onClick={()=>updatestudent(id)} className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded">
//         Update Student
//       </button>
//   </div>   

//       <ul className='p-4 m-4'>
//         {students.map((student, index) => (
//           <li key={index}>
//             <p className='font-bold'>id</p>{student.id} -
//             <p className='font-bold'>name</p>{student.name} -
//             <p className='font-bold'>email</p>{student.email}

//             <button onClick={()=>{setname(student.name)}} className="hover:bg-blue-700 text-black font-bold py-2 px-4 rounded">
//               Edit
//             </button>
//             <button onClick={()=>{updatestudent(student.id)}} className="hover:bg-yellow-700 text-black font-bold py-2 px-4 rounded">
//               Update
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>


//);

