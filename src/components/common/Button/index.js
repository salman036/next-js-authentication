"use client"
import React from 'react'


const Button = ({onClick}) => {
  return (
    <div className="group p-4 light:bg-gray-200 dark:bg-gray-800 rounded">
    <p onClick={onClick} className="text-[#fff]">Saba</p>
  </div>
  )
}

export default Button
