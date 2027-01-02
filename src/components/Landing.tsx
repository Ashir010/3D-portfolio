import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { TbNotes } from "react-icons/tb";
import HoverLinks from "./HoverLinks";
import SocialIcons from "./SocialIcons";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-info">
            <p>Hello! I'm</p>
            <h1>Ashir Kulshrestha</h1>
            <p className="landing-role">Software Developer</p>
            <a
              className="landing-resume-button"
              href="/Ashir_Kulshrestha_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <HoverLinks text="VIEW RESUME" />
              <span>
                <TbNotes />
              </span>
            </a>
            <SocialIcons />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
