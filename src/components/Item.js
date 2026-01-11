import React from 'react'
import { MdDelete } from "react-icons/md";
import { useDispatch } from 'react-redux';
import {remove} from '../redux/slice/CartSlice'
import toast from 'react-hot-toast';

const Item = ({item}) => {
  const dispatch = useDispatch();
  function removeHandler(){
      dispatch(remove(item.id));
      toast.error("removed succesfully")
  }
  return (
    <div className='flex border-b-2 border-slate-800 items-center gap-x-3 '>
      <div>
        <img src={item.image} width={150} className='h-[150px]'/>
      </div>
      <div>
          <h2 className='text-lg font-bold text-gray-700'>{item.title}</h2>
          <p className='text-md text-blue-800'>{item.description}</p>
          <p className='text-md text-red-700'>${item.price}</p>
      </div>
      <div>
        <button onClick={removeHandler}>
          <MdDelete className='hover:transition-all duration-100' />
        </button>
      </div>
    </div>
  )
}

export default Item
