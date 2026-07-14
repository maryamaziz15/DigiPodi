'use client'
import React from 'react'

const EventHandling = () => {
    return (
        <div>
            <h1 className='text-3xl font-semibold text-center my-6'>Event Handling</h1>
            <hr />
            <div className='container mx-auto'>
                <button onClick={() => { alert('Button clicked!') }} className='bg-blue-500 p-2 text-white'>Click Me</button>
                
                <input type="text" 
                className='border p-2 rounded-md block mt-5'
                onChange={(e) => { console.log(e.target.value) }} />

                <input type="text"
                className='border p-2 rounded-md block mt-5'
                onKeyDown={(e) => { console.log(e.code); }} />

                <input type='color' 
                className='block my-4'
                onChange={(e) => { document.body.style.backgroundColor = e.target.value }} />

               <input type='file' 
                onChange={(e) => { console.log(e.target.files[0]) }} />

            </div>
        </div>
    )
}

export default EventHandling;