import React, { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
const PRODUCT = () => {
  const [product,setproduct]=useState([])
  const [cartproduct,setcartproduct]=useState([])
  const [create,setcreate]=useState(true)
  const [isedit,setisedit]=useState(false)
  const [newproduct,setnewproduct]=useState({
    image:"https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    category:"",
    description:"",
    price:""
  })
  const[error,seterror]=useState()

  const validation=()=>{
    const newerror={}
    if(!newproduct.category){
      newerror.category="catagory is required"
    }
    if(!newproduct.description){
      newerror.description="desc is required"
    }
    if(!newproduct.price){
      newerror.price="price is required"
    }
    return newerror
  }




  const handlecartsubmit=async(e)=>{
    e.preventDefault()
    const newerror=validation()
    if(Object.keys(newerror).length>0){
      seterror(newerror)
      console.log(error);
    }else{
      try {
        if(newproduct.id){
          const {id, ...updateData} = newproduct
          await axios.patch(`http://localhost:8000/product/${id}`, updateData)
          console.log("Product updated successfully");
          window.alert("product updated succesfully!!!")
        } else {
          await axios.post("http://localhost:8000/product", newproduct)
          console.log("Product submitted successfully");
          window.alert("product created succesfully !!!")
        }
        setnewproduct({
          image:"https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
          category:"",
          description:"",
          price:""
        })
        setcreate(true)
        getdata()
      } catch (err) {
        console.log(err);
      }
    }

  }
  const createform=(e)=>{
    setnewproduct({...newproduct,[e.target.name]:e.target.value})
  }






  const papperstyle={
    width:350,  
    padding:20,
    margin:30
  }






  const handlecart=(()=>{
    setisedit(true)
  })
  const handlecart2=(()=>{
    setisedit(false)
  })
  const getdata=async()=>{
    await axios.get("http://localhost:8000/product").then(
      (res)=>{
        //console.log(res.data);
        setproduct(res.data)
      }
    ).catch((err)=>{
      console.log(err);
      
    })
  }
  useEffect(()=>{
    getdata()
  },[])






  const handleaddcart=((id)=>{
    const newitem=product.filter(item=>item.id===id)
    setcartproduct([...cartproduct,...newitem])
   // console.log(cartproduct);
    window.alert("ADDED INTO  CART !!!")
  })


  const handlecartdel=((index)=>{
   const newitems=[...cartproduct]
   newitems.splice(index,1)
   setcartproduct(newitems)
   window.alert("DELETED SUCCESFULLY !!!")
  })



 const handlecreate=()=>{
  setcreate(false)
 }


 const handleyou=()=>{
  setcreate(true)
 }

 
const handleupdate=(users)=>{
  setnewproduct(users)
  setcreate(false)
}












  if(!isedit && create ){
  return (
    <main>
    <Button onClick={handlecart} variant='outline-primary' style={{textAlign:"center",marginTop:30}}>GO TO CART</Button>
    <Button variant='outline-success' onClick={handlecreate} style={{marginLeft:40,marginTop:30}}>CREATE</Button>
    <div className='pppplo'>
      {product &&product.map((users,index)=>{
        return(
          <center key={index+1}>
            <Card style={{ width: '18rem'}} className='popo' > 
            <center>
              <Card.Img variant="top" src={users.image} style={{width:'9rem',height:'12rem'}}/>
            </center>
              <Card.Body>
                <Card.Title>{users.category}</Card.Title>
                <Card.Text style={{overflow:'scroll',height:"100px"}}>{users.description}</Card.Text>
                <Button variant="primary" onClick={()=>handleaddcart(users.id)}>${users.price}</Button>
                <Button onClick={()=>handleupdate(users)} variant='success' style={{marginLeft:40}}>EDIT</Button>
              </Card.Body>
            </Card>
          </center>
        )
      })}
    </div>
    </main>
  )
}else if(isedit && create){
  return(
  <main>
    <div>
      <Button variant='info' onClick={handlecart2} style={{textAlign:"center",marginTop:30}} >BACK TO PRODUCT</Button>
   
    </div>
    <div className='pppplo'>
      {cartproduct&&cartproduct.map((users,index)=>{
        return(
        <center key={index+1}>
            <Card style={{ width: '18rem'}} className='popo' > 
            <center>
              <Card.Img variant="top" src={users.image} style={{width:'9rem',height:'12rem'}}/>
            </center>
              <Card.Body>
                <Card.Title>{users.category}</Card.Title>
                <Card.Text style={{overflow:'scroll',height:"100px"}}>{users.description}</Card.Text>
                
                <Button variant='danger' onClick={()=>handlecartdel(index)}>DELETE</Button>
              </Card.Body>
            </Card>
          </center>
          )
      })}
    </div>
  </main>

)}else if(!create){
  return(
    <div>
      <Button onClick={handleyou} variant='warning' style={{textAlign:"center",marginTop:30}}>BACK PRODUCTS</Button>
      <center>
        
          <Paper elevation={20} style={papperstyle}>
            <form onSubmit={handlecartsubmit} >
              <Typography>YOUR PRODUCT</Typography>
              <TextField   value={newproduct.category} name="category"  label="PRODUCT"  fullWidth style={{paddingTop:30,paddingBottom:20}} onChange={createform}/>
              <TextField  value={newproduct.description} name="description"label="DESCRIPTION" fullWidth style={{paddingTop:20,paddingBottom:10}} onChange={createform}/>
              <TextField type='number' value={newproduct.price} name="price" label="PRICE" fullWidth style={{paddingTop:20,paddingBottom:70}} onChange={createform}/>
              <Button variant='primary' type='submit'>SUBMIT</Button>
            </form>
          </Paper>
        
      </center>
    </div>
  )
}}

export default PRODUCT