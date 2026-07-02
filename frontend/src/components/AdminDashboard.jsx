import React, { useState, useEffect } from 'react';
import { Lock, LogOut, MessageSquare, Briefcase, Award, Wrench, User, Upload, Plus, Trash2, Edit } from 'lucide-react';

const AdminDashboard = () => {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('messages');

  // Dashboard Data states
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [skills, setSkills] = useState([]);
  const [about, setAbout] = useState({ bioText: '', currentFocus: '', resumeUrl: '' });

  // Form states
  const [projectForm, setProjectForm] = useState({ title: '', description: '', keyFeatures: '', technologies: '', githubLink: '', liveDemoLink: '', image: '', isFeatured: false });
  const [editingProjectId, setEditingProjectId] = useState(null);

  const [certificateForm, setCertificateForm] = useState({ title: '', issuer: '', issueDate: '', credentialUrl: '', image: '' });
  const [editingCertificateId, setEditingCertificateId] = useState(null);

  const [skillForm, setSkillForm] = useState({ name: '', category: 'Programming Languages', percentageLevel: 80 });
  const [editingSkillId, setEditingSkillId] = useState(null);

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token]);

  const fetchDashboardData = async () => {
    try {
      const headers = { 'Authorization': `Bearer ${token}` };

      // Messages
      const msgRes = await fetch('/api/messages', { headers });
      if (msgRes.status === 401) return handleLogout();
      const msgData = await msgRes.json();
      setMessages(msgData);

      // Projects
      const projRes = await fetch('/api/projects');
      setProjects(await projRes.json());

      // Certificates
      const certRes = await fetch('/api/certificates');
      setCertificates(await certRes.json());

      // Skills
      const skillRes = await fetch('/api/skills');
      setSkills(await skillRes.json());

      // About info
      const aboutRes = await fetch('/api/about');
      setAbout(await aboutRes.json());

    } catch (err) {
      console.error("Error loading dashboard details:", err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        setToken(data.token);
      } else {
        setLoginError(data.message || 'Login failed');
      }
    } catch (err) {
      setLoginError('Server connection error. Please start the backend.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
  };

  // Upload handler helper
  const handleFileUpload = async (e, targetSetter, formState, fieldName) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        targetSetter({ ...formState, [fieldName]: data.fileUrl });
        alert('File uploaded successfully!');
      } else {
        alert(data.message || 'Upload failed');
      }
    } catch (err) {
      alert('Upload request failed.');
    }
  };

  // Delete message
  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await fetch(`/api/messages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setMessages(messages.filter(m => m._id !== id));
    } catch (err) {
      alert('Delete failed.');
    }
  };

  // Create or Update Project
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...projectForm,
      keyFeatures: projectForm.keyFeatures.split('\n').filter(f => f.trim()),
      technologies: projectForm.technologies.split(',').map(t => t.trim()).filter(t => t)
    };

    const method = editingProjectId ? 'PUT' : 'POST';
    const url = editingProjectId ? `/api/projects/${editingProjectId}` : '/api/projects';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert(editingProjectId ? 'Project updated!' : 'Project created!');
        setProjectForm({ title: '', description: '', keyFeatures: '', technologies: '', githubLink: '', liveDemoLink: '', image: '', isFeatured: false });
        setEditingProjectId(null);
        fetchDashboardData();
      }
    } catch (err) {
      alert('Project save failed.');
    }
  };

  const startEditProject = (p) => {
    setEditingProjectId(p._id);
    setProjectForm({
      title: p.title,
      description: p.description,
      keyFeatures: p.keyFeatures.join('\n'),
      technologies: p.technologies.join(', '),
      githubLink: p.githubLink,
      liveDemoLink: p.liveDemoLink,
      image: p.image,
      isFeatured: p.isFeatured
    });
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchDashboardData();
    } catch (err) {
      alert('Delete failed.');
    }
  };

  // Create or Update Skill
  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    const method = editingSkillId ? 'PUT' : 'POST';
    const url = editingSkillId ? `/api/skills/${editingSkillId}` : '/api/skills';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(skillForm)
      });
      if (res.ok) {
        alert('Skill saved!');
        setSkillForm({ name: '', category: 'Programming Languages', percentageLevel: 80 });
        setEditingSkillId(null);
        fetchDashboardData();
      }
    } catch (err) {
      alert('Skill save failed.');
    }
  };

  const handleDeleteSkill = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await fetch(`/api/skills/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchDashboardData();
    } catch (err) {
      alert('Delete failed.');
    }
  };

  // Save About settings
  const handleAboutUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/about', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(about)
      });
      if (res.ok) {
        alert('About info updated!');
        fetchDashboardData();
      }
    } catch (err) {
      alert('Update failed.');
    }
  };

  if (!token) {
    // Admin Login GUI
    return (
      <section className="min-h-screen flex items-center justify-center pt-24 px-4 bg-navyDeep">
        <div className="w-full max-w-md p-8 rounded-3xl bg-[#090b20]/60 border border-cyanGlow/20 shadow-[0_0_20px_rgba(212,175,55,0.1)] text-left backdrop-blur-md">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-cyanGlow/10 text-cyanGlow flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Security Gateway</h2>
              <p className="text-xs text-gray-400 font-mono uppercase">Admin Authorized Login</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-gray-400">Username</label>
              <input
                type="text"
                required
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-cyanGlow"
                placeholder="e.g. admin"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-gray-400">Password</label>
              <input
                type="password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-cyanGlow"
                placeholder="Password"
              />
            </div>

            {loginError && <p className="text-red-400 text-xs font-semibold">{loginError}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyanGlow to-blueGlow text-white font-semibold text-sm hover:shadow-[0_0_15px_#D4AF37] transition-all duration-300"
            >
              Sign In
            </button>
          </form>
        </div>
      </section>
    );
  }

  // Logged-in Dashboard Dashboard
  return (
    <section className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-4 border-b border-white/10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Central Operations Dashboard</h2>
          <p className="text-xs text-cyanGlow font-mono uppercase tracking-wider">Access Level: System Administrator</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500 rounded-full text-red-400 text-xs font-semibold transition-all duration-200"
        >
          <LogOut className="w-4 h-4" /> Log Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          {[
            { id: 'messages', label: `Messages (${messages.length})`, icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'projects', label: 'Manage Projects', icon: <Briefcase className="w-4 h-4" /> },
            { id: 'skills', label: 'Manage Skills', icon: <Wrench className="w-4 h-4" /> },
            { id: 'about', label: 'Profile & Resume', icon: <User className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-cyanGlow/10 text-cyanGlow border-l-4 border-cyanGlow'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content Dashboard Panel */}
        <div className="lg:col-span-9 p-6 rounded-3xl bg-[#090b20]/60 border border-white/5 min-h-[500px]">
          
          {/* TAB 1: MESSAGES */}
          {activeTab === 'messages' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-4">Recruiter Transmissions</h3>
              {messages.length === 0 ? (
                <p className="text-gray-400 text-sm">No messages received yet.</p>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div key={msg._id} className="p-5 rounded-2xl bg-white/5 border border-white/5 text-left relative group">
                      <button
                        onClick={() => handleDeleteMessage(msg._id)}
                        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="font-mono text-xs text-cyanGlow mb-2">
                        {new Date(msg.createdAt).toLocaleString()}
                      </div>
                      <h4 className="text-sm font-bold text-white mb-1">Subject: {msg.subject}</h4>
                      <p className="text-xs text-gray-400 mb-3">From: {msg.name} ({msg.email})</p>
                      <p className="text-xs text-gray-300 leading-relaxed bg-black/30 p-3 rounded-lg border border-white/5">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-white">Projects Editor</h3>
              
              {/* Form */}
              <form onSubmit={handleProjectSubmit} className="space-y-4 bg-white/5 p-5 rounded-2xl border border-white/5 text-left">
                <h4 className="text-sm font-bold text-cyanGlow uppercase font-mono mb-2">
                  {editingProjectId ? "Modify Project Entry" : "Create New Project Entry"}
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Project Title"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    className="px-4 py-2 rounded-lg bg-black/30 border border-white/10 text-white text-xs outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Visual Thumbnail URL"
                    value={projectForm.image}
                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                    className="px-4 py-2 rounded-lg bg-black/30 border border-white/10 text-white text-xs outline-none"
                  />
                </div>

                <textarea
                  placeholder="Detailed description..."
                  required
                  rows="3"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-black/30 border border-white/10 text-white text-xs outline-none"
                />

                <textarea
                  placeholder="Key Features (One feature per line)"
                  rows="3"
                  value={projectForm.keyFeatures}
                  onChange={(e) => setProjectForm({ ...projectForm, keyFeatures: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-black/30 border border-white/10 text-white text-xs outline-none"
                />

                <input
                  type="text"
                  placeholder="Technologies Used (Comma separated, e.g. Python, OpenAI, JavaScript)"
                  value={projectForm.technologies}
                  onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-black/30 border border-white/10 text-white text-xs outline-none"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="GitHub URL"
                    value={projectForm.githubLink}
                    onChange={(e) => setProjectForm({ ...projectForm, githubLink: e.target.value })}
                    className="px-4 py-2 rounded-lg bg-black/30 border border-white/10 text-white text-xs outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Live Demo URL"
                    value={projectForm.liveDemoLink}
                    onChange={(e) => setProjectForm({ ...projectForm, liveDemoLink: e.target.value })}
                    className="px-4 py-2 rounded-lg bg-black/30 border border-white/10 text-white text-xs outline-none"
                  />
                </div>

                <div className="flex justify-between items-center">
                  <label className="flex items-center gap-2 text-xs text-gray-300">
                    <input
                      type="checkbox"
                      checked={projectForm.isFeatured}
                      onChange={(e) => setProjectForm({ ...projectForm, isFeatured: e.target.checked })}
                    />
                    Mark as Featured (Jana AI)
                  </label>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-cyanGlow text-black font-semibold text-xs flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Save Project
                    </button>
                    {editingProjectId && (
                      <button
                        onClick={() => {
                          setEditingProjectId(null);
                          setProjectForm({ title: '', description: '', keyFeatures: '', technologies: '', githubLink: '', liveDemoLink: '', image: '', isFeatured: false });
                        }}
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </form>

              {/* Table / List */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-cyanGlow uppercase">Saved Projects Directory</h4>
                {projects.map(p => (
                  <div key={p._id} className="flex justify-between items-center p-3.5 bg-white/5 rounded-xl border border-white/5">
                    <div>
                      <span className="text-xs font-bold text-white">{p.title}</span>
                      {p.isFeatured && <span className="ml-2 text-[9px] bg-cyanGlow/20 text-cyanGlow font-mono px-1.5 py-0.5 rounded">Featured</span>}
                    </div>
                    <div className="flex gap-1.5">
                      <button onClick={() => startEditProject(p)} className="p-2 text-gray-400 hover:text-cyanGlow bg-white/5 hover:bg-white/10 rounded-lg">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDeleteProject(p._id)} className="p-2 text-gray-400 hover:text-red-400 bg-white/5 hover:bg-white/10 rounded-lg">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">Skills Matrix Editor</h3>
              
              {/* Form */}
              <form onSubmit={handleSkillSubmit} className="flex flex-wrap gap-4 items-end bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="flex-1 min-w-[150px] space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-mono">Skill Name</label>
                  <input
                    type="text"
                    required
                    value={skillForm.name}
                    onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                    className="w-full px-3 py-1.5 rounded bg-black/30 border border-white/10 text-white text-xs outline-none"
                    placeholder="e.g. JavaScript"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-mono">Category</label>
                  <select
                    value={skillForm.category}
                    onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                    className="px-3 py-1.5 rounded bg-black/30 border border-white/10 text-white text-xs outline-none"
                  >
                    <option value="Programming Languages">Programming Languages</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Tools & Productivity">Tools & Productivity</option>
                  </select>
                </div>

                <div className="w-24 space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-mono">Percent (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={skillForm.percentageLevel}
                    onChange={(e) => setSkillForm({ ...skillForm, percentageLevel: parseInt(e.target.value) })}
                    className="w-full px-3 py-1.5 rounded bg-black/30 border border-white/10 text-white text-xs outline-none font-mono"
                  />
                </div>

                <button type="submit" className="px-4 py-1.5 rounded bg-cyanGlow text-black text-xs font-bold">
                  Save Skill
                </button>
              </form>

              {/* List */}
              <div className="space-y-1.5">
                {skills.map(s => (
                  <div key={s._id} className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg border border-white/5">
                    <span className="text-xs text-gray-300 font-semibold">{s.name} ({s.category}) - {s.percentageLevel}%</span>
                    <button onClick={() => handleDeleteSkill(s._id)} className="p-1.5 text-gray-400 hover:text-red-400 rounded">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PROFILE ABOUT & RESUME */}
          {activeTab === 'about' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">Profile Content Settings</h3>
              
              <form onSubmit={handleAboutUpdate} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400">About Bio Description</label>
                  <textarea
                    rows="4"
                    required
                    value={about.bioText}
                    onChange={(e) => setAbout({ ...about, bioText: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/30 border border-white/10 text-white text-xs outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400">Focus of study/DSA details</label>
                  <input
                    type="text"
                    value={about.currentFocus}
                    onChange={(e) => setAbout({ ...about, currentFocus: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/30 border border-white/10 text-white text-xs outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end border-t border-white/5 pt-4">
                  {/* Upload Profile image */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-gray-400 block">Replace Profile Photo (JPEG/PNG)</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="file"
                        accept="image/*"
                        id="avatar-upload"
                        onChange={(e) => handleFileUpload(e, setAbout, about, 'avatarUrl')}
                        className="hidden"
                      />
                      <label
                        htmlFor="avatar-upload"
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyanGlow/50 text-white text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                      >
                        <Upload className="w-3.5 h-3.5" /> Choose Image File
                      </label>
                    </div>
                  </div>

                  {/* Upload Resume file */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-gray-400 block">Replace Resume (PDF)</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="file"
                        accept=".pdf"
                        id="resume-upload"
                        onChange={(e) => handleFileUpload(e, setAbout, about, 'resumeUrl')}
                        className="hidden"
                      />
                      <label
                        htmlFor="resume-upload"
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyanGlow/50 text-white text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                      >
                        <Upload className="w-3.5 h-3.5" /> Choose PDF File
                      </label>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex justify-end">
                  <button type="submit" className="px-5 py-2.5 rounded-xl bg-cyanGlow text-black font-bold text-xs">
                    Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
