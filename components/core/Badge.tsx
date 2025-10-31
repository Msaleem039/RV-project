import React from 'react'

const Badge = ({children, theme}: {children: React.ReactNode, theme: 'light' | 'dark'}) => {
  return (
    <div className="mb-3">
    <span className={`relative z-10 inline-block font-semibold uppercase text-${theme === 'light' ? 'dark-50' : 'white'} text-base`}>
      <span className={`absolute left-0 bottom-[2px] w-[110%] h-2.5 bg-primary-600/70  -z-10  `}></span>
        {children}
    </span>
    
  </div>
  )
}

export default Badge
