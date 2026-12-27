import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { TbNotes } from "react-icons/tb";
import HoverLinks from "./HoverLinks";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              ASHIR
              <br />
              <span>KULSHRESTHA</span>
            </h1>
            <a
              className="landing-resume-button"
              href="/Ashir_Resume_2.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <HoverLinks text="VIEW RESUME" />
              <span>
                <TbNotes />
              </span>
            </a>
          </div>
          <div className="landing-info">
            <h3>Software</h3>
            <h2>Developer</h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
