const mongoose = require('mongoose');

// Admin User Schema
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

// Project Schema
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  keyFeatures: [{ type: String }],
  technologies: [{ type: String }],
  githubLink: { type: String, default: '' },
  liveDemoLink: { type: String, default: '' },
  image: { type: String, default: '' },
  isFeatured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Certificate Schema
const CertificateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  issuer: { type: String, required: true },
  issueDate: { type: String, default: '' },
  credentialUrl: { type: String, default: '' },
  image: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

// Skill Schema
const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: { type: String, required: true }, // e.g. "Programming Languages", "Web Development", "Tools"
  percentageLevel: { type: Number, required: true, min: 0, max: 100 }
});

// ContactMessage Schema
const ContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// AboutInfo Schema
const AboutInfoSchema = new mongoose.Schema({
  bioText: { type: String, required: true },
  currentFocus: { type: String, default: '' },
  resumeUrl: { type: String, default: '' }
});

module.exports = {
  User: mongoose.model('User', UserSchema),
  Project: mongoose.model('Project', ProjectSchema),
  Certificate: mongoose.model('Certificate', CertificateSchema),
  Skill: mongoose.model('Skill', SkillSchema),
  ContactMessage: mongoose.model('ContactMessage', ContactMessageSchema),
  AboutInfo: mongoose.model('AboutInfo', AboutInfoSchema)
};
