import {registerStudent} from "../services/StudentApi"
import {Button} from "@/components/ui/button"

function Register(){
    const handleSubmit = async (e)=>{
        e.preventDefault()
        const form = e.currentTarget
        const formData = new FormData(form)
        const studentData = Object.fromEntries(formData.entries())
        try{
            await registerStudent(studentData)
            alert("Student registered successfully")
            form.reset()
        }
        catch(error){alert(error.message)}}
    return(
        <div>
            <h2> Student Registration </h2>
            <form onSubmit={handleSubmit}>
                <input name="name" type="text" placeholder="Name" required />
                <input name="email" type="email" placeholder="Email" required />
                <input name="department" type="text" placeholder="Department" required />
                <input name="age" type="number" placeholder="Age" required />
                <input name="password" type="password" placeholder="Password" required />
                <Button variant="primary" type="submit" className="border">Register</Button>
            </form>
        </div>
    )
}
export default Register