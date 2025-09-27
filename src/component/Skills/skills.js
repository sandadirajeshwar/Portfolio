import React from 'react'
import './skills.css'
import UIUX from '../../assets/UIUX.png'
import app from '../../assets/app.png'
import fullStack from '../../assets/fullStack.png'

export default function Skills() {
  return (
    <section id='skills'>
        <span className='skillTitle'>What I Do</span>
        <span className='skillDesc'>I create modern, responsive, and scalable solutions that bring ideas to life.
            From web development to UI design and app development, I focus on delivering seamless digital experiences.</span>
        <div className='skillBars'>
            <div className='skillBar'>
                <img src={UIUX} alt='uiux' className='skillBarImg' />
                <div className='skillBarText'>
                    <h1 className='h1'>UI/UX Design</h1>
                    <p className='p1'>I design clean, user-friendly interfaces that ensure great user experiences.</p>
                </div>
            </div>
            <div className='skillBar'>
                <img src={app} alt='app' className='skillBarImg' />
                <div className='skillBarText'>
                    <h1 className='h1'>App Development</h1>
                    <p className='p1'>I build scalable mobile applications tailored to user needs and modern technologies.</p>
                </div>
            </div>
            <div className='skillBar'>
                <img src={fullStack} alt='fullStack' className='skillBarImg' />
                <div className='skillBarText'>
                    <h1 className='h1'>Full-Stack Development</h1>
                    <p className='p1'>From frontend to backend, I deliver complete end-to-end solutions.</p>
                </div>
            </div>
        </div>
    </section>
  )
}
 