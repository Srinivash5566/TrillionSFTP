import { useState } from 'react'
import '../CSS/Login.css'
import api from '../api';
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router';




const Login = () => {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
    e.preventDefault();
    try{api.post('/auth/login', { email, password })
    .then(response => {
        const {token, userId, name} = response.data;
        localStorage.setItem("authToken", token);
        localStorage.setItem("UserID", userId);
        localStorage.setItem("UserName", name);
        console.log("login successfull!!");
        toast.success("login successfull!!")
        setEmail("");
        setPassword("");
        navigate(-1);
    })}catch(err) {
        toast.error(err.message)
    }
    
}
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
  return (
    <div className='MainLogin'>
        <div><Toaster position="top-center" reverseOrder={false} /></div>
        <div className="TitleCard"><h1>TrillionSFTP</h1></div>
        <form className="loginFrom" onSubmit={handleSubmit}>
            <label htmlFor="email">
                <p>Email</p>
                <input type="email" id="email" name="email" required onChange={e => setEmail(e.target.value)} value={email} />
            </label>
            <label htmlFor="password">
                <p>Password</p>
                <input type="password" id="password" name="password" required onChange={e => setPassword(e.target.value)} value={password}/>
            </label>
            <button type="submit">Login</button>
        </form>
    </div>
  )
}

export default Login
