
export default function Home() {
  return (
    <div>
      
    </div>
  );
}
"use client"
import { useEffect,useState } from "react";

export default function Home() {

  const[products ,setProjects]= useState([]);
  useEffect (()=>{
    fetch("/api/projects")
      .then((res)=>res.json())
      .then((date)=>setProducts(data))
      .catch((err)=>console.error("Error fetching product:",err));
  },[]);
  return (
    <div>
      
    </div>
  );
}