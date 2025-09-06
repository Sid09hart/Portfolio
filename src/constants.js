// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';


// Education Section Logo's
import HNBGULogo from './assets/education_logos/HNBGULogo.png';
import SDSUVLogo from './assets/education_logos/SDSUVLogo.webp';
import SGRRLogo from './assets/education_logos/SGRRLogo.jpg';
import SJCSLogo from './assets/education_logos/SJCSLogo.png';


// Project Section Logo's
import busyCallCollision from './assets/work_logos/busyCallCollision.png';
import fixMyRoad from './assets/work_logos/fixMyRoad.png';
import sensai from './assets/work_logos/sensai.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
    
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      
      { name: 'Material UI', logo: materialuiLogo },
     
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

 
  
  export const education = [
    {
      id: 0,
      img: HNBGULogo,
      school: "Hemwati Nandan Bahuguna Garhwal University, Srinagar",
      date: "Sept 2023 - July 2025",
      grade: "7.1 SGPA",
      desc: "I have completed my Master's degree (MCA) in Computer Applications from HNBGU University, Srinagar. During my time at HNBGU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at HNBGU University has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Master of Computer Applications - MCA",
    },
    {
      id: 1,
      img: SDSUVLogo,
      school: "Sri Dev Suman Utrakhand University, Badshahithaul",
      date: "Sept 2020 - Aug 2022",
      grade: "61.2%",
      desc: "I completed my Bachelor's degree in Mathematics from PG College, Kotdwara (affiliated with SDSUV University). During my graduation, I built a strong foundation in analytical thinking, logical reasoning, and problem-solving. Subjects like Algebra, Calculus, and Statistics enhanced my quantitative skills, while exposure to computer science fundamentals sparked my interest in programming and technology. This laid the groundwork for my transition into software development and further studies in MCA.",
      degree: "Bachelor of Science - BSC (Mathematics)",
    },
    {
      id: 2,
      img: SGRRLogo,
      school: "Sri Guru Ram Rai Public School, Kotdwara",
      date: "Apr 2018 - March 2019",
      grade: "76%",
      desc: "I completed my class 12 education from Sri Guru Ram Rai Public School, Kotdwara, under the CBSE board, where I studied Physics, Chemistry, and Mathematics.",
      degree: "CBSE(XII) - PCM ",
    },
    {
      id: 3,
      img: SJCSLogo,
      school: "St. Joseph's Convent School, Kotdwara",
      date: "Apr 2016 - March 2017",
      grade: "65.5%",
      desc: "I completed my class 10 education from  St. Joseph's Convent School, Kotdwara, under the CBSE board, where I studied Science with Computer.",
      degree: "CBSE(X), Science with Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Busy Call Collision Handling",
      description:
      "Built a WebSocket-based system to handle simultaneous call initiations between users using Redis pub/sub Implemented real-time collision detection and resolution logic to prioritize earliest callers, reducing call failures by ~80%.- Delivered dynamic UI feedback and status updates via React hooks and conditional rendering",
      image: busyCallCollision,
      tags: [ "Node.js","Redis","Socket.IO","React"],
      github: "https://github.com/Sid09hart/Busy_Call_collision_handling",
      webapp: "https://busy-call-collision-handling.vercel.app/",
    },
    {
      id: 1,
      title: "Sensai-AI Powered Career Coach",
      description:
        "A full-stack quiz-based platform designed for GATE/UGC NET students to practice previous year questions and create customized tests. The platform offers comprehensive profile stats and detailed results, helping students track and improve their preparation journey effectively.",
      image: sensai,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/codingmastr/CSPrep",
      webapp: "https://csprep.netlify.app/",
    },
    {
      id: 2,
      title: "Fix My Road",
      description:
        "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
      image: fixMyRoad,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/codingmastr/Movie-Recommendation-App",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
  ];  