import React from 'react'
import './navbar.css'
import logo from '../../assets/logo.png'
import contactImg from '../../assets/contact.png'
import {Link as ScrollLink} from 'react-scroll'

const Navbar = () => {
  return (
    <nav className='navbar'>
        <img src={logo} alt='logo' className='logo'/>
        <div className='desktopMenu'>
            <ScrollLink activeClass='active' to='intro' spy={true} smooth={true} offset={-100} duration={500} className="desktopMenuItems">Home</ScrollLink>
            <ScrollLink activeClass='active' to='skills' spy={true} smooth={true} offset={-100} duration={500} className="desktopMenuItems">About</ScrollLink>
            <ScrollLink activeClass='active' to='works' spy={true} smooth={true} offset={-50} duration={500} className="desktopMenuItems">Portfolio</ScrollLink>
            <ScrollLink activeClass='active' to='contactContainer' spy={true} smooth={true} offset={-50} duration={500} className="desktopMenuItems">Client</ScrollLink>

        </div>
        <button className='desktopButton' onClick= {() => {
          document.getElementById('contactContainer').scrollIntoView({behavior: 'smooth'})
        }}>
            <img src={contactImg} alt='contact' className='contact'/>
            Contact Me
        </button>
    </nav>
  )
}

export default Navbar