import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-200 dark:bg-gray-800 text-center py-4 mt-auto">
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default Footer