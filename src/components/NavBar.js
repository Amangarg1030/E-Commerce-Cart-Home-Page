import React from 'react'
import logo from '../assests/logo.png'
import { NavLink } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from 'react-redux';

const NavBar = () => {
  const cart = useSelector(state => state.cart)
  return (
    <div className='flex justify-around mx-auto items-center max-w-[1160px] bg-slate-800'> 
     <NavLink to='/'>
         <img src={logo} width={100} height={100}/>
     </NavLink>
      
       <nav className='flex items-center space-x-3 text-white'>
        <NavLink to='/'>
            <p>Home</p>
        </NavLink>
            <div className='relative'>
              <NavLink to='/cart'>
                  <FaShoppingCart />
                  {
                 
                    cart.length>0 &&
                     <div  className='absolute -right-1.5 -top-2.5  bg-blue-200 text-slate-900 animate-bounce
                   transition-all duration-200 w-4 h-4 flex justify-center items-center [border-radius:50%] '>
                    {cart.length}
                  </div>
                  }
              </NavLink>
            </div>
       </nav>
    </div>
  )
}

export default NavBar
