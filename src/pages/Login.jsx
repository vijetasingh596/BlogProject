import { Password } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { axiosInstance } from "../routes/AxiosInstance";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
   let navigate=useNavigate()
    const[allUser,setAllUser]=useState([])
    const[login,setLogin]=useState({
        email:"",
        Password:""
    })
    const handleChange=(e)=>{
        let {name,value}=e.target
        setLogin({...login,[name]:value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        let authuser=allUser.find((ele)=>{
           return login.email===ele.email&&login.Password===ele.Password
        }) 
        if(!authuser){
          localStorage.setItem("token",Date.now())
          toast.success("login success")
          navigate("/")
        } else{
          toast.error("login failed")
          navigate("/login")
        }
    }
   const  getAllUser=async()=>{
        let res=await axiosInstance.get("/user")
        console.log(res.data);
        setAllUser(res.data)
    }
    useEffect(()=>{
        getAllUser()
    },[])
  return (
    <div className="h-screen w-screen bg-amber-300 flex items-center justify-center">
      <form
        action=""
        className="bg-white flex flex-col p-5 gap-2 rounded-2xl shadow-2xl"
      >
        <TextField
          value={login.email}
          onChange={handleChange}
          name="email"
          id="email"
          label="email Address"
          variant="outlined"
        />
        <TextField
          name="Password"
          onChange={handleChange}
          id="email"
          label="Password"
          variant="outlined"
        />
        <p className="text-sm font-semibold mb-5">Forgot Password ?</p>
        <Button onClick={handleSubmit} variant="contained">
          Login
        </Button>
        <p className="mt-5">
          Not a member? <a href=""> Sign-up here</a>{" "}
        </p>
      </form>
    </div>
  );
};

export default Login;
