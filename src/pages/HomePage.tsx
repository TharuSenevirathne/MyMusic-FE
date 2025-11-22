import React from "react";
import "../styles/HomePage.css";

export default function HomePage() {
  return (
    <>
      <section>
        {/* Navbar */}
        <nav className="navbar">
          <div className="leftSection">
            <img className="img" id="img1" src="./src/assets/homepage.png" alt="homepage" />
            <img className="img" id="img2" src="./src/assets/homeicon2.png" alt="homeicon" />

            <div className="searchContainer">
              <img id="img3" src="./src/assets/search.png" alt="search" />
              <span id="searchText">What do you want to play?</span>
              <span className="divider1">|</span>
              <img className="img" id="img4" src="./src/assets/browser.png" alt="browser" />
            </div>
          </div>

          <div className="centerSection">
            <a className="navlink" href="#Premium">Premium</a>
            <a className="navlink" href="#Support">Support</a>
            <a className="navlink" href="#Download">Download</a>
          </div>

          <div className="rightSection">
            <span className="divider2">|</span>
            <img className="img" id="img5" src="./src/assets/download2.png" alt="install" />
            <a className="navlink" href="#Install">Install App</a>
            <a className="navlink" href="#Signup">Sign up</a>

            <div className="loginButton">
              <a id="loginlink" href="#Login">Log in</a>
            </div>
          </div>
        </nav>

        <div className="mainContainer">
          {/* Left Sidebar */}
          <div className="leftContainer">
            <div className="leftContent">
              <div className="yourLibraryRow">
                <h1 className="leftHeading">Your Library</h1>
                <img src="./src/assets/plus1.png" id="plus" alt="plus" />
              </div>

              <div className="playlistBox">
                <h3>Create your first playlist</h3>
                <p>It’s easy, we’ll help you</p>
                <button>Create playlist</button>
              </div>

              <div className="podcastBox">
                <h3>Let’s find some podcasts to follow</h3>
                <p>We’ll keep you updated on new episodes</p>
                <button>Browse podcasts</button>
              </div>

              <div className="footernavi">
                <a href="#Legal" className="footerlink">Legal </a>
                <a href="#Safety" className="footerlink">Safety & Privacy Center </a>
                <a href="#Policy" className="footerlink">Privacy Policy </a>
                <a href="#Cookies" className="footerlink">Cookies </a>
                <a href="#About" className="footerlink">About Ads </a>
                <a href="#Accessibility" className="footerlink">Accessibility</a>
              </div>
            </div>
          </div>

          {/* Right Area */}
          <div className="rightContainer">

            {/* Trending Songs */}
            <h1 className="sectionTitle">Trending songs</h1>
            <h2 className="showAllTitle">Show All</h2>
            <div className="trendingContainer">
        
              <div className="songCard">
                <img src="./src/assets/song1.png" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Attention</h3>
                <p className="artist">Charlie Puth</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song5.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Clam Down</h3>
                <p className="artist">Selena Gomez , Rema</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song4.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Friends</h3>
                <p className="artist">Anne Marie , Marshmello</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song6.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Side To Side</h3>
                <p className="artist">Ariana Grande , Nicki Minaj</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song3.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Alone</h3>
                <p className="artist">Alan Walker</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song7.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Perfect</h3>
                <p className="artist">Ed Sheeran</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song2.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Let Me Down Slowly</h3>
                <p className="artist">Alec Benjamin</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song8.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Girls Like You</h3>
                <p className="artist">Maroon 5</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song9.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Baby</h3>
                <p className="artist">Justin Bieber</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song10.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Dandelions</h3>
                <p className="artist">Ruth B.</p>
              </div>
            </div><br></br>

            {/* Popular Artists */}
            <h1 className="sectionTitle">Popular Artists</h1>
            <h2 className="showAllTitle">Show All</h2>
            <div className="trendingContainer">
        
              <div className="songCard">
                <img src="./src/assets/song1.png" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Attention</h3>
                <p className="artist">Charlie Puth</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song5.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Clam Down</h3>
                <p className="artist">Selena Gomez , Rema</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song4.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Friends</h3>
                <p className="artist">Anne Marie , Marshmello</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song6.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Side To Side</h3>
                <p className="artist">Ariana Grande , Nicki Minaj</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song3.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Alone</h3>
                <p className="artist">Alan Walker</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song7.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Perfect</h3>
                <p className="artist">Ed Sheeran</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song2.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Let Me Down Slowly</h3>
                <p className="artist">Alec Benjamin</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song8.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Girls Like You</h3>
                <p className="artist">Maroon 5</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song9.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Baby</h3>
                <p className="artist">Justin Bieber</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song10.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Dandelions</h3>
                <p className="artist">Ruth B.</p>
              </div>
            </div><br></br>


          {/* Popular Albums & Singles */}
          <h1 className="sectionTitle">Popular album & Singles</h1>
            <h2 className="showAllTitle">Show All</h2>
            <div className="trendingContainer">
        
              <div className="songCard">
                <img src="./src/assets/song1.png" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Attention</h3>
                <p className="artist">Charlie Puth</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song5.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Clam Down</h3>
                <p className="artist">Selena Gomez , Rema</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song4.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Friends</h3>
                <p className="artist">Anne Marie , Marshmello</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song6.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Side To Side</h3>
                <p className="artist">Ariana Grande , Nicki Minaj</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song3.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Alone</h3>
                <p className="artist">Alan Walker</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song7.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Perfect</h3>
                <p className="artist">Ed Sheeran</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song2.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Let Me Down Slowly</h3>
                <p className="artist">Alec Benjamin</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song8.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Girls Like You</h3>
                <p className="artist">Maroon 5</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song9.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Baby</h3>
                <p className="artist">Justin Bieber</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song10.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Dandelions</h3>
                <p className="artist">Ruth B.</p>
              </div>
            </div><br></br>



          {/* Popular Radio */}
          <h1 className="sectionTitle">Popular Radio</h1>
            <h2 className="showAllTitle">Show All</h2>
            <div className="trendingContainer">
        
              <div className="songCard">
                <img src="./src/assets/song1.png" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Attention</h3>
                <p className="artist">Charlie Puth</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song5.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Clam Down</h3>
                <p className="artist">Selena Gomez , Rema</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song4.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Friends</h3>
                <p className="artist">Anne Marie , Marshmello</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song6.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Side To Side</h3>
                <p className="artist">Ariana Grande , Nicki Minaj</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song3.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Alone</h3>
                <p className="artist">Alan Walker</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song7.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Perfect</h3>
                <p className="artist">Ed Sheeran</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song2.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Let Me Down Slowly</h3>
                <p className="artist">Alec Benjamin</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song8.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Girls Like You</h3>
                <p className="artist">Maroon 5</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song9.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Baby</h3>
                <p className="artist">Justin Bieber</p>
              </div>

              <div className="songCard">
                <img src="./src/assets/song10.jpeg" className="songImg" />
                <div className="playButton">
                <img src="./src/assets/playbutton.png" alt="play" />
                </div>
                <h3 className="songTitle">Dandelions</h3>
                <p className="artist">Ruth B.</p>
              </div>
            </div><br></br>



          </div>
        </div>
      </section>
    </>
  );
}
