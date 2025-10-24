import React from 'react'
import Header from '../components/header/Header'

export default function AuthLayout({children}) {
  return (
    <div className='flex md:items-stretch w-full md:h-full min-h-full'>
      <div className="form w-[90%] md:w-[30%] md:min-w-[400px] flex flex-col">
        <div className="logo-bar bg-bg h-24 w-full border-b border-border-muted flex items-center pl-5 pr-5">
            <div className="logo overflow-hidden w-14 h-14 border border-border rounded-md bg-bg-light">
                {/* <img src="" alt="" className='w-' /> */}
            </div>
        </div>
        {children}
      </div>
      <div className="banner md:w-[70%] md:min-w-[500px] max-h-[100vh] overflow-hidden">
        <img src="/assets/images/signup-banner.jpg" alt="" className='w-full'/>
      </div>
    </div>
  )
}
