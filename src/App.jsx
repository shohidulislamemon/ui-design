import React from 'react'
import SectionTop from './components/sectiontop/SectionTop'
import SectionMiddle from './components/sectionMiddle/SectionMiddle'

const App = () => {
const users = [
  {
    img: "https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8",
    intro: "Long-time customer who values simple, reliable financial solutions.",
    tag: "Satisfied",
    color: "#3B82F6", 
  },
  {
    img: "https://images.unsplash.com/photo-1588026193712-31163b26c043?q=80&w=688&auto=format&fit=crop",
    intro: "New to digital banking and often unsure where to start.",
    tag: "Underserved",
    color: "#10B981",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1683140861190-58754cc9daa2?q=80&w=1171&auto=format&fit=crop",
    intro: "Has basic financial access but struggles with credit options.",
    tag: "Underbanked",
    color: "#6366F1", 
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1663933534026-5ae92577a95c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
    intro: "Tech-savvy customer who frequently explores new financial tools.",
    tag: "Early Adopter",
    color: "#8B5CF6", 
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661578863713-fc46b9473d96?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8",
    intro: "Busy professional looking for fast, seamless financial services.",
    tag: "Time-Sensitive",
    color: "#F59E0B", 
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661454324598-f6e43d6dc964?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8",
    intro: "Budget-conscious user who prefers low-fee, transparent products.",
    tag: "Cost-Aware",
    color: "#14B8A6", 
  },
];


  return (
    <>

      <SectionTop  users={users}/>
      <SectionMiddle />

    </>
  )
}

export default App