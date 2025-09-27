import React from 'react'
import './intro.css'
import bg1 from '../../assets/bg.png'
import hire from '../../assets/hire.png'
import {Link} from 'react-scroll'

const Intro = () => {
  return (
    <section id='intro'>
      <div className='introContent'>
        <span className='hello'>Hello,</span>
        <span className='introText'>I'm <span className='introName'>Rajeh</span> <br/>Full Stack Developer</span>
        <p className='introPara'>A Full-Stack Developer builds and manages both the frontend and backend of web applications, 
          delivering complete end-to-end solutions.</p>
        <Link>
          <button className='btn'>
            <img src={hire} alt='hire' className='hire'/>Hire Me
          </button>
        </Link>
      </div>
      <img src={bg1} alt='bg' className='bg'/>
    </section>
  );
}

export default Intro