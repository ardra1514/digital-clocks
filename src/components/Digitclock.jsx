import React, { useEffect, useState } from 'react'

const Digitclock = () => {


    const [time,setTime] = useState(new Date())

    useEffect(() => {
        const inervelId=setInterval(()=>{
            setTime(new Date())
        },1000)

        return () => clearInterval(inervelId)
    },[])

    const formatTime = () => {
        let hours = time.getHours()
        const minutes = time.getMinutes()
        const seconds = time.getSeconds()
        const meridiem = hours >= 12 ? "pm" : "am"

        hours = hours % 12 || 12
        return `${hours}:${minutes}:${seconds} ${meridiem}`
    }
  return (
     <div className='relative w-full h-screen'>
        <img src="https://png.pngtree.com/background/20230517/original/pngtree-nature-wallpaper-a-path-in-beautiful-park-picture-image_2640870.jpg" alt=""
        className='w-full h-full object-cover' />
        <div className='absolute inset-0 flex items-center justify-center'>
            <p className='text-white text-5xl md:text-7xl font-mono drop-shadow-lg'>{formatTime()}</p>
        </div>
    </div>
  )
}

export default Digitclock