import React from 'react'

function Card(props) {
  return (
    <>
    <div style={{border:"1px solid black", justifyContent:"center"}}>
        <img src={props.img} alt=""></img>
        <p>name:{props.movie}</p>
        <p>rating:{props.rating}</p>

    </div>
    </>
    
  )
}


export default Card