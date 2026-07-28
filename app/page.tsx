


"use client";

import React from "react";
import { useState, useEffect } from "react";


type userProfileData ={
  name: string;
  location: string;
  avatar_url: string;
  bio: string;
  blog?: string;
  
};
type ProfileCardProps ={
  username: string;
  
  
};

export function ProfileCard({username}:ProfileCardProps){
  const[data,setData]= useState<userProfileData>();
  const[loading, setLoading] = useState(false);
  const[error, setError]=useState<Error>();
async function fetchData(){
  setLoading(true);
  try{

     const response = await fetch( `https://api.github.com/users/${username}`, {
       headers:{
        Authorization:`Bearer ${process.env.NEXT_PUBLIC_TOKEN_KEY}`,
       },
     });

     if(!response.ok){
      setError( Error("something went wrong"))
     }
 
     const data= await response.json();
     setData(data);

  }catch (err){
    setError(err as Error);
  }finally{
    setLoading(false);
  }
}
useEffect( () => {
  fetchData();
},[]);

if(loading){
  return <div className='...'>Loading...</div>
}
if(error){
  return (
   
        <div className="text-xs opacity-80">{error.message}</div>
     
  )
}

return(
  <div className="flex flex-row justify-center items-center gap-5 p-6 rounded-2xl shadow-2xl ">
    <div className="size-20 flex-shrink-0">
      
      <img 
        src={data?.avatar_url}
        className="aspect-square rounded-full border-2  object-cover shadow-inner"/>
    </div>
    <div className="flex-1 flex flex-col gap-1.5 min-w-0">
      
      <h2>{data?.name}</h2>
      <h5 >{data?.location }</h5>
      <h2 >{data?.bio}</h2>
    </div>
  </div>
)
}


export default function Home() {
  return (
    <div className="min-h-screen w-screen flex flex-col items-center justify-center">
      <ProfileCard username='mainawycliffe'/>
    </div>
  )
}
