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
    <div className="w-full min-h-screen bg-stone-200 grid grid-cols-2 gap-3 ">
      {postList.map(x=>(
        <div>
          <h1>{x.title}</h1>
        </div>
      ))}
    </div>
  )
}