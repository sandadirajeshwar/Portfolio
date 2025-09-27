import React, { useRef } from 'react'
import './contact.css'
import FacebookIcon from '../../assets/facebook-icon.png'
import InstagramIcon from '../../assets/instagram-icon.png'
import LinkedinIcon from '../../assets/limkedin-icon.png'
import TwitterIcon from '../../assets/twitter-icon.png'
import emailjs from '@emailjs/browser';

export default function Contact() {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_h3hu29i', 'template_h8o8ya2', form.current, {
        publicKey: '28Om74-y1cXJOHlfD',
      })
      .then(
        () => {
          console.log('SUCCESS!');
          alert('Email Sent !')
          e.target.reset();
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };
  return (
    <section id='contactContainer'>
            <h1 className='contactTitle'>Contact Me</h1>
            <form className='contactForm' ref={form} onSubmit={sendEmail}>
                <input type='text' className='name' placeholder='Your Name' name='from_name'/>
                <input type='email' className='email' placeholder='Your Email' name='from_email'/>
                <textarea className='msg' name='message' rows='5' placeholder='Your Message'></textarea>
                <button type='submit' value='Send' className='sumbitBtn'>Submit</button>
            </form>
            <div className='links'>
                <img src={FacebookIcon} className='link' alt='FacebookIcon'/>
                <img src={InstagramIcon} className='link' alt='InstagramIcon'/>
                <img src={LinkedinIcon} className='link' alt='LinkedinIcon'/>
                <img src={TwitterIcon} className='link' alt='TwitterIcon'/>
            </div>
    </section>
  )
}

