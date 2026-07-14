import React from 'react'

const Card = ({ title, description, buttonText }) => {
  return (
    <div className='bg-white shadow-lg rounded-lg p-4'>
        <h2 className='text-3xl font-semibold'>{title}</h2>
        <p>{description}</p>
        <button className='bg-blue-500 text-white px-4 py-2 rounded-md'>{buttonText}</button>
    </div>
  )
}

export default Card