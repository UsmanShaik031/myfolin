import React, { useContext } from "react";
import "./Podcast.scss";
import { podcastSection } from "../../portfolio";
import { Fade } from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import jsFramework from "../../assets/images/contactMail.webp"; // ✅ SVG Illustration

export default function Podcast() {
  const { isDark } = useContext(StyleContext);

  if (!podcastSection)
    console.error("podcastSection object for Podcast section is missing");

  if (!podcastSection.display) return null;

  return (
    <Fade bottom duration={1000} distance="20px">
      <section className="main" id="podcast">
        <div className="podcast-container">
          {/* 🖼️ Left side — SVG illustration */}
          <div className="podcast-image-div">
            <img
              src={jsFramework}
              alt="Podcast Illustration"
              className="podcast-illustration"
            />
          </div>

          {/* 🎧 Right side — text and embedded podcasts */}
          <div className="podcast-content">
            <div className="podcast-header">
              <h1 className="podcast-header-title">{podcastSection.title}</h1>
              <p
                className={
                  isDark
                    ? "dark-mode podcast-header-subtitle"
                    : "subTitle podcast-header-subtitle"
                }
              >
                {podcastSection.subtitle}
              </p>
            </div>

            <div className="podcast-main-div">
              {podcastSection.podcast.map((podcastLink, i) => (
                <div key={i}>
                  <iframe
                    className="podcast"
                    src={podcastLink}
                    frameBorder="0"
                    scrolling="no"
                    title={`Podcast-${i}`}
                  ></iframe>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Fade>
  );
}
