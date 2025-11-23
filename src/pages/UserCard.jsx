import React, { useState } from "react";
import { Link } from "react-router-dom";
import EditPage from "./EditPage";
import { axiosInstance } from "../routes/AxiosInstance";
import toast from "react-hot-toast";
import AddUser from "./AddUser";

const UserCard = (props) => {
  const[toggle,setToggle]=useState(true)
  let { id, name, email, password } = props.user;
  console.log(id);
   
  const handleDelete=async(id)=>{
    let res=await axiosInstance.delete(`/user/${id}`)
    console.log(res.status);
    if(res.status==200){
      toast.success("delete succssfull")
      props.getAllUser()
    }else{
      toast.error("delete failed")
    }
    
  }
  const openEditButton=()=>setToggle(toggle)
  return (
    <div>
      <div key={id} className="border p-2 m-5 w-[300px] h-[300px] rounded-2xl">
        <h1 className="text-2xl">id :{id}</h1>
        <h1 className="text-2xl">Name :{name}</h1>
        <h2 className="text-2xl">Email :{email}</h2>
        <h2 className="text-2xl">Password :{password}</h2>
       <div>
        <button className="border p-2 m-2 rounded text-2xl text-blue-500 mt-7"><EditPage allUser={props.user} getAllUser={props.getAllUser}/></button>
        <button onClick={()=>handleDelete(id)} className="border p-2 m-2 rounded text-2xl text-blue-500" >Delete</button>
        <button className="border p-2 m-2 rounded text-2xl text-blue-500" ><AddUser allUser={props.user} getAllUser={props.getAllUser}/></button>
       </div>
      </div>
    </div>
  );
};

export default UserCard;
