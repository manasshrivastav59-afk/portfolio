const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, '../data/db.json');
const dbDir = path.dirname(dbPath);

// Ensure directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Initial seed data
const getInitialData = () => {
  const adminPassHash = bcrypt.hashSync('admin123', 10);
  return {
    users: [
      { _id: 'u1', username: 'admin', password: adminPassHash }
    ],
    about: {
      bioText: "Hello! I am Manas Shrivastav, a passionate B.Tech 2nd Year Computer Science Engineering student.",
      currentFocus: "Currently, I am improving my skills in Python, JavaScript, Full Stack Development, and AI.",
      resumeUrl: ""
    },
    projects: [
      {
        _id: 'p1',
        title: "Jana AI — Personal Life AI Assistant",
        description: "Jana AI is my personal voice-enabled AI assistant designed to make everyday life easier. It understands voice commands, responds naturally, performs smart tasks, and acts as an intelligent digital companion. Inspired by modern conversational AI, it provides interactive vocal responses and digital automation.",
        keyFeatures: [
          "Natural voice conversation with active speech recognition",
          "Text-to-Speech vocal output using custom synthesizers",
          "Web and system automation (open websites, search Google, search Wikipedia)",
          "Media player features (play music, fetch date/time)",
          "OpenAI API integrations for natural, human-like answers",
          "Personalized user interaction with customized templates"
        ],
        technologies: ["Python", "SpeechRecognition", "pyttsx3", "Wikipedia API", "OpenAI API", "JavaScript", "Node.js"],
        githubLink: "https://github.com/manas-shrivastav/jana-ai",
        liveDemoLink: "https://jana-ai-demo.netlify.app",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        isFeatured: true,
        createdAt: new Date().toISOString()
      },
      {
        _id: 'p2',
        title: "Personalized Learning Path Gen",
        description: "Developed an AI system that generates personalized learning paths using Retrieval-Augmented Generation (RAG) and Large Language Models to recommend educational resources based on students' needs.",
        keyFeatures: [
          "Vector database integration for retrieval of textbooks & learning content",
          "Custom roadmap planner layout based on students' target skills",
          "Integration with open-source LLMs (Llama-3/Mistral)"
        ],
        technologies: ["Python", "LangChain", "ChromaDB", "HuggingFace", "Streamlit"],
        githubLink: "https://github.com/manas-shrivastav/rag-learning-path",
        liveDemoLink: "",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
        isFeatured: false,
        createdAt: new Date(Date.now() - 10000).toISOString()
      },
      {
        _id: 'p3',
        title: "Multimedia AI Emergency Triage",
        description: "Developed an AI-powered healthcare system that analyzes multimedia data (text, images, and audio) to prioritize emergency patients for faster and more accurate decision-making.",
        keyFeatures: [
          "Multi-modal input handling (symptoms, patient audio transcript, injury photo)",
          "Prioritization sorting algorithm classifying emergency severity levels",
          "High-performance medical-BERT text analyzer"
        ],
        technologies: ["Python", "PyTorch", "OpenCV", "FastAPI", "React.js"],
        githubLink: "https://github.com/manas-shrivastav/ai-emergency-triage",
        liveDemoLink: "",
        image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=800&q=80",
        isFeatured: false,
        createdAt: new Date(Date.now() - 20000).toISOString()
      },
      {
        _id: 'p4',
        title: "Student Aadhaar & DBT Awareness",
        description: "Created awareness content explaining the difference between Aadhaar Linked Accounts and Direct Benefit Transfer (DBT) and educated students about Aadhaar-seeded bank accounts.",
        keyFeatures: [
          "Interactive informational matrices mapping UIDAI procedures",
          "Simplified multi-lingual PDF manuals ready for student download",
          "Account mapping status checker form emulator"
        ],
        technologies: ["HTML5", "CSS3", "JavaScript", "Python (Status Scraper)"],
        githubLink: "https://github.com/manas-shrivastav/dbt-awareness",
        liveDemoLink: "https://dbt-awareness.netlify.app",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80",
        isFeatured: false,
        createdAt: new Date(Date.now() - 30000).toISOString()
      }
    ],
    certificates: [
      {
        _id: 'c1',
        title: "AI Practitioner: Ready to Use AI",
        issuer: "IBM",
        issueDate: "June 2025",
        credentialUrl: "https://www.credly.com",
        image: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&w=800&q=80"
      },
      {
        _id: 'c2',
        title: "Python for Beginners",
        issuer: "SkillUp by Simplilearn",
        issueDate: "March 2025",
        credentialUrl: "https://www.simplilearn.com",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
      },
      {
        _id: 'c3',
        title: "Introduction to Cyber Security",
        issuer: "SkillUp by Simplilearn",
        issueDate: "April 2025",
        credentialUrl: "https://www.simplilearn.com",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80"
      },
      {
        _id: 'c4',
        title: "Google Analytics Certification",
        issuer: "Google",
        issueDate: "February 2025",
        credentialUrl: "https://skillshop.exceedlms.com",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
      }
    ],
    skills: [
      { _id: 's1', name: "Python Programming", category: "Programming Languages", percentageLevel: 90 },
      { _id: 's2', name: "Learning DSA with Python", category: "Programming Languages", percentageLevel: 75 },
      { _id: 's3', name: "C Programming Language", category: "Programming Languages", percentageLevel: 80 },
      { _id: 's4', name: "Problem Solving", category: "Programming Languages", percentageLevel: 85 },
      { _id: 's5', name: "HTML5 / CSS3", category: "Web Development", percentageLevel: 95 },
      { _id: 's6', name: "JavaScript (Learning)", category: "Web Development", percentageLevel: 65 },
      { _id: 's7', name: "Responsive Web Design", category: "Web Development", percentageLevel: 90 },
      { _id: 's8', name: "Git & GitHub", category: "Tools & Productivity", percentageLevel: 80 },
      { _id: 's9', name: "VS Code Editor", category: "Tools & Productivity", percentageLevel: 90 },
      { _id: 's10', name: "MS Excel & PowerPoint", category: "Tools & Productivity", percentageLevel: 85 }
    ],
    messages: []
  };
};

const readJSON = () => {
  if (!fs.existsSync(dbPath)) {
    const data = getInitialData();
    writeJSON(data);
    return data;
  }
  try {
    const raw = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    const data = getInitialData();
    writeJSON(data);
    return data;
  }
};

const writeJSON = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
};

const isMongoConnected = () => {
  return mongoose.connection.readyState === 1;
};

// Unified DB Helper
module.exports = {
  isMongoConnected,

  // Admin User
  findUser: async (username) => {
    if (isMongoConnected()) {
      const { User } = require('../models/Schemas');
      return await User.findOne({ username });
    }
    const db = readJSON();
    return db.users.find(u => u.username === username);
  },

  // About Info
  getAbout: async () => {
    if (isMongoConnected()) {
      const { AboutInfo } = require('../models/Schemas');
      let about = await AboutInfo.findOne();
      if (!about) {
        about = await AboutInfo.create({
          bioText: "Hello! I am Manas Shrivastav, a passionate B.Tech 2nd Year Computer Science Engineering student.",
          currentFocus: "Currently, I am improving my skills in Python, JavaScript, Full Stack Development, and AI.",
          resumeUrl: ""
        });
      }
      return about;
    }
    const db = readJSON();
    return db.about;
  },

  updateAbout: async (bioText, currentFocus, resumeUrl) => {
    if (isMongoConnected()) {
      const { AboutInfo } = require('../models/Schemas');
      let about = await AboutInfo.findOne();
      if (about) {
        about.bioText = bioText;
        about.currentFocus = currentFocus;
        if (resumeUrl !== undefined) about.resumeUrl = resumeUrl;
        await about.save();
        return about;
      }
      return await AboutInfo.create({ bioText, currentFocus, resumeUrl });
    }
    const db = readJSON();
    db.about.bioText = bioText;
    db.about.currentFocus = currentFocus;
    if (resumeUrl !== undefined) db.about.resumeUrl = resumeUrl;
    writeJSON(db);
    return db.about;
  },

  // Projects
  getProjects: async () => {
    if (isMongoConnected()) {
      const { Project } = require('../models/Schemas');
      return await Project.find().sort({ createdAt: -1 });
    }
    const db = readJSON();
    return [...db.projects].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  createProject: async (data) => {
    if (isMongoConnected()) {
      const { Project } = require('../models/Schemas');
      const project = new Project(data);
      return await project.save();
    }
    const db = readJSON();
    const newProj = {
      _id: 'p_' + Date.now(),
      ...data,
      createdAt: new Date().toISOString()
    };
    db.projects.push(newProj);
    writeJSON(db);
    return newProj;
  },

  updateProject: async (id, data) => {
    if (isMongoConnected()) {
      const { Project } = require('../models/Schemas');
      return await Project.findByIdAndUpdate(id, data, { new: true });
    }
    const db = readJSON();
    const idx = db.projects.findIndex(p => p._id === id);
    if (idx === -1) return null;
    db.projects[idx] = { ...db.projects[idx], ...data };
    writeJSON(db);
    return db.projects[idx];
  },

  deleteProject: async (id) => {
    if (isMongoConnected()) {
      const { Project } = require('../models/Schemas');
      return await Project.findByIdAndDelete(id);
    }
    const db = readJSON();
    const len = db.projects.length;
    db.projects = db.projects.filter(p => p._id !== id);
    writeJSON(db);
    return db.projects.length < len;
  },

  // Certificates
  getCertificates: async () => {
    if (isMongoConnected()) {
      const { Certificate } = require('../models/Schemas');
      return await Certificate.find().sort({ createdAt: -1 });
    }
    const db = readJSON();
    return db.certificates;
  },

  createCertificate: async (data) => {
    if (isMongoConnected()) {
      const { Certificate } = require('../models/Schemas');
      const cert = new Certificate(data);
      return await cert.save();
    }
    const db = readJSON();
    const newCert = {
      _id: 'c_' + Date.now(),
      ...data,
      createdAt: new Date().toISOString()
    };
    db.certificates.push(newCert);
    writeJSON(db);
    return newCert;
  },

  updateCertificate: async (id, data) => {
    if (isMongoConnected()) {
      const { Certificate } = require('../models/Schemas');
      return await Certificate.findByIdAndUpdate(id, data, { new: true });
    }
    const db = readJSON();
    const idx = db.certificates.findIndex(c => c._id === id);
    if (idx === -1) return null;
    db.certificates[idx] = { ...db.certificates[idx], ...data };
    writeJSON(db);
    return db.certificates[idx];
  },

  deleteCertificate: async (id) => {
    if (isMongoConnected()) {
      const { Certificate } = require('../models/Schemas');
      return await Certificate.findByIdAndDelete(id);
    }
    const db = readJSON();
    const len = db.certificates.length;
    db.certificates = db.certificates.filter(c => c._id !== id);
    writeJSON(db);
    return db.certificates.length < len;
  },

  // Skills
  getSkills: async () => {
    if (isMongoConnected()) {
      const { Skill } = require('../models/Schemas');
      return await Skill.find();
    }
    const db = readJSON();
    return db.skills;
  },

  createSkill: async (data) => {
    if (isMongoConnected()) {
      const { Skill } = require('../models/Schemas');
      const skill = new Skill(data);
      return await skill.save();
    }
    const db = readJSON();
    const newSkill = {
      _id: 's_' + Date.now(),
      ...data
    };
    db.skills.push(newSkill);
    writeJSON(db);
    return newSkill;
  },

  updateSkill: async (id, data) => {
    if (isMongoConnected()) {
      const { Skill } = require('../models/Schemas');
      return await Skill.findByIdAndUpdate(id, data, { new: true });
    }
    const db = readJSON();
    const idx = db.skills.findIndex(s => s._id === id);
    if (idx === -1) return null;
    db.skills[idx] = { ...db.skills[idx], ...data };
    writeJSON(db);
    return db.skills[idx];
  },

  deleteSkill: async (id) => {
    if (isMongoConnected()) {
      const { Skill } = require('../models/Schemas');
      return await Skill.findByIdAndDelete(id);
    }
    const db = readJSON();
    const len = db.skills.length;
    db.skills = db.skills.filter(s => s._id !== id);
    writeJSON(db);
    return db.skills.length < len;
  },

  // Contact Messages
  getMessages: async () => {
    if (isMongoConnected()) {
      const { ContactMessage } = require('../models/Schemas');
      return await ContactMessage.find().sort({ createdAt: -1 });
    }
    const db = readJSON();
    return [...db.messages].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  createMessage: async (data) => {
    if (isMongoConnected()) {
      const { ContactMessage } = require('../models/Schemas');
      const msg = new ContactMessage(data);
      return await msg.save();
    }
    const db = readJSON();
    const newMsg = {
      _id: 'm_' + Date.now(),
      ...data,
      createdAt: new Date().toISOString()
    };
    db.messages.push(newMsg);
    writeJSON(db);
    return newMsg;
  },

  deleteMessage: async (id) => {
    if (isMongoConnected()) {
      const { ContactMessage } = require('../models/Schemas');
      return await ContactMessage.findByIdAndDelete(id);
    }
    const db = readJSON();
    const len = db.messages.length;
    db.messages = db.messages.filter(m => m._id !== id);
    writeJSON(db);
    return db.messages.length < len;
  }
};
