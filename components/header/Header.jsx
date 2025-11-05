import "./header.css"
import logoo from "../../assets/logoo.png"

function Header() {
  return (
    <>
      <header>
        <div className="container">
            <nav className="navbar">
                <ul className="nav_list">
                <img src={logoo} alt="" />
                    <li><a href="" className="nav_link">Sounds</a></li>
                    <li><a href="" className="nav_link">Skills</a></li>
                    <li><a href="" className="nav_link">Plugins</a></li>
                    <li><a href="" className="nav_link">Studio</a></li>
                    <li><a href="" className="nav_link">Community</a></li>
                    <li><a href="" className="nav_link">Blog</a></li>
                    <li><a href="" className="nav_link">Pricing</a></li>
                </ul>
                <button className="nav_btn">Sign up</button>
            </nav>
        </div>

        <div className="header_main">
            <div className="container">
                <h2 className="header_h2">Step into the producer’s playground</h2>
                <p className="header_p">Explore the world’s best sample library and an unmatched marketplace of plugins and DAWs.</p>
                <button className="header_btn">Try free</button>
            </div>
        </div>
      </header>
    </>
  )
}

export default Header
