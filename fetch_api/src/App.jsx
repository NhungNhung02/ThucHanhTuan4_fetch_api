import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[data, setData]= useState([]);
  const[Loading, setLoading]= useState(true);
  var url="https://jsonplaceholder.typicode.com/users"

  useState(()=>{
    var fetchdata= fetch(url);
    var res = fetchdata.then((response)=>{
      return response.json();
    }).then((data)=>{
      setData(data);
      
    })
  },[])

  useEffect(()=>{
    var fetchdata = fetch(url);
    var res = fetchdata.then((response)=>{
      return response.json();
    }).then((data)=>{
      setData(data);
     
    })
  },[])

  return (
    <>
    {
      data.map((item)=>{
        return <div>
          <p>
            {item.name}
            {item.email}
          </p>
        </div>
      })
    }
    </>
  )
}

export default App
