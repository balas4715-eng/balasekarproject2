import React, { useState } from 'react'
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from 'react-bootstrap/Button';
import{useNavigate}from 'react-router-dom'


const LOGIN = () => {
  const [user,setuser]=useState({
    name:"",
    age:"",
    gmail:"",
    phone:"",
    password:"",
    cpassword:""
  })
  const [error,seterror]=useState("")
  const navigate=useNavigate()
  const papperstyle={
    width:350,  
    padding:20,
    margin:30
  }
  const handleerror=()=>{
    const newerror=({})
    if(!user.name){
      newerror.name="name is require"
    }else if(!user.age){
      newerror.age="age is require"
    }else if(user.age<18){
      newerror.age="age must 18+"
    }else if(!user.gmail){
      newerror.gmail="gmail is require"
    }else if(!/\S+@\S+\.\S+/.test(user.gmail)){
    newerror.gmail="enter correct gmail"
    }else if(!user.phone){
      newerror.phone="phone is require"
    }else if(!/^\d{10}$/.test(user.phone)){
    newerror.phone="phone must 10 character"
    }else if(!user.password){
      newerror.password="password is require"
    }else if(!user.cpassword){
      newerror.cpassword="confirm password require"
    }else if(user.password!==user.cpassword){
      newerror.cpassword="confirm password is wrong"
    }
    return newerror
  }
  const handlesub=(e)=>{
    e.preventDefault()
    const newerror=handleerror()
    if(Object.keys(newerror).length>0){
      seterror(newerror)
    }else{
      console.log("submited");
      console.log(user)
      window.alert("ACCOUNT CREATED SUCCESFULLY!!!")
      navigate("/Product")
    }
  }
  const handleup=(e)=>{
    setuser({...user,[e.target.name]:e.target.value})
  }
  
  return (
    <div>
      <center>
        <Paper elevation={20} style={papperstyle}  >
          <form onSubmit={handlesub}>
          <Typography variant='h5'>Create Your Account</Typography>
          <TextField  onChange={handleup} name='name' variant='outlined' label="Name" error={!!error.name} style={{paddingTop:20}} fullWidth value={user.name}/>
          <TextField  onChange={handleup} name='age' variant='outlined' label="Age" error={!!error.age}style={{paddingTop:20}} fullWidth value={user.age}/>
          <TextField onChange={handleup} name='gmail'variant='outlined' label="G-mail"error={!!error.gmail} style={{paddingTop:20}} fullWidth value={user.gmail}/>
          <TextField onChange={handleup} name='phone' variant='outlined' label="Phone-No" error={!!error.phone} style={{paddingTop:20}} fullWidth value={user.phone}/>
          <TextField onChange={handleup} name='password' variant='outlined' label="Password" error={!!error.password} style={{paddingTop:20}} fullWidth value={user.password}/>
          <TextField  onChange={handleup} name='cpassword' variant='outlined' label="Confirm-Password" error={!!error.cpassword} style={{paddingTop:20,paddingBottom:20}} fullWidth value={user.cpassword}/>
          <Button type='submit'>SUBMIT</Button>
          </form>
        </Paper>
        
      </center>
    </div>
  )
}

export default LOGIN