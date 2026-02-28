import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {
  personalInfo = {
    name: 'Aryan Karpe',
    headline: 'Full Stack Java Developer | Spring Boot & Angular | Aspiring Software Engineer & Data Scientist',
    email: 'karpearyan939@gmail.com',
    location: 'Pune, Maharashtra, India',
    github: 'https://github.com/aryankarpe14',
    linkedin: 'https://www.linkedin.com/in/aryankarpe/',
    portfolio: 'https://aryankarpe.netlify.app/'
  };

  aboutMe = `I am currently an IT Engineering student at the International Institute of Information Technology, Pune, and a Diploma graduate in Information Technology from Amrutvahini Polytechnic, Sangamner. I have a strong interest in software development and emerging technologies.

I specialize in Java Full Stack Development and have hands-on experience building web applications using Spring Boot, Hibernate, and Angular. I enjoy developing real-world projects that solve practical problems, especially in areas like education systems, healthcare, agriculture, and security.

I have also worked on AI-based projects such as an Intrusion Detection System for Agricultural IoT devices. Currently, I am improving my Data Structures & Algorithms, learning Data Science concepts, and strengthening backend development skills. My goal is to become a skilled software engineer and later grow into a data scientist.`;

  skills = {
    programming: ['Java', 'Python (Basics)', 'C++', 'PHP', 'SQL'],
    frontend: ['HTML5', 'CSS3', 'JavaScript', 'Angular', 'Bootstrap'],
    backend: ['Core Java', 'Advanced Java (JDBC, Servlets, JSP)', 'Spring Framework', 'Spring Boot', 'Hibernate (JPA)'],
    database: ['MySQL', 'OracleDB'],
    tools: ['Git & GitHub', 'VS Code', 'Eclipse / IntelliJ IDEA', 'Postman', 'REST API Development'],
    other: ['Object Oriented Programming (OOP)', 'DBMS Design & Normalization', 'Problem Solving', 'Debugging', 'Technical Documentation']
  };

  projects = [
    {
      name: 'Academialink – Student Management System',
      description: 'A web-based student management system developed during my Full Stack Developer internship. The system helps institutes manage student records, attendance, and academic information digitally.',
      features: ['Student registration and login', 'Admin dashboard', 'Manage student details', 'Database storage and retrieval'],
      techStack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      link: 'https://academialink.netlify.app/'
    },
    {
      name: 'Krishi Nirikshak – AI-Driven Honeypot IDS for Agricultural IoT Devices',
      description: 'A cybersecurity project designed to protect agricultural IoT devices from cyber attacks such as DoS and Man-in-the-Middle attacks using an intelligent intrusion detection system.',
      features: ['Honeypot based attack detection', 'False data correction using LSTM', 'Secure cloud data storage', 'Real-time monitoring'],
      techStack: ['Python', 'Machine Learning (LSTM)', 'MySQL', 'Networking Concepts', 'Cloud Storage'],
      link: ''
    },
    {
      name: 'AI Circular Waste Intelligence System',
      description: 'An AI-based system designed to track and manage waste collection and classification efficiently for smart waste management.',
      features: ['Waste tracking system', 'Intelligent categorization', 'Data monitoring dashboard', 'Database management'],
      techStack: ['Python', 'Machine Learning', 'Web Technologies', 'Database'],
      link: 'https://github.com/aryankarpe14/AI-Circular-Waste-Intelligence-System'
    },
    {
      name: 'HealthTrack – Hospital Management System',
      description: 'A hospital management web application developed to digitize hospital operations and manage patient information efficiently.',
      features: ['Patient registration and records', 'Doctor management', 'Appointment scheduling', 'Billing and report generation'],
      techStack: ['Java', 'MySQL'],
      link: 'https://github.com/aryankarpe14/hospitalManagementSystem'
    }
  ];

  education = {
    degree: 'B.Tech in Information Technology',
    college: 'International Institute of Information Technology, Pune',
    diploma: 'Diploma in Information Technology',
    diplomaCollege: 'Amrutvahini Polytechnic, Sangamner'
  };

  achievementsIntro = `I regularly participate in technical competitions, hackathons, and presentations to apply my knowledge in real-time situations. These events helped me strengthen my programming logic, communication, teamwork, and the ability to work under strict deadlines. Competing with students from multiple colleges allowed me to test my practical skills beyond classroom learning and improve confidence in solving real engineering problems.`;

  achievements = [
    {
      title: 'Winner — Blind C Coding Competition',
      organization: 'SND Polytechnic, Yeola',
      position: '1st Prize',
      description: 'Secured 1st Prize in the Blind C Coding Competition. The competition required participants to write programs without viewing the computer screen, which tested actual understanding of syntax, logic, and memory of programming concepts.',
      skills: ['Strong understanding of programming fundamentals', 'Logical thinking and algorithm building', 'Code accuracy without compiler feedback', 'Problem solving under pressure'],
      image: 'assets/achievement-1.jpg',
      type: 'winner'
    },
    {
      title: 'Runner-Up — MSBTE State Level Technical Paper Presentation',
      organization: 'Amrutvahini Polytechnic, Sangamner',
      position: '2nd Prize',
      description: 'Secured 2nd Prize in the Maharashtra State Board of Technical Education (MSBTE) State Level Technical Paper Presentation Competition. Prepared a research-based technical topic, designed structured documentation, and presented the concept before judges.',
      skills: ['Technical research and analysis', 'Public speaking & technical explanation', 'Presentation design', 'Confidence in defending technical ideas'],
      image: 'assets/achievement-2.jpg',
      type: 'runner-up'
    },
    {
      title: '3rd Prize — National Level Hackathon (Sanjivani Tech Mantra)',
      organization: 'Sanjivani Tech Mantra',
      position: '3rd Prize',
      description: 'Secured 3rd Prize in a National Level Hackathon organized by Sanjivani Tech Mantra. The event brought together participants from multiple colleges where teams were required to analyze a real-world problem and develop a working solution within a limited time. Our team brainstormed ideas, designed the system workflow, and built a functional prototype. I contributed to the solution logic, program implementation, and explained the technical working of the project to the judges.',
      skills: ['Team collaboration and coordination', 'Rapid problem solving', 'Practical implementation of ideas', 'Technical explanation & presentation', 'Working under pressure and deadlines'],
      image: 'assets/achievement-3.jpg',
      type: 'hackathon'
    }
  ];
}
