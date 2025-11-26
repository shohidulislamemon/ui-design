import React from 'react'
import Navbar from './Navbar'
import TopPageContent from './TopPageContent'

const SectionTop = (props) => {
  return (
    <>
    <div className="h-screen w-full">
        <Navbar/>
        <TopPageContent users={props.users}/>
    </div>
    </>
  )
}

export default SectionTop