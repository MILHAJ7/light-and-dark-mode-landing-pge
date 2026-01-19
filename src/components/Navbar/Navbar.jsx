import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo-black.png'
import logo_light from '../../assets/logo-white.png'
import search_icon_light from '../../assets/search-w.png'
import search_icon_dark from '../../assets/search-b.png'
import toggle_light from '../../assets/night.png'
import toggle_dark from '../../assets/day.png'



const Navbar = ({theme,setTheme}) => {

    const toggle_mode =()=>{
       theme === 'light' ? setTheme('dark') : setTheme('light');

    }
  return (
   
        <div className={`Navbar ${theme}`}>
       <img src={theme === 'light' ? logo : logo_light} alt="" className='logo'/>
       <ul>
        <li className={theme}>home</li>
        <li className={theme}>products</li>
        <li className={theme}>about</li>
        <li className={theme}>contact</li>
       </ul>
       
       <div className={`search-box ${theme}`}>
        <input type="text" placeholder='search' className={theme} />
        <img src={theme === 'light' ? search_icon_light : search_icon_dark} alt="" />
       </div>
       

       <img onClick={toggle_mode} src={theme === 'light' ? toggle_light : toggle_dark} alt=""  className='toggle-icon'/>
       </div>
  
  )
}

export default Navbar