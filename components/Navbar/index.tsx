import React, { Fragment } from 'react'

const Navbar = () => {
  return (
    <Fragment>
    <nav className='flex gap-2.5 items-center bg-zinc-50 px-5 py-4 font-sans dark:bg-black'>
        <h1>
            Navbar
        </h1>
        <div className='bg-inherit flex items-center gap-2.5 px-2.5 py-1 rounded-md text-sm text-gray-600 dark:text-gray-400'>
            <a href="#Home">Home</a>
            <a href="#About">About</a>
            <a href="#Contact">Contact</a>
        </div>
    </nav>
    </Fragment>
  )
}

export default Navbar