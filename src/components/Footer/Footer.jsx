import React from 'react'
import "./Footer.css"
import { FaLinkedin,FaGithub } from 'react-icons/fa'

function Footer() {
  return (
    <div className='footer'>
      &copy; 2025 Shop.in
      <br />
      <p> Design &  Developed by Mamta Chauhan</p>   
      <div className='social-icons'>
        <a href="https://www.linkedin.com/in/mamta-chauhan-66062b2ab/"
        target='_blank'
        rel='noopener noreferre'
        >
          <FaLinkedin/>
        </a>
        <a href="https://github.com/mamta2124"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />

        </a>

       </div>     
    </div>
  )
}

export default Footer