import "./App.css";
import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaGlobe
} from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

function App() {
  return (

    
    <div className="app">

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <div className="card">

        <div className="cover"></div>

        <img
          src="./nico.jpg"
          alt="profile"
          className="profile"
        />

        <h1>NIHAL MV</h1>
<div className="typing">
 <TypeAnimation
sequence={[
  "Web Designer",
  2000,
  "Mern Stack Developer",
  2000,
  "React Developer",
  2000,
  "Content Creator",
  2000,
]}  repeat={Infinity}
/>
</div>

        <p className="location">📍 Kerala, India</p>

       <a
  href="https://www.instagram.com/niihalnico/"
  className="link"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaInstagram />
  <span>Instagram</span>
  ➜
</a>

        <a
  href="https://linkedin.com/in/nihal-mv-dev/"
  className="link"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaLinkedin />
  <span>LinkedIn</span>
  ➜
</a>
<a
  href="https://github.com/nihalmv-ops/"
  className="link"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaGithub />
  <span>GitHub</span>
  ➜
</a>
<a
  href="https://premium-portfolio-blond.vercel.app/"
  className="link"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaGlobe />
  <span>Portfolio</span>
  ➜
</a>

      </div>

    </div>
  );
}

export default App;