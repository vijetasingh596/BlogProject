import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';
import { useState } from 'react';
import { axiosInstance } from '../routes/AxiosInstance';
import toast from 'react-hot-toast';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function EditPage(props) {
    let token=localStorage.getItem("token")
    const[editUser,setEditUser]=useState({
        name:"",
        Email:"",
        password:""
    })
    const handleChange=(e)=>{
        let{name,value}=e.target;
        setEditUser({...editUser,[name]:value})
    }
    const handleUpdate=async (e)=>{
     e.preventDefault()
     handleClose(false)
     let res=await axiosInstance.put(`/user/${editUser.id}`,editUser)
     if(!res.status==200){
       toast.error("update failed")
     }else{
         toast.success("Update succsesfull")
        props.getAllUser()
     }
    }
    React.useEffect(()=>{
        setEditUser(props.allUser)
    },[])
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    if(!token){
        toast.success("login required")
        return
    }
    setOpen(true)
  };
  const handleClose = () => setOpen(false);

  return (
    <div>
      <button className='text-2xl' onClick={handleOpen}>Edit</button>
      <Modal
        open={open}
        onClose={handleClose}
      >
        <Box sx={style} className="flex flex-col gap-5 rounded-2xl">
         <TextField
         name='name'
         value={editUser.name}
         onChange={handleChange}
         label="name"
         variant='outlined'
         />
         <TextField
         name='email'
         value={editUser.password}
         onChange={handleChange}
         label="name"
         variant='outlined'
         />
         <TextField
         name='password'
         value={editUser.password}
         onChange={handleChange}
         label="name"
         variant='outlined'
         />
         <button onClick={handleUpdate} className='text-blue-500 border text-2xl rounded-2xl p-2'>Update</button>
        </Box>
      </Modal>
    </div>
  );
}
