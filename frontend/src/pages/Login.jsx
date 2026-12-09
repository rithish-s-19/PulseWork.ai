import { useState } from "react";
import { loginStudent } from "../services/StudentApi";
import { Button } from "@base-ui/react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginStudent({
        email: email,
        password: password,
      });
      alert(response.message);
      setEmail("");
      setPassword("");
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Student Login</h2>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit">Login</Button>
    </form>
  );
}
export default Login;