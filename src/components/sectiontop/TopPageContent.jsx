import React from 'react'
import LeftText from './LeftText'
import ImageContainer from './ImageContainer'

const TopPageContent = (props) => {
  return (
    <div className='pt-6 pb-16 px-18 h-[91vh] flex justify-between  gap-10 items-center'>
        <LeftText/>
        <ImageContainer users={props.users}/>

    </div>
  )
}

export default TopPageContent