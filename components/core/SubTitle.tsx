import React from 'react'

const SubTitle = ({children, theme, className}: {children: React.ReactNode, theme: 'light' | 'dark', className?: string}) => {
  return (
    <p className={`text-[0.94rem] text-${theme === 'light' ? 'dark-50' : 'white'} mb-6 leading-relaxed ${className}`}>
        {children}
    </p>
  )
}

export default SubTitle