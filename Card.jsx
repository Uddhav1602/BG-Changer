import React from 'react'

function Card(props) {
  return (
        <div className="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl"> 
        <div>
            <img className="size-48 shadow-xl rounded-md" alt="" src="https://reactnative.dev/img/logo-share.png" />
        </div>
        <div className="flex flex-col items-center md:items-start">
            <span className="text-2xl font-medium">{props.name}</span>
            <span className="font-medium text-sky-500">{props.work}</span>
            <span className="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
            <span>{props.year}</span>
            <span>·</span>
            <span>2025</span>
            </span>
        </div>
        </div>
  )
}

export default Card