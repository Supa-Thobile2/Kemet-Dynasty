import React from 'react'

function Button(props) {
  return (
    <div>
        <button className='py-4 px-8 text-md font-bold font-700 uppercase border border-[lightgray] rounded w-full outline-none'>{props.text}</button>

    </div>
  )
}

export default Button