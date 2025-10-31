import React from 'react'

const MainHeading = ({title}:{title:string}) => {
  return (
        <h1 className='text-xl font-medium text-gray-300 pl-3'>{title}</h1>
  )
}

export default MainHeading