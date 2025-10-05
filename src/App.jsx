import React from 'react'

const USERS=[
  {
    name:"Sush",
    city:"pune"
  },
   {
    name:"Neha",
    city:"mumbai"
  },
   {
    name:"Yami",
    city:"Bangalore"
  },
   {
    name:"Vrushka",
    city:"Assam"
  },
   {
    name:"Vamika",
    city:"delhi"
  },
   {
    name:"Bunny",
    city:"Udaipur"
  },
   {
    name:"phunshuk",
    city:"malyalam"
  },
   {
    name:"okawa",
    city:"tripura"
  },
]
function App() {
  return (
    <div>
      <h1 className='text-yellow-400 text-3xl  text-center'>Mapping Over An Array</h1>
      {USERS.map((userdetails,index)=>{
        const {name,city}=userdetails;

       return( <div className='bg-amber-100 shadow-2xl p-5 m-5 rounded-lg border-2' key={index}>
          <h2>Name:{name}</h2>
          <p>City:{city}</p>
        </div>)


      })}
    </div>
  )
}

export default App
