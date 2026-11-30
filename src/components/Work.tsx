import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface WorkProject {
  name: string;
  category: string;
  description: string;
  tech: string;
  link?: string;
  webpage?: string;
  video?: string;
  image?: string;
}

const Work = () => {
  useGSAP(() => {
  function getTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    return rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: () => `+=${getTranslateX()}`,
      scrub: true,
      pin: true,
      id: "work",
      invalidateOnRefresh: true,
    },
  });

  timeline.to(".work-flex", {
    x: () => -getTranslateX(),
    ease: "none",
  });

  // Scroll progress bar
  timeline.to(".work-scroll-progress", {
    scaleX: 1,
    ease: "none",
  }, 0);

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-scroll-track">
        <div className="work-scroll-progress" />
      </div>
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {([
            {
              name: "AI Medical Voice Agent",
              category: "Full Stack / AI",
              description:
                "A full-stack AI medical consultation platform with 10 specialized voice agents (Cardiologist, Dermatologist, etc.) using Vapi AI and ElevenLabs for real-time patient-doctor voice conversations. Integrates Google Gemini via OpenRouter for symptom-based doctor matching and auto-generated structured medical reports.",
              tech: "Next.js, TypeScript, Vapi AI, Gemini, Clerk, Neon, Drizzle ORM",
              link: "https://github.com/sumitdiwaka/AI-Medical-Voice-Agent",
              webpage: "https://ai-medical-voice-agent-sable.vercel.app",
              image: "/images/ai-medical-voice-agent.png",
            },
            {
              name: "Video-Chat App",
              category: "Full Stack / Real-Time",
              description:
                "A full-stack real-time communication platform with one-on-one and group video/audio calls, live messaging, and channel-based team collaboration. ",
              tech: "React, Node.js, Express.js, MongoDB, Clerk, Stream, TailwindCSS",
              link: "https://github.com/sumitdiwaka/video-chat-app",
              webpage: "http://video-chat-app-frontend-alpha.vercel.app",
              image: "/images/Videochat.png",
            },
            {
              name: "ShopWave",
              category: "Full Stack / E-Commerce",
              description:
                "A multi-vendor e-commerce marketplace with dedicated Customer, Vendor, and Administrator dashboards, letting entrepreneurs and small businesses set up online shops and reach customers across India.",
              tech: "React, Node.js, Express.js, MongoDB, TailwindCSS, Razorpay, Cloudinary",
              link: "https://github.com/sumitdiwaka/SHOPWAVE",
              webpage: "https://shopwave-chi.vercel.app",
              image: "/images/vendor.png",
            },
            {
              name: "GolfGives",
              category: "Full Stack / Fintech",
              description:
                "A web app combining golf performance tracking with a subscription-based prize draw and charitable giving — users enter scores to join monthly draws, win rewards, and contribute to selected charities.",
              tech: "React, Node.js, Express.js, MongoDB, TailwindCSS, Stripe",
              link: "https://github.com/sumitdiwaka/Digital-Heroes-Golf",
              webpage: "https://digital-heroes-golf.vercel.app",
              image: "/images/GolfService.png",
            },
          {
  name: "Digital Heroes Web-to-Print Platform",
  category: "Full Stack / Web-to-Print",
  description:
    "A full-stack web-to-print platform for stickers and labels with a product configurator, live pricing with volume discounts, and an in-browser designer that enforces bleed, trim and safe zones. Includes proof versioning with an approval gate, CSV variable-data merge, role-based customer and admin panels, and a production pipeline from quote to completed order.",
  tech: "React, Vite, Tailwind CSS, Three.js, Node.js, Express.js, MongoDB, JWT, Zod, Nodemailer",
  link: "https://github.com/babypushpa84369-cmd/BackendDigitalHeros",
  webpage: "https://digital-heroes-stickers.vercel.app",
  image: "/images/digital-heroes.png",
},
            {
              name: "AI Music Generator",
              category: "AI / Full Stack",
              description:
                "A web app using an LSTM neural network to generate original musical melodies, with user auth, a dashboard to save generated songs, and an in-browser player with real-time visualization.",
              tech: "Python, Flask, SQLite, HTML, TailwindCSS, JavaScript",
              link: "https://github.com/sumitdiwaka/Music-Generation-Using-LSTM",
              image: "/images/aimusic.png",
            },
          ] as WorkProject[]).map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                {project.description && <p>{project.description}</p>}
                <h4>Tools and features</h4>
                <p>{project.tech}</p>
                {"link" in project && project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                    className="work-project-link"
                  >
                    View GitHub
                  </a>
                )}
                {"webpage" in project && project.webpage && (
                  <a
                    href={project.webpage}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                    className="work-project-link"
                  >
                    View Webpage
                  </a>
                )}
              </div>
              <WorkImage
                image={"image" in project && project.image ? project.image : "/images/placeholder.webp"}
                alt={project.name}
                video={"video" in project ? project.video : undefined}
                link={"webpage" in project ? project.webpage : "link" in project ? project.link : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
