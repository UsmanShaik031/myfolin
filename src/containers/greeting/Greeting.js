import React, { useContext } from "react";
import { Fade } from "react-reveal";
import emoji from "react-easy-emoji";
import "./Greeting.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
import jsFramework from "../../assets/images/skill.svg"; // Your illustration
import googleIcon from "../../assets/images/googleAssistantLogo.webp"; // ✅ Add this SVG in /assets/icons/

export default function Greeting() {
  const { isDark } = useContext(StyleContext);

  if (!greeting.displayGreeting) return null;

  return (
    <Fade bottom duration={1000} distance="40px">
      <section className="greet-main" id="greeting">
        <div className="greeting-main">
          {/* Left side — text and buttons */}
          <div className="greeting-text-div">
            <h1 className={isDark ? "dark-mode greeting-text" : "greeting-text"}>
              {/* 🟢 Google icon before title */}
              <img
                src={googleIcon}
                alt="Google icon"
                className="google-icon"
              />
              {greeting.title} <span className="wave-emoji">{emoji("👋")}</span>
            </h1>

            <p
              className={
                isDark
                  ? "dark-mode greeting-text-p"
                  : "greeting-text-p subTitle"
              }
            >
              {greeting.subTitle}
            </p>

            <SocialMedia />

            <div className="button-greeting-div">
              <Button text="Contact me" href="#contact" />
              {greeting.resumeLink && (
                <a
                  href={require("./resume.pdf")}
                  download="Resume.pdf"
                  className="download-link-button"
                >
                  <Button text="Download my resume" />
                </a>
              )}
            </div>
          </div>

          {/* Right side — SVG illustration */}
          <div className="greeting-image-div">
            <img
              src={jsFramework}
              alt="Developer Illustration"
              className="greeting-illustration"
            />
          </div>
        </div>
      </section>
    </Fade>
  );
}
