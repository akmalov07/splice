import './main.css'
import abo2 from '../../assets/main_img1.png'
import abo1 from '../../assets/main_img2.png'
import icon1 from '../../assets/icon1.png'
import icon2 from '../../assets/icon2.png'
import icon3 from '../../assets/icon3.png'



function Main() {
  return (
    <>
      <main>
        <div className="container">
            <h2 className="about">About Catalog</h2>
            <div className="abo">
                <div className="abo1">
                    <h2>A catalog so deep, it’s dangerous.</h2>
                    <p>Expertly created and curated samples in any style imaginable. Start swimming in sound.</p>
                    <button>Explore Sounds</button>
                </div>
                <div className="abo2">
                    <img src={abo2} alt="" />
                </div>
            </div>

            <div className="abo">
                <div className="abo2">
                    <img src={abo1} alt="" />
                </div>
                
                <div className="ono">
                    <h2>A workflow that actually flows.</h2>
                    <p> Preview samples in your track’s key and tempo, drag and drop sounds into your DAW, and organize your favorite samples, MIDI and presets in one place.</p>
                    <button>Workflow</button>
                </div>
            </div>

            <ul className="icons">
                <li className='icons_li'>
                    <img src={icon1} alt="" />
                    <h3>I can always find what I’m looking for on Splice, whether it’s the exact sound I want or just a bit of inspiration.</h3>
                    <p>Andrew Huang</p>
                </li>
                <li className='icons_li'>
                    <img src={icon2} alt="" />
                    <h3>Finally a way to buy plugins that works. By paying a little at a time, producers can get legit access to the top VSTs.</h3>
                    <p>KSHMR</p>
                </li>
                <li className='icons_li'>
                    <img src={icon3} alt="" />
                    <h3>It’s been fun to dive into Splice’s creator community and explore tools that support my own creative process.</h3>
                    <p>Kesha Lee</p>
                </li>
            </ul>
        </div>
      </main>
    </>
  )
}

export default Main
