import React from 'react'

const Heading = ({children, theme, className}: {children: React.ReactNode, theme: 'light' | 'dark', className?: string}) => {
  return (
    <h2 className={`text-[1.6rem] md:text-4xl   font-semibold mb-6 text-${theme === 'light' ? 'dark-50' : 'white'} ${className}`}>
        {children}
    </h2>
  )
}

export default Heading