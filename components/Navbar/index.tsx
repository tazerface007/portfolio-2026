import Link from 'next/link'
import React, { Fragment } from 'react'
import ThemeButton from '../ThemeButton'

const Navbar = () => {
  return (
    <Fragment>
    <nav className='flex gap-2.5 items-center bg-zinc-50 px-5 py-4 font-sans dark:bg-black'>
        <h1>
            Navbar
        </h1>
        <div className='bg-inherit flex items-center gap-2.5 px-2.5 py-1 rounded-md text-sm text-gray-600 dark:text-gray-400'>
            <Link href="/" className='hover:text-gray-800 dark:hover:text-gray-200'>Home</Link>
            <Link href="/about" className='hover:text-gray-800 dark:hover:text-gray-200'>About</Link>
            <Link href="/contact" className='hover:text-gray-800 dark:hover:text-gray-200'>Contact</Link>
            <Link href="/login" className='bg-blue-500 text-white px-3 py-1 rounded-md text-sm'>Login</Link>
        </div>
        <div>
          <ThemeButton />
        </div>
    </nav>
    </Fragment>
  )
}

export default Navbar