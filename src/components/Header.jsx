import React from 'react'
import {FaSearch} from 'react-icons/fa'
import {Link} from 'react-router-dom'

export default function Header() {
  return (
    <header className='bg-slate-200 shadow-md'>
      <div className='flex jestify-between items-center max-w-6xl mx-auto p-3'>
     <h1 className='text-bold text-sm:sm-text-xl flex flex-wrap'></h1>
      <span className='text-slate-500' > Selam Abiyu Desta</span>
        <span className='text-slate-700'>Samen Almaz Solomon Sisay</span>
        <form className='bg-slate-100 p-3 rounded-lg flex items-center'>
            <input type='text' 
            placeholder='search...'  
            className='bg-transparent focus:outline-none'/>
            <FaSearch className='text-slate-600'/>
        </form>
        <ul className='flex gap-4'>
          <Link to='/'>
          <li className='hidden sm:inline text-slate-700 hover:underline'>Home</li>
          </Link>

          <Link to='/about'>
           <li className='hidden sm:inline text-slate-700 hover:underline' >About</li>
           </Link >
           <Link to='/sign_in'>
            <li className='hidden sm:inline text-slate-700 hover:underline'>Sign_in</li>

           </Link>
             
        </ul>
      </div>
   
    </header>
  )
}
