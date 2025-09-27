import React from 'react'
import './works.css'
import { Link } from 'react-scroll'

export default function Works() {
  return (
    <section id='works'>
        <h2 className='worksTitle'>My Portfolio</h2>
        <span className='worksDesc'>A showcase of projects I’ve built, ranging from modern web apps to
        responsive designs and scalable solutions. Each project reflects my
        skills in full-stack development, UI/UX, and app development.</span>
        <div className='worksImgs'>
            <img src='https://images.unsplash.com/photo-1522202176988-66273c2fd55f' alt='portfolio1' className='worksImg'/>
            <img src='https://images.unsplash.com/photo-1505685296765-3a2736de412f' alt='portfolio1' className='worksImg'/>
            <img src='https://images.unsplash.com/photo-1519389950473-47ba0277781c' alt='portfolio1' className='worksImg'/>
            <img src='https://images.unsplash.com/photo-1481277542470-605612bd2d61' alt='portfolio1' className='worksImg'/>
            <img src='https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.indiamart.com%2Fproddetail%2Faluminum-section-work-11680576962.html%3Fsrsltid%3DAfmBOoqX_sSctG-SOA2YnrsIw6mOuvrikyxR22PMb9SAuf9V-ujrQbmM&psig=AOvVaw3s1ZcnhFDRrtnnnT2QZ6k_&ust=1758952782844000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMi12_Lf9Y8DFQAAAAAdAAAAABAE' alt='portfolio1' className='worksImg'/>
            <img src='https://images.unsplash.com/photo-1521791136064-7986c2920216' alt='portfolio1' className='worksImg'/>
        </div>
        <Link><button className='worksbtn'>See More</button></Link>
    </section>
  )
}
 