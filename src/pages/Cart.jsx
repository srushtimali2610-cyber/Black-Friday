import React, { useContext } from 'react'
import { CiDeliveryTruck } from 'react-icons/ci'
import { GiReturnArrow } from 'react-icons/gi'
import { IoIosArrowDown } from 'react-icons/io'
import { AppContext } from '../context/AppContext'
import { FiMinus, FiPlus } from 'react-icons/fi'

const Cart = () => {
  const { cart,DecreseCart,AddCart } = useContext(AppContext)

  return (
    <>
      <div className="bg-[url(https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=2070&auto=format&fit=crop)] min-h-screen bg-cover bg-center bg-fixed bg-gray-950">
        <div className="bg-gradient-to-b from-black/95 via-black/40 to-black/95 min-h-screen w-full flex justify-center items-center py-50">
          <div className='grid grid-row-5  w-150 rounded-2xl shadow-xl bg-black/50'>
            {cart.map((item) => {
              return (
                <div className=" p-5 grid grid-cols-2 text-white border-b border-gray-800">
                  <div className='w-20 h-20'>
                    <img src={item.image[0]} alt="" className='rounded-sm' />
                  </div>
                  <div className="ml-[-150px]">
                    <div className="text-[#FF4955] font-bold">{item.name}</div>
                    <div className="text-sm ">{item.category}</div>
                    <div className='grid grid-cols-3 w-20 mt-3 font-bold py-1 px-1 text-lg'>
                      <div className='px-1 flex items-center justify-center py-1 border border-white text-white hover:bg-gray-800' onClick={() => DecreseCart(item)} ><FiMinus /></div>
                      <div className='px-2 flex items-center border border-white text-black bg-white'>{item?.quantity}</div>
                      <div className='px-1 flex items-center py-1 border border-white text-white hover:bg-gray-800' onClick={() => AddCart(item)}><FiPlus /></div>
                    </div>
                    <div className="text-[#6A7282] mt-3 text-xl font-semibold flex gap-3">
                      <del className='decoration-red-600'>${item.price} </del>
                      <div className="">${item.price - (item.price * item.offer) / 100}</div>
                    </div>
                    <div className="flex gap-1 text-[14px] items-center"> <GiReturnArrow />7 day return</div>
                    <div className="flex gap-1 text-[14px] items-center"> <CiDeliveryTruck />delivery by 8 december</div>

                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default Cart