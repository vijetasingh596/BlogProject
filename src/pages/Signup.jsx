import { Password } from "@mui/icons-material"
import { Button, TextField } from "@mui/material"
import React, { useState } from "react"
import { axiosInstance } from "../routes/AxiosInstance"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

const Signup = () => {
  let navigate=useNavigate()
  const[signupUser,setSignupUser]=useState({
    name:"",
    email:"",
    password:""
  })
  const handlchange=(e)=>{
    let{name,value}=e.target;
    setSignupUser({...signupUser,[name]:value})
  }
  const handleSubmit=async(e)=>{
    e.preventDefault()
    console.log(signupUser);
    
    let res=await axiosInstance.post("/user",signupUser);
    if(res.status===201){
      toast.success("login success")
      navigate("/login")
      setSignupUser({
        name:"",
        email:"",
        password:""
      })
    }else{
      toast.error("signup failed")
      navigate("/signup")
    }
  }
  return (
    <div className="w-screen h-screen flex flex-col bg-amber-50">
      <h1>Signup</h1>
      <aside className="m-auto flex w-[400px] h-[300px]">
        <form action="" className="bg-white w-[80%] rounded flex justify-evenly flex-col gap-5">
        <TextField
        name="name"
        value={signupUser.name}
        onChange={handlchange}
        label="Name"
        variant="outlined"
        />
        <TextField
        name="email"
        value={signupUser.email}
        onChange={handlchange}
        label="Email"
        variant="outlined"
        />
        <TextField
        name="password"
        value={signupUser.password}
        onChange={handlchange}
        label="Password"
        variant="outlined"
        />
        <Button onClick={handleSubmit} variant="contained">sigup</Button>
      </form>
      </aside>
    </div>
  )
}

export default Signup