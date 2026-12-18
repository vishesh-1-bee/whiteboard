
"use client"
// This is a client component as it uses React Context to provide the user session to the rest of the app
import React, { useEffect } from 'react'
import axios from 'axios';

const provider = ({children}:{children: React.ReactNode}) => {


  useEffect(()=>{
    createUser()
  },[])
    //function to ceate a user
    const createUser = ()=>{
        const result  = axios.post('/api/users');
        console.log(result)
    }
  return (
    <div>
      {children}
    </div>
  )
}

export default provider
