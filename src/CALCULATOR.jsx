import React, { useState } from 'react'

const CALCULATOR = () => {
  const [input,setinput]=useState("")
  const [resut,setresult]=useState("")
  const handleclick=(val)=>{
    if(val==='='){
      try{
      setresult(eval(input))
      setinput("")
    }catch(error){
      setresult('invalid calculation')
    }}else if(val==='AC'){
      setinput('')
      setresult('')
    }else if(val==='CLR'){
      const newnum=input.slice(0,-1)
      setinput(newnum)
    }
    else{
      setinput(input+val)
    }
  }
  return (
    <form className='form'>
      <div className='oiii'>
        <input type='text' className='iii' value={input} readOnly/>
        <div>{resut}</div>
      </div>
      <div className='btal'>
      <div className='bt1'>
        <button onClick={()=>handleclick('1')} type='button'>1</button>
        <button onClick={()=>handleclick('2')} type='button'>2</button>
        <button onClick={()=>handleclick('3')} type='button'>3</button>
        <button onClick={()=>handleclick('+')} type='button'>+</button>
      </div>
      <div className='bt1'>
        <button onClick={()=>handleclick('4')} type='button'>4</button>
        <button onClick={()=>handleclick('5')} type='button'>5</button>
        <button onClick={()=>handleclick('6')} type='button'>6</button>
        <button onClick={()=>handleclick('-')} type='button'>-</button>
      </div>
      <div className='bt1'>
        <button onClick={()=>handleclick('7')} type='button'>7</button>
        <button onClick={()=>handleclick('8')} type='button'>8</button>
        <button onClick={()=>handleclick('9')} type='button'>9</button>
        <button onClick={()=>handleclick('*')} type='button'>X</button>
      </div>
      <div className='bt1'>
        <button onClick={()=>handleclick('%')} type='button'>%</button>
        <button onClick={()=>handleclick('0')} type='button'>0</button>
        <button onClick={()=>handleclick('00')} type='button'>00</button>
        <button onClick={()=>handleclick('/')} type='button'>/</button>
      </div>
      <div className='bt1'>
        <button onClick={()=>handleclick('.')} type='button'>.</button>
        <button onClick={()=>handleclick('CLR')} type='button'>CLR</button>
        <button style={{backgroundColor:"red"}} type='button' onClick={()=>handleclick('AC')}>AC</button>
        <button style={{backgroundColor:"blue"}} type='button' onClick={()=>handleclick('=')}>=</button>
      </div>
      </div>
    </form>
  )
}

export default CALCULATOR