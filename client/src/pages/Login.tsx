import { useState, type FormEvent } from "react"

const Login = ()=>{
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");
    const handleSubmit = async(e:FormEvent)=>{

        e.preventDefault(); 
        setError("");
        try{
            const res = await fetch("http://localhost:3000/api/auth/login",{
            method:"POST",
            headers:{"Content-Type": "application/json"},
            body:JSON.stringify({email,password})
            })
            const data = await res.json();
            if(!res.ok){
                setError(data.message);
                return;
            }
            localStorage.setItem("token",data.token);
        }catch{
            setError("Server not reachable");
        }
        

    }
    return <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)}></input>
        <input type="password" placeholder="Enter Your Password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
        <button>Log In</button>
        {error && <p>{error}</p>}
    </form>
}

export default Login;