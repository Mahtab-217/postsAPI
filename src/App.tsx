import { useEffect, useState } from "react"
type Post= {
  id: number,
  title:string,
  body:string,

}

export default function App(){
  const [postList, setPostList]= useState<Post[] | null>([]);
  useEffect(()=>{
   async function getPosts(){
     const data= await fetch("https://jsonplaceholder.typicode.com/posts");
    const jawab= await data.json();
    setPostList(jawab);
    }
    getPosts();
  },[])
  if(!postList){
    return (
      <div>
        <h1>Please Wait a Minute...</h1>
      </div>
    )
  }
  return (
    <div className="bg-stone-200 ">
       <div className="w-full flex justify-center items-center ">
        <div className="w-1/2 py-4  ">

      
        <input type="text"  className="border py-1.5 w-8/12   focus:outline-0" placeholder="Search based on title"/>
        <button className=" py-2 px-5 bg-blue-800 text-white"> Search</button>
          </div>
      </div>
    <div className="w-full min-h-screen max-w-6xl mx-auto  py-4 grid grid-cols-2 gap-3 ">
     
      {postList.map(x=>(
        <div  className="px-4 py-2 bg-white ">
          <h1 className="text-2xl font-bold">{x.title}</h1>
          <h1>{x.body}</h1>
        </div>
      ))}
    </div>
    </div>
  )
}