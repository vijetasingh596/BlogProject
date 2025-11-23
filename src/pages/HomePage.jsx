import { useEffect, useState } from "react"
import { axiosInstance } from "../routes/AxiosInstance"
import { Link, useNavigate } from "react-router-dom"
import EditPage from "./EditPage"
import UserCard from "./UserCard"
import toast from "react-hot-toast"

const HomePage=()=>{
    let token=localStorage.getItem("token")
    if(!token){
        toast.success("login required")
        navigate("/signup")
    }
    let navigate=useNavigate()
    const[allUser,setAllUser]=useState([])
    const getAllUser=async()=>{
    let res=await axiosInstance.get("/user")
    console.log(res.data);
    setAllUser(res.data)
    }
    useEffect(()=>{
        getAllUser()
    },[])
    return(
        <div className="bg-amber-50 h-full w-screen">
            <h1>Home page</h1>
             <aside className="flex flex-wrap">
                {allUser.length===0?(<h1>loading...</h1> ):allUser.map((ele)=>{
                    return <UserCard key={ele.id} user={ele} getAllUser={getAllUser}/>
                        {/* <h1 className="text-2xl">id :{ele.id}</h1>
                        <h1 className="text-2xl">Name :{ele.name}</h1>
                        <h2 className="text-2xl">Email :{ele.email}</h2>
                        <h2 className="text-2xl">Password :{ele.password}</h2> */}
                       {/* <div className=" mt-10">
                       
                       </div> */}
                    //    <div key={ele.id} className="border p-2 m-5 w-[300px] h-[300px] rounded-2xl">
                    // </div>
                })}
             </aside>
        </div>
    )
}
export default HomePage