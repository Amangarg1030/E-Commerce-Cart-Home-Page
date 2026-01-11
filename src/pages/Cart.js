import { useSelector } from 'react-redux'
import Item from '../components/Item'
import { NavLink } from 'react-router-dom';
import { useEffect,useState } from 'react';

const Cart = () => {
const cart = useSelector(state => state.cart)
  const [totalAmount,setTotalAmount]=useState(0);
  useEffect(()=>{
    setTotalAmount(cart.reduce((acc,cur)=>acc+cur.price,0));
  },[cart])
   

  return (
    <div>
         {
          cart.length>0?
          (<div className='w-full  flex gap-x-2'>
              <div className='max-w-1/2 w-full min-h[40vh] h-full space-y-2'>{
                  cart.map((item,index)=>(
                    <Item item={item} key={item.id} itemIndex={index}/>
                  ))
                }
              </div>
              <div className='max-w-[40%] min-h-[85vh] w-full flex flex-col justify-between border-x-2 border-slate-800'>
                  <div >
                    <h1 className='text-9xl text-slate-600'>Your Cart</h1>
                     <h1 className='text-8xl text-slate-600'>Summary</h1>
                  </div>
               <div className='flex justify-around'>
                   <p className='text-md font-bold text-gray-600'>Total Items <span>{cart.length}</span></p>
                    <p className='text-md font-bold text-gray-600'>Total Amount : {totalAmount}</p>
                </div> 
              </div>
          </div>):
          (<div className='h-[80vh] w-full  flex flex-col justify-center items-center text-xl space-y-4'>
              <p>Nothing in card</p>
              <NavLink to='/'>
                 <button 
                 className='bg-pink-500 text-gray-600 py-2 px-4 hover:bg-yellow-300 hover:text-slate-900
                 transition-all duration-100 rounded-md'
                 >Shop now</button>
              </NavLink>
          </div>)

         }
    </div>

  );
}

export default Cart
