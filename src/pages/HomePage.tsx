import React from 'react'
import '../styles/HomePage.css'  

export default function HomePage() {
  return (
    <>
     
      <section>

        {/* Navbar Section */}
        <nav className="navbar">
          <div className="leftSection">
            <img className="img" id='img1' src="./src/assets/homepage.png" alt="homepage"></img>
            <img className="img" id='img2' src="./src/assets/homeicon.png" alt="homeicon"></img>

            <div className='searchContainer'>
            <img  id='img3'src="./src/assets/search.png" alt="search"></img>
            <span id='searchText'>What do you want to play ?</span>
            <div></div><div></div><div></div><div></div><div></div><div></div><div></div>
            <span className='divider'>|</span>
            <img className="img" id='img4' src="./src/assets/browser.png" alt="browser"></img>
            </div>
          </div>


          <div className='centerSection'>
            <a className="navlink" id='Premium' href="#Home">Premium</a>
            <a className="navlink" id='support' href="#Support">Support</a>
            <a className="navlink" id='download' href="#Download">Download</a>
          </div>
        

          <div className='rightSection'>
            <span className='divider'>|</span>
            <img className="img" id='img5' src="./src/assets/install.png" alt="install"></img>
            <a className="navlink" id='install' href="#Install">Install App</a>
            <a className="navlink" id='signuplabel' href="#Signup">Sign up</a>
            <div className='loginButton'>
              <a  id='loginlink' href="#Login">Log in</a>
            </div>
          </div>
   
        </nav>
      </section>
    </>
  )
}
