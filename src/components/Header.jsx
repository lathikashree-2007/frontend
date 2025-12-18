import React from 'react'
import ReactLogo from '../assets/react.svg'
import { Link } from 'react-router-dom'
function Header() {
    
  return (
    <>
    <header atyle={{display:"flex",justifyContent:"sapce-evenly"}}>
        <img src={ReactLogo} alt="logo"/>
        <nav>
            <Link to={'/about'}>About</Link>
            <Link to={'/'}>Home</Link>
            <Link to={'/products'}>Products</Link>
            <Link to={'/signin'}>SignIn</Link>
            <Link to={'/signup'}>SignUp</Link>

        </nav>
    </header>
    </>
  )
}

export default Header