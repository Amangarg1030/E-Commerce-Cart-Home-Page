import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {add,remove} from '../redux/slice/CartSlice'
import toast from 'react-hot-toast'

const Product = (props) => {
  const post = props.post
const cart = useSelector(state => state.cart)
  const dispatch =useDispatch();
  function addHandler (){
        dispatch(add(post));
        toast.success("item added to cart ")
  }
  function removeHandler(){
      dispatch(remove(post.id));
      toast.error("item removed from cart ")
  }

  return (
    <div className='mt-2 -index-5'>                          

       <div className='flex flex-col justify-center items-center max-w-[20vw] min-h-[50vh] border-2
        border-slate-400 space-y-2 inset-shadow-sm inset-shadow-indigo-500 
         hover:shadow-[-13px_0px_8px_8px_#cbd5e0,0px_3px_8px_0px_#00000024] index-10 rounded-lg
        hover:scale-95 transition-all duration-200'>
        <h1 className='text-lg font-bold bold-md leading-5 '>{post.title.split(' ').slice(0,5).join(' ')}</h1>
        <p
        className='text-sm italic leading-5'
        >{post.description.split(' ').slice(1,15).join(' ')+"..."}</p>
        <div className='flex justify-center items-center'>
          <img src={post.image} width={130} className='h-[150px]'/>
        </div>
        <div className='flex gap-[100px] '>
          <p className='text-green-500 '>${post.price}</p>
          {
            cart.some((p)=>p.id==post.id)?
            (<button 
            className='bg-slate-500 text-md text-gray-900 py-1 px-2 rounded-md hover:bg-red-400
             hover:text-slate-800 transition-all duration-75'
             onClick={removeHandler}
          >Remove</button>)
            :(<button 
            className='bg-slate-500 text-md text-gray-900 py-1 px-2 rounded-md hover:bg-red-400
             hover:text-slate-800 transition-all duration-75'
             onClick={addHandler}
          >Add to cart</button>)
          }
          
        </div>
        </div>
    </div>
  )
}

export default Product
