const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');

const auth = require('../middleware/auth');
const dbHelper = require('../utils/dbHelper');

// Multer Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const basename = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9]/g, '_');
    cb(null, `${basename}-${Date.now()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedExts = ['.png', '.jpg', '.jpeg', '.pdf', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PNG, JPG, JPEG, PDF, and DOCX are allowed.'));
    }
  }
});

// Contact form Rate Limiter (max 5 messages per hour per IP)
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { message: 'Too many contact requests from this IP. Please try again after an hour.' }
});

// --- AUTH ROUTES ---

// POST Login
router.post('/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await dbHelper.findUser(username);
    if (!user) {
      return res.status(401).json({ message: 'Invalid Username or Password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid Username or Password' });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET || 'fallback_secret_key_123',
      { expiresIn: '24h' }
    );

    res.json({ token, username: user.username });
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// GET Current Auth Status
router.get('/auth/me', auth, (req, res) => {
  res.json({ username: req.user.username });
});

// --- ABOUT INFO ---

// GET About Info
router.get('/about', async (req, res) => {
  try {
    const about = await dbHelper.getAbout();
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT About Info (Auth required)
router.put('/about', auth, async (req, res) => {
  try {
    const { bioText, currentFocus, resumeUrl } = req.body;
    const about = await dbHelper.updateAbout(bioText, currentFocus, resumeUrl);
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- PROJECTS ---

// GET All Projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await dbHelper.getProjects();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST Create Project (Auth required)
router.post('/projects', auth, async (req, res) => {
  try {
    const project = await dbHelper.createProject(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT Update Project (Auth required)
router.put('/projects/:id', auth, async (req, res) => {
  try {
    const project = await dbHelper.updateProject(req.params.id, req.body);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE Project (Auth required)
router.delete('/projects/:id', auth, async (req, res) => {
  try {
    const success = await dbHelper.deleteProject(req.params.id);
    if (!success) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- CERTIFICATES ---

// GET All Certificates
router.get('/certificates', async (req, res) => {
  try {
    const certificates = await dbHelper.getCertificates();
    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST Create Certificate (Auth required)
router.post('/certificates', auth, async (req, res) => {
  try {
    const certificate = await dbHelper.createCertificate(req.body);
    res.status(201).json(certificate);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT Update Certificate (Auth required)
router.put('/certificates/:id', auth, async (req, res) => {
  try {
    const certificate = await dbHelper.updateCertificate(req.params.id, req.body);
    if (!certificate) return res.status(404).json({ message: 'Certificate not found' });
    res.json(certificate);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE Certificate (Auth required)
router.delete('/certificates/:id', auth, async (req, res) => {
  try {
    const success = await dbHelper.deleteCertificate(req.params.id);
    if (!success) return res.status(404).json({ message: 'Certificate not found' });
    res.json({ message: 'Certificate deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- SKILLS ---

// GET All Skills
router.get('/skills', async (req, res) => {
  try {
    const skills = await dbHelper.getSkills();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST Create Skill (Auth required)
router.post('/skills', auth, async (req, res) => {
  try {
    const skill = await dbHelper.createSkill(req.body);
    res.status(201).json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT Update Skill (Auth required)
router.put('/skills/:id', auth, async (req, res) => {
  try {
    const skill = await dbHelper.updateSkill(req.params.id, req.body);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json(skill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE Skill (Auth required)
router.delete('/skills/:id', auth, async (req, res) => {
  try {
    const success = await dbHelper.deleteSkill(req.params.id);
    if (!success) return res.status(404).json({ message: 'Skill not found' });
    res.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- CONTACT FORM ---

// GET All Messages (Auth required)
router.get('/messages', auth, async (req, res) => {
  try {
    const messages = await dbHelper.getMessages();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE Message (Auth required)
router.delete('/messages/:id', auth, async (req, res) => {
  try {
    const success = await dbHelper.deleteMessage(req.params.id);
    if (!success) return res.status(404).json({ message: 'Message not found' });
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST Submit Contact Form
router.post(
  '/contact',
  contactLimiter,
  body('name').notEmpty().trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('subject').notEmpty().trim().escape(),
  body('message').notEmpty().trim().escape(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, email, subject, message } = req.body;
      const contactMsg = await dbHelper.createMessage({ name, email, subject, message });

      // Trigger Email Notification using Nodemailer (if environment variables set)
      const smtpUser = process.env.SMTP_EMAIL || process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;
      if (smtpUser && smtpPass) {
        const transporter = nodemailer.createTransport({
          service: process.env.SMTP_SERVICE || 'gmail',
          auth: {
            user: smtpUser,
            pass: smtpPass
          }
        });

        const mailOptions = {
          from: `"Portfolio Contact" <${smtpUser}>`,
          to: process.env.NOTIFICATION_EMAIL || smtpUser,
          subject: `New Portfolio Message: ${subject}`,
          text: `You have received a new contact submission from your portfolio website:

Name: ${name}
Email: ${email}
Subject: ${subject}
Message:
${message}`
        };

        transporter.sendMail(mailOptions, (error, info) => {
          if (error) {
            console.error('Error sending contact notification email:', error);
          } else {
            console.log('Notification email sent: ' + info.response);
          }
        });
      }

      res.status(201).json({ message: 'Message sent successfully. Thank you!' });
    } catch (error) {
      res.status(500).json({ message: 'Internal server error. Failed to save message.' });
    }
  }
);

// --- UPLOAD ROUTE ---

// POST Upload Single File (Auth required)
router.post('/upload', auth, upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const fileUrl = `/uploads/${req.file.filename}`;
    res.status(200).json({ fileUrl });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
