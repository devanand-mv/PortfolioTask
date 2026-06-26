import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

export default function AdminDashboard() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Dashboard view state
  const [activeTab, setActiveTab] = useState('messages'); // 'messages', 'projects', 'skills'
  
  // Data States
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  
  // Form overlay modal states
  const [editingProject, setEditingProject] = useState(null); // null means not editing or creating. If it is an object, it's editing. If it is {title: '', ...}, it's creating.
  const [editingSkill, setEditingSkill] = useState(null);

  // Fetch admin data on tab change or token validation
  useEffect(() => {
    if (token) {
      fetchData();
    }
  }, [token, activeTab]);

  const fetchData = async () => {
    const headers = { 'Authorization': `Bearer ${token}` };
    try {
      if (activeTab === 'messages') {
        const res = await fetch(`${API_BASE_URL}/contact/messages`, { headers });
        if (res.ok) setMessages(await res.json());
      } else if (activeTab === 'projects') {
        const res = await fetch(`${API_BASE_URL}/portfolio/projects`);
        if (res.ok) setProjects(await res.json());
      } else if (activeTab === 'skills') {
        const res = await fetch(`${API_BASE_URL}/portfolio/skills`);
        if (res.ok) setSkills(await res.json());
      }
    } catch (err) {
      console.error('Fetch admin error:', err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameInput, password: passwordInput })
      });
      
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        localStorage.setItem('adminToken', data.token);
        setUsernameInput('');
        setPasswordInput('');
      } else {
        setLoginError(data.error || 'Login failed');
      }
    } catch (err) {
      setLoginError('Could not reach backend API server.');
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('adminToken');
  };

  // ==========================================
  // MESSAGE ACTIONS
  // ==========================================
  const deleteMessage = async (id) => {
    if (!window.confirm('Delete this contact message permanently?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/contact/messages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setMessages(messages.filter(m => m.id !== id));
      }
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  // ==========================================
  // PROJECT CRUD ACTIONS
  // ==========================================
  const saveProject = async (e) => {
    e.preventDefault();
    const isEdit = !!editingProject.id;
    const url = isEdit 
      ? `${API_BASE_URL}/portfolio/projects/${editingProject.id}` 
      : `${API_BASE_URL}/portfolio/projects`;
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(editingProject)
      });

      if (res.ok) {
        setEditingProject(null);
        fetchData();
      } else {
        const errData = await res.json();
        alert(errData.error || 'Failed to save project.');
      }
    } catch (err) {
      console.error('Error saving project:', err);
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/portfolio/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setProjects(projects.filter(p => p.id !== id));
      }
    } catch (err) {
      console.error('Error deleting project:', err);
    }
  };

  // ==========================================
  // SKILL CRUD ACTIONS
  // ==========================================
  const saveSkill = async (e) => {
    e.preventDefault();
    const isEdit = !!editingSkill.id;
    const url = isEdit 
      ? `${API_BASE_URL}/portfolio/skills/${editingSkill.id}` 
      : `${API_BASE_URL}/portfolio/skills`;
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(editingSkill)
      });

      if (res.ok) {
        setEditingSkill(null);
        fetchData();
      } else {
        const errData = await res.json();
        alert(errData.error || 'Failed to save skill.');
      }
    } catch (err) {
      console.error('Error saving skill:', err);
    }
  };

  const deleteSkill = async (id) => {
    if (!window.confirm('Delete this skill permanently?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/portfolio/skills/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setSkills(skills.filter(s => s.id !== id));
      }
    } catch (err) {
      console.error('Error deleting skill:', err);
    }
  };

  // Login Screen if no Token
  if (!token) {
    return (
      <div className="container admin-layout">
        <div className="glass-card admin-login-card">
          <h2 className="admin-login-title">Admin Authentication</h2>
          <form onSubmit={handleLogin} className="contact-form-gui">
            <div className="form-field-group">
              <label>Username</label>
              <input 
                type="text" 
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                required
                placeholder="admin"
              />
            </div>
            <div className="form-field-group" style={{ marginTop: '12px' }}>
              <label>Password</label>
              <input 
                type="password" 
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
                placeholder="admin123"
              />
            </div>
            {loginError && <div style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '8px' }}>{loginError}</div>}
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '24px' }}>
              Authenticate
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container admin-layout">
      <div className="admin-header">
        <div>
          <h2>Admin Management Portal</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back, administrator.</p>
        </div>
        <button className="btn btn-secondary" onClick={handleLogout}>Log Out</button>
      </div>

      <div className="admin-nav">
        <button 
          className={`admin-nav-btn ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => setActiveTab('messages')}
        >
          Contact Messages
        </button>
        <button 
          className={`admin-nav-btn ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          Manage Projects
        </button>
        <button 
          className={`admin-nav-btn ${activeTab === 'skills' ? 'active' : ''}`}
          onClick={() => setActiveTab('skills')}
        >
          Manage Skills
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === 'messages' && (
        <div>
          <h3 style={{ marginBottom: '20px' }}>Submitted Messages ({messages.length})</h3>
          {messages.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No contact messages found.</p>
          ) : (
            messages.map(m => (
              <div key={m.id} className="glass-card message-card">
                <div className="message-header">
                  <div>
                    <span className="message-sender">{m.name}</span>
                    <span className="message-email">&lt;{m.email}&gt;</span>
                  </div>
                  <div>
                    <span className="message-date">{new Date(m.createdAt).toLocaleString()}</span>
                    <button 
                      className="action-badge-delete" 
                      style={{ marginLeft: '24px' }}
                      onClick={() => deleteMessage(m.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="message-subject">Subject: {m.subject}</div>
                <div className="message-body">{m.message}</div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'projects' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3>Portfolio Projects ({projects.length})</h3>
            <button 
              className="btn btn-primary" 
              style={{ padding: '8px 18px', fontSize: '0.85rem' }}
              onClick={() => setEditingProject({ title: '', description: '', longDescription: '', tags: '', githubUrl: '', liveUrl: '', image: '/projects/placeholder.jpg', category: 'Fullstack' })}
            >
              + Add New Project
            </button>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Tags</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(p => (
                  <tr key={p.id}>
                    <td><strong>{p.title}</strong></td>
                    <td>{p.category}</td>
                    <td>{p.tags}</td>
                    <td>
                      <button className="action-badge-edit" onClick={() => setEditingProject(p)}>Edit</button>
                      <button className="action-badge-delete" onClick={() => deleteProject(p.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'skills' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3>Technical Skills ({skills.length})</h3>
            <button 
              className="btn btn-primary" 
              style={{ padding: '8px 18px', fontSize: '0.85rem' }}
              onClick={() => setEditingSkill({ name: '', category: 'Frontend', level: 80 })}
            >
              + Add New Skill
            </button>
          </div>

          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Level</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {skills.map(s => (
                  <tr key={s.id}>
                    <td><strong>{s.name}</strong></td>
                    <td>{s.category}</td>
                    <td>{s.level}%</td>
                    <td>
                      <button className="action-badge-edit" onClick={() => setEditingSkill(s)}>Edit</button>
                      <button className="action-badge-delete" onClick={() => deleteSkill(s.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* EDIT/CREATE PROJECT MODAL OVERLAY */}
      {/* ---------------------------------------------------- */}
      {editingProject && (
        <div className="modal-overlay active" onClick={() => setEditingProject(null)}>
          <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <button className="close-modal-btn" onClick={() => setEditingProject(null)}>×</button>
            <h3>{editingProject.id ? 'Edit Project' : 'Create New Project'}</h3>
            
            <form onSubmit={saveProject} className="admin-modal-form" style={{ marginTop: '20px' }}>
              <div className="form-field-group">
                <label>Title</label>
                <input 
                  type="text" 
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({...editingProject, title: e.target.value})}
                  required 
                />
              </div>

              <div className="form-group-row">
                <div className="form-field-group">
                  <label>Category</label>
                  <select 
                    value={editingProject.category}
                    onChange={(e) => setEditingProject({...editingProject, category: e.target.value})}
                    style={{ background: 'rgba(7, 10, 19, 0.5)', border: '1px solid var(--border-glass)', borderRadius: '8px', padding: '10px', color: 'white' }}
                  >
                    <option value="Fullstack">Fullstack</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-field-group">
                  <label>Tags (comma-separated)</label>
                  <input 
                    type="text" 
                    value={editingProject.tags}
                    onChange={(e) => setEditingProject({...editingProject, tags: e.target.value})}
                    required
                    placeholder="React,Node,CSS"
                  />
                </div>
              </div>

              <div className="form-field-group">
                <label>Short Description</label>
                <input 
                  type="text" 
                  value={editingProject.description}
                  onChange={(e) => setEditingProject({...editingProject, description: e.target.value})}
                  required 
                />
              </div>

              <div className="form-field-group">
                <label>Detailed Description</label>
                <textarea 
                  value={editingProject.longDescription}
                  onChange={(e) => setEditingProject({...editingProject, longDescription: e.target.value})}
                  required 
                  style={{ height: '100px' }}
                />
              </div>

              <div className="form-group-row">
                <div className="form-field-group">
                  <label>GitHub Repository URL</label>
                  <input 
                    type="url" 
                    value={editingProject.githubUrl || ''}
                    onChange={(e) => setEditingProject({...editingProject, githubUrl: e.target.value})}
                  />
                </div>
                <div className="form-field-group">
                  <label>Live URL</label>
                  <input 
                    type="url" 
                    value={editingProject.liveUrl || ''}
                    onChange={(e) => setEditingProject({...editingProject, liveUrl: e.target.value})}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '12px' }}>
                Save Project
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* EDIT/CREATE SKILL MODAL OVERLAY */}
      {/* ---------------------------------------------------- */}
      {editingSkill && (
        <div className="modal-overlay active" onClick={() => setEditingSkill(null)}>
          <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
            <button className="close-modal-btn" onClick={() => setEditingSkill(null)}>×</button>
            <h3>{editingSkill.id ? 'Edit Skill' : 'Create New Skill'}</h3>
            
            <form onSubmit={saveSkill} className="admin-modal-form" style={{ marginTop: '20px' }}>
              <div className="form-field-group">
                <label>Skill Name</label>
                <input 
                  type="text" 
                  value={editingSkill.name}
                  onChange={(e) => setEditingSkill({...editingSkill, name: e.target.value})}
                  required 
                  placeholder="e.g. Docker"
                />
              </div>

              <div className="form-field-group">
                <label>Category</label>
                <select 
                  value={editingSkill.category}
                  onChange={(e) => setEditingSkill({...editingSkill, category: e.target.value})}
                  style={{ background: 'rgba(7, 10, 19, 0.5)', border: '1px solid var(--border-glass)', borderRadius: '8px', padding: '10px', color: 'white' }}
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="Tools">Tools</option>
                </select>
              </div>

              <div className="form-field-group">
                <label>Proficiency Level (%)</label>
                <input 
                  type="number" 
                  min="0" 
                  max="100"
                  value={editingSkill.level}
                  onChange={(e) => setEditingSkill({...editingSkill, level: parseInt(e.target.value)})}
                  required 
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '12px' }}>
                Save Skill
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
