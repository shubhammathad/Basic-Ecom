import React, { useState } from 'react'
import axios from 'axios'
const Practice = () => {
        const [info, setinfo] = useState([])
    const getData= async()=>{
        const response= await axios.get('https://jsonplaceholder.typicode.com/posts')
        const data=response.data
        console.log(data)
        setinfo(data)
    }
   
  return (
    <div>
       <button onClick={()=>{
        getData()
       }} className='border p-1 bg-emerald-500 rounded-full'>Get Info</button>

       <div>{info.map((elem,id)=>{
            return <p >{id},  {elem.title}</p>
            
       })}</div>
    </div>
  )
}

export default Practice