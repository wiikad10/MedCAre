import { useState } from "react";
function Register(){
    const  [fullName,setFullname]=useState("");
    const [email,setemail]=useState("");
    const [password,setpasword]=useState("");
    const [confirmPassword,setConfirmPassword]=useState("");
    
    return(
        <form >
            <h1>Register</h1>
            <p>Let’s create your MediCare account first</p>
            <div>
                <label htmlFor="fullName">Full Name</label>
                <input type="text" placeholder="Enter full name" onChange={(e)=>{setFullname(e.target.value)}}/>
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email" placeholder="Enter your email" onChange={(e)=>{setemail(e.target.value)}} />
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" placeholder="Enter your password" onChange={(e)=>{setpasword(e.target.value)}} />
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input type="password" name="confirmPassword" id="confirmPassword" placeholder="Confirm your password" onChange={(e)=>{setConfirmPassword(e.target.value)}}/>
                <button type="button" >Register</button>
            </div>

        </form>

    );
}

export default Register;