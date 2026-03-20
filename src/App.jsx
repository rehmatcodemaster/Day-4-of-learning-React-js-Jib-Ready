import React from 'react'

const App = () => {
  //  function changeUser(){
  //   console.log("User Changed");
  //  }
  //  function mouseEnter(){
  //   console.log("Mouse is Entered");
  //  }
  //  function inputChange(){
   
  //  }
  return (
    <div>
      {/* <h1>Hello,Rehmat Ullah </h1> */}
      {/* <button onClick={function(){
          console.log("Hello Rehmat Ullah");
      }} >Handle user </button> */}
      {/* <button onClick={()=>{
          console.log("Arrow Functions");
      }} >ArroW Functions </button> */}


      {/* <input onChange={function(){
        inputChange()
      }} type="text" placeholder='Enter Name' /> */}

      <div
      onMouseMove={(elem)=>{
        console.log(elem.clientY);
        
      }}
       
      className="box">
        
      </div>

    </div>
  )
}

export default App
