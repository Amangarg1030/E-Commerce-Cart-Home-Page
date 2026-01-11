import NavBar from './components/NavBar'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home';
import Cart from './pages/Cart'
import { useState,useEffect } from 'react';
import Spinner from './components/Spinner'


const API_Url="https://fakestoreapi.com/products";

function App() {
const[loading,setloading]=useState(false);
const[posts,setposts]=useState([]);

async function fetchData() {
  setloading(true);
  const data =  await(await fetch(API_Url)).json();
  // const data =  await res.json();
  // console.log(data)
  setloading(false);
  setposts(data);
}

useEffect(()=>{
  fetchData();
},[])
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path='/'  element={loading?(<Spinner/>):(<Home  posts={posts}/>)}/>
        <Route path='/cart' element={<Cart/>}/> 

      </Routes>
    </div>
  );
}

export default App;
