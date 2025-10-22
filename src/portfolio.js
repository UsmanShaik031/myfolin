/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Usman Shaik",
  title: "Hi all, I'm Usman Shaik",
  subTitle: emoji(
    " I am a Devops & SRE Intern with hands-on experience in cloud deployment, CI/CD pipelines, automation, and scalable infrastructure. Skilled in Generative AI, Python, Java, Full Stack, and modern Devops tools, I am passionate about delivering efficient, reliable, and innovative solutions in dynamic, collaborative environments."
  ),
  resumeLink:
    "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  // github: "https://github.com/saadpasta",
  linkedin: "https://linkedin.com/in/usman-shaiik",
  gmail: "usmanshaiik2003@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "DEVOPS & SRE ENGINEER WHO LOVES TO AUTOMATE, MONITOR & BUILD FULL-STACK SOLUTIONS",
  skills: [
    emoji(
      "⚡ Automated CI/CD Pipelines that reduce deployment time and increase reliability."
    ),
    emoji("⚡ Scalable Cloud Infrastructure with Terraform and Ansible for AWS, Azure, and GCP."),
    emoji(
      "⚡ Observability & Monitoring Dashboards using Prometheus and Grafana to enhance system resilience."
    ),
    emoji(
      "⚡ Dynamic Full-Stack Solutions that connect robust backends with scalable frontends — built for speed, reliability, and intelligent automation."
    ),
    emoji(
      "⚡ AI-Driven Automation to detect issues early and improve system efficiency."
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
  // DevOps & SRE
  {
    skillName: "Jenkins",
    fontAwesomeClassname: "fab fa-jenkins"
  },
  {
    skillName: "Docker",
    fontAwesomeClassname: "fab fa-docker"
  },
  {
    skillName: "Kubernetes",
    fontAwesomeClassname: "fas fa-dharmachakra"
  },
  {
    skillName: "Terraform",
    fontAwesomeClassname: "fas fa-code-branch"
  },
  {
    skillName: "Ansible",
    fontAwesomeClassname: "fas fa-cogs"
  },
  {
    skillName: "Prometheus",
    fontAwesomeClassname: "fas fa-chart-line"
  },
  {
    skillName: "AWS",
    fontAwesomeClassname: "fab fa-aws"
  },

  // Full Stack
  {
    skillName: "React.js",
    fontAwesomeClassname: "fab fa-react"
  },
  {
    skillName: "Nest.js",
    fontAwesomeClassname: "fas fa-server"
  },
  {
    skillName: "JavaScript",
    fontAwesomeClassname: "fab fa-js"
  },
  {
    skillName: "MySQL",
    fontAwesomeClassname: "fas fa-database"
  },

  // Programming Languages
  {
    skillName: "Java",
    fontAwesomeClassname: "fab fa-java"
  },
  {
    skillName: "Python",
    fontAwesomeClassname: "fab fa-python"
  }
],
display: true // Set false to hide this section, defaults to true

};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Rajiv Gandhi University of Knowledge Technologies, R.K. Valley",
      logo: require("./assets/images/rgukt.jpeg"), // 🔗 Replace with your B.Tech logo
      subHeader: "Bachelor of Technology (B.Tech)",
      duration: "Apr 2021 - Apr 2025",
      desc: "Gained a strong foundation in DevOps, Site Reliability Engineering (SRE), and Full Stack Development, focusing on automation, cloud, and AI-driven solutions.",
      descBullets: [
        "CGPA: 8.56",
        "Worked on academic projects involving automation, AI, and web development."
      ]
    },
    {
      schoolName: "Rajiv Gandhi University of Knowledge Technologies, R.K. Valley",
      logo: require("./assets/images/rgukt.jpeg"), // 🔗 Replace with Intermediate logo (you can use same as above)
      subHeader: "Pre-University Course (Intermediate)",
      duration: "Apr 2019 - Apr 2021",
      desc: "Completed the two-year pre-university program with a focus on Mathematics, Physics, and Chemistry.",
      descBullets: [
        "CGPA: 8.34",
        "Developed early interest in software and automation systems."
      ]
    },
    {
      schoolName: "Government High School, Pakala",
      logo: require("./assets/images/scl.png"), // 🔗 Replace with your school logo
      subHeader: "Secondary School Education (10th Grade)",
      duration: "Apr 2018 - Apr 2019",
      desc: "Completed secondary education with distinction.",
      descBullets: [
        "CGPA: 10.0",
        "Excelled in academics and developed a strong interest in technology."
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, // Show Proficiency Section
  experience: [
    {
      Stack: "DevOps & SRE", // Your strongest area
      progressPercentage: "90%"
    },
    {
      Stack: "Cloud & Automation", // Terraform, Ansible, AWS, etc.
      progressPercentage: "85%"
    },
    {
      Stack: "Full Stack Development", // React.js, Nest.js, Node.js, MySQL
      progressPercentage: "80%"
    },
    {
      Stack: "Monitoring & CI/CD", // Jenkins, Prometheus, Grafana
      progressPercentage: "85%"
    },
    {
      Stack: "Programming & AI Automation", // Java, Python, Generative AI
      progressPercentage: "75%"
    },
    {
      Stack: "Java", // Java, Python, Generative AI
      progressPercentage: "95%"
    },
    {
      Stack: "Python", // Java, Python, Generative AI
      progressPercentage: "85%"
    },
  ],
  displayCodersrank: false // No codersrank badges for now
};

// Work experience section

const workExperiences = {
  display: true, // Set it to true to show the Work Experience section
  experience: [
    {
      role: "DevOps Engineer Intern",
      company: "StarAgile",
      companylogo: require("./assets/images/star.webp"),
      date: "Jan 2025 – Jul 2025",
      desc: "Worked on real-time DevOps and SRE projects focusing on automation, deployment, and monitoring.",
      descBullets: [
        "Built an automated CI/CD pipeline using Jenkins, Git, Docker, and Kubernetes to accelerate testing and deployment.",
        "Automated cloud setup with Terraform and Ansible for faster provisioning.",
        "Used Prometheus and Grafana to monitor system performance and reliability.",
        "Deployed web applications on AWS, Azure, and GCP following best practices.",
        "Explored AI-based automation to detect issues early and improve efficiency.",
        "Collaborated with teams to enhance system reliability and reduce deployment time."
      ]
    },
    {
      role: "Full Stack Developer",
      company: "Letsnotify Pvt Ltd",
      companylogo: require("./assets/images/lets.png"),
      date: "Feb 2023 – Dec 2024",
      desc: "Developed and enhanced the Lets Notify Push Notification Platform for real-time notifications and analytics.",
      descBullets: [
        "Built features like campaign creation, templates, segments, and website tracking.",
        "Developed full-stack modules using React.js, Node.js, Nest.js, MySQL, and TypeORM.",
        "Created event-based triggers and social proof features to boost engagement and retention.",
        "Implemented website tracing, analytics, and API optimization for better scalability.",
        "Conducted testing and debugging to ensure smooth deployment and reliability.",
        "Collaborated in an agile environment to deliver product features efficiently."
      ]
    },
    {
      role: "Full Stack Developer Intern",
      company: "Study Comrade Private Limited",
      companylogo: require("./assets/images/study.webp"),
      date: "Sep 2022 – Feb 2023",
      desc: "Worked on developing interactive, performance-driven web applications and internal tools.",
      descBullets: [
        "Built responsive web applications using React.js and Node.js.",
        "Developed StricBuzz, a real-time cricket platform with live scores and match updates via WebSockets.",
        "Created a Bug Tracking and Reporting System with role-based access and analytics.",
        "Improved scalability, responsiveness, and user experience through continuous refinement.",
        "Worked in an agile team to deliver reliable, user-friendly features across multiple devices."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = { 
  title: "Big Projects",
  subtitle: "A selection of AI, Full Stack, and Security projects showcasing innovation and real-time capabilities",
  projects: [
    {
      image: require("./assets/images/prj.jpg"),
      projectName: "AI Chatbot with Voice Assistant",
      projectDesc: "An intelligent chatbot integrated with voice APIs to provide real-time conversational responses and voice-enabled interactions using JavaScript and AI tools."
    },
    {
      image: require("./assets/images/prj.jpg"),
      projectName: "Android Static Analysis Framework",
      projectDesc: "A React and Java-based security analysis framework designed for detecting vulnerabilities in Android applications through static code analysis."
    },
    {
      image: require("./assets/images/prj.jpg"),
      projectName: "StricBuzz: Live Coin Toss and Score Platform",
      projectDesc: "A real-time cricket scoring and toss prediction platform built with React and Node.js, providing instant updates using WebSockets."
    },
    {
      image: require("./assets/images/prj.jpg"),
      projectName: "Java Swing-Based Real-Time Chat Application",
      projectDesc: "A desktop chat application enabling real-time communication using Java and Swing for GUI-based interaction."
    },
    {
      image: require("./assets/images/prj.jpg"),
      projectName: "Image Encryption and Decryption System",
      projectDesc: "Developed a secure image encryption and decryption algorithm in Java to protect image data through cryptographic methods."
    },
    {
      image: require("./assets/images/prj.jpg"),
      projectName: "Password Validation System with Voice Assistant",
      projectDesc: "An AI-powered password authentication system with integrated voice assistance for enhanced accessibility and security."
    },
    {
      image: require("./assets/images/prj.jpg"),
      projectName: "Chatbot for Idea Suggestions",
      projectDesc: "An NLP-based chatbot designed to suggest innovative project ideas using AI-driven conversational models."
    }
  ],
  display: true // Set false to hide this section
};


// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆"),
  subtitle: "Certifications and achievements showcasing my expertise across DevOps, AI, Cloud, and Full Stack Development.",

  achievementsCards: [
    {
      title: "DevOps Essentials",
      subtitle: "Gained hands-on experience with CI/CD pipelines, containerization, cloud deployment, and automation tools.",
      image: require("./assets/images/cert.jpg"),
      imageAlt: "DevOps Essentials Certificate",
      footerLink: []
    },
    {
      title: "Full Stack Development",
      subtitle: "Completed professional training covering both front-end (React.js) and back-end (Node.js, MySQL) technologies.",
      image: require("./assets/images/cert.jpg"),
      imageAlt: "Full Stack Development Certificate",
      footerLink: []
    },
    {
      title: "Java Programming & Advanced Java",
      subtitle: "Learned object-oriented programming, multithreading, and database integration using Java Swing and JDBC.",
      image: require("./assets/images/cert.jpg"),
      imageAlt: "Java Programming Certificate",
      footerLink: []
    },
    {
      title: "Python Programming & SQL",
      subtitle: "Built data-driven applications and automation scripts using Python and SQL for efficient data handling.",
      image: require("./assets/images/cert.jpg"),
      imageAlt: "Python and SQL Certificate",
      footerLink: []
    },
    {
      title: "Artificial Intelligence & AI Foundations",
      subtitle: "Explored machine learning, natural language processing, and AI model building for smart automation.",
      image: require("./assets/images/cert.jpg"),
      imageAlt: "AI Certificate",
      footerLink: []
    },
    {
      title: "Microsoft Azure Essentials",
      subtitle: "Learned fundamentals of Azure cloud services, virtual machines, and cloud resource management.",
      image: require("./assets/images/cert.jpg"),
      imageAlt: "Microsoft Azure Essentials Certificate",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section
};


// Blogs Section
const blogSection = {
  title: "Projects & Learning",
  subtitle:
    "I love building, experimenting, and learning new technologies across DevOps, Cloud, and Full Stack. Here are some highlights of my recent work and learning journeys.",
  displayMediumBlogs: "false", // Set to false since you don't have blogs
  blogs: [
    {
      url: "https://linkedin.com/in/usman-shaiik", // You can replace this with your GitHub link
      title: "CI/CD Automation with Jenkins, Docker, and Kubernetes",
      description:
        "Built a fully automated CI/CD pipeline for web apps using Jenkins, Docker, and Kubernetes — improving deployment speed and reliability."
    },
    {
      url: "https://linkedin.com/in/usman-shaiik", // Or link to a LinkedIn post/project
      title: "Cloud Infrastructure with Terraform & Ansible",
      description:
        "Automated cloud provisioning and deployment using Terraform and Ansible, making setups faster and scalable."
    }
  ],
  display: true // Keep this true to show the section
};


// Talks Sections

const talkSection = {
  title: "Learnings",
  subtitle: emoji(
    "I love exploring new technologies, sharing what I learn, and growing with the tech community 🚀"
  ),

  talks: [
    {
      title: "Want to know more about my work?",
      subtitle: "Explore my projects, achievements, and learning updates on LinkedIn.",
      slides_url: "",
      event_url: "https://linkedin.com/in/usman-shaiik",
      visit_label: "Visit My LinkedIn"
    }
  ],
  display: true // ✅ keep true to show section
};


// Podcast Section

const podcastSection = {
  title: emoji("Insights 💬"),
  subtitle:
    "I enjoy meaningful discussions about technology, innovation, and career growth — learning from others while sharing my own experiences.",
  podcast: [],
  display: true
};


// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Lets Collaborate 🚀"),
  subtitle:
    "I’m always excited to discuss new projects, tech ideas, and collaborations. Whether it’s DevOps, Cloud, or Full Stack — let’s build something great together!",
  number: "+91-7075505956",
  email_address: "usmanshaiik2003@gmail.com"
};


// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
