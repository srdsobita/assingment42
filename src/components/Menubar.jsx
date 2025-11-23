import React from 'react'

const Menubar = () => {
  return (
    <div>
        <ul className='flex text-center justify-center p-10 bg-black text-white '>
             <li className='pr-5'>
            <a href="#">Features</a>
             </li>
             <li className='pr-5'>
            <a href="#">Pricing</a>
             </li>
             <li className='pr-5'>
            <a href="#">Events</a>
             </li>
             <li className='pr-5'>
            <a href="#">About</a>
             </li>
             <li className='pr-5'>
            <a href="#">Blog</a>
             </li>
             
       </ul>
    </div>
  )
}

export default Menubar