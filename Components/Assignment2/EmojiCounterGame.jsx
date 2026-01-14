import React, { useState, useEffect } from 'react'

const Assignment2 = () => {
  const [count, setCount] = useState(0)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    if(count < 0){
      setMsg("Can't go below 0")
      setTimeout(() => setMsg(''),2500)
      setCount(0)
    }else if(count === 10){
      setMsg('Count as reached 10')
      setTimeout(() => setMsg(''),2500)
    }
  },[count])


  return (
    <div>
      <p className='text-3xl text-center font-semibold pt-10'>Emoji Counter 😄</p>

      <div className=' pt-10 text-center'>
        <p className='text-2xl font-medium'>😄Counter : {count}</p>
        <div className='flex flex-wrap gap-3 md:gap-8 justify-center items-center  pt-10'>
          <button className='bg-black text-white font-semibold p-2 px-3 rounded-full cursor-pointer' onClick={() => setCount(count + 1)}>Increase Count</button>
          <button className='bg-black text-white font-semibold p-2 px-3 rounded-full cursor-pointer' onClick={() => setCount(count - 1)}>Decrease Count</button>
          <button className='bg-black text-white font-semibold p-2 px-3 rounded-full cursor-pointer' onClick={() => setCount(0)}>Reset</button>
        </div>
        {msg && <p className='text-red-500 text-xl font-semibold pt-5'>{msg}</p>}
      </div>
    </div>
  )
}

export default Assignment2