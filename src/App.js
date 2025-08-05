import { ReactComponent as Logo } from "./images/logo.svg";
import RenameImg from "./images/Rename.png";

function App() {
  return (
    <div className="app">
      <NavBar />
      <HeroSection />
    </div>
  );
}

function NavBar() {
  return (
    <nav>
      <div>
        <Logo width={30} height={30} />
        <span className="">Yusuf</span>
      </div>
      <ul className="navBox">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">Works</a>
        </li>
        <li>
          <a href="#">About me</a>
        </li>
        <li>
          <a href="#">Contacts</a>
        </li>
      </ul>
    </nav>
  );
}

function HeroSection() {
  return (
    <div className="Hero-section-box">
      <div className="Hero-text">
        <h1>
          Yusuf is a <span>Software Engineer</span> and{" "}
          <span>front-end developer</span>
        </h1>
        <p>I crafts responsive websites where technologies meet creativity</p>
        <button className="btn">Contact me!!</button>
      </div>
      <div>
        <img src={RenameImg} alt="HeroSectionImage" />
      </div>
    </div>
  );
}

export default App;
