// import React from 'react'

// function App() {

//   const [color,setColor]= useState("")

//   return (
//     <div style ={{display :"grid" , gridTemplateColumns :"repeat(3)"}} >
//       <div onClick={handleClick} style ={{height :80, backgroundColor ?"yellow":"white" , borderRadius :"1px"}}>1</div>
//       <div onClick={handleClick} style ={{height :80, backgroundColor :"yellow" , borderRadius :"1px"}}>2</div>
//       <div onClick={handleClick} style ={{height :80, backgroundColor :"yellow" , borderRadius :"1px"}}>3</div>
//       <div onClick={handleClick} style ={{height :80, backgroundColor :"yellow" , borderRadius :"1px"}}>4</div>
//       <div onClick={handleClick} style ={{height :80, backgroundColor :"yellow" , borderRadius :"1px"}}>5</div>
//       <div onClick={handleClick}style ={{height :80, backgroundColor :"yellow" , borderRadius :"1px"}}>6</div>
//       <div onClick={handleClick} style ={{height :80, backgroundColor :"yellow" , borderRadius :"1px"}}>7</div>
//       <div onClick={handleClick} style ={{height :80, backgroundColor :"yellow" , borderRadius :"1px"}}>8</div>
//       <div onClick={handleClick} style ={{height :80, backgroundColor :"yellow" , borderRadius :"1px"}}>9</div>
   
//     </div>
//   )
// }

// export default App


import React from 'react'
import { useState } from 'react'

function App() {

  const [color, setColor]= useState("white")
  const [color1, setColor1]= useState("white")
  const [color2, setColor2]= useState("white")
  const [color3, setColor3]= useState("white")
  const [color4, setColor4]= useState("white")
  const [color5, setColor5]= useState("white")
  const [color6, setColor6]= useState("white")
  const [color7, setColor7]= useState("white")
  return (
    <div>
      <div onClick ={()=> setColor(color === "yellow" ? "white" : "yellow") } style={{width : 50 , height :50, background:color, gap:"5px"}}>1</div>
      <div onClick ={()=> setColor1(color1 === "yellow" ? "white" : "yellow")} style={{width : 50 , height :50, background:color1}}>2</div>
      <div onClick ={()=> setColor2(color2 === "yellow" ? "white" : "yellow")} style={{width : 50 , height :50, background:color2}}>3</div>
      <div onClick ={()=> setColor3(color3 === "yellow" ? "white" : "yellow")} style={{width : 50 , height :50, background:color3}}>4</div>
      <div onClick ={()=> setColor4(color4 === "yellow" ? "white" : "yellow")} style={{width : 50 , height :50, background:color4}}>5</div>
      <div onClick ={()=>setColor5(color5 === "yellow" ? "white" : "yellow")} style={{width : 50 , height :50, background:color5}}>6</div>
      <div onClick ={()=> setColor6(color6 === "yellow" ? "white" : "yellow")} style={{width : 50 , height :50, background:color6}}>7</div>
      <div onClick ={()=> setColor7(color7 === "yellow" ? "white" : "yellow")} style={{width : 50 , height :50, background:color7}}>8</div>
      {/* <div onClick ={()=> setColor("yellow")} style={{width : 50 , height :50, background:color}}>9</div> */}
      
    </div>
  )
}

export default App