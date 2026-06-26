import React, { useState, useEffect, useRef } from 'react';

export default function TerminalConsole({ projects, skills, onSubmitContact }) {
  const [isTerminalMode, setIsTerminalMode] = useState(true);
  const [history, setHistory] = useState([
    { text: 'SYSTEM: Initializing developer console...', type: 'sys' },
    { text: 'Type "help" to view available commands, or toggle GUI form above.', type: 'sys' },
  ]);
  const [inputValue, setInputValue] = useState('');
  
  // Interactive contact state
  const [contactWizard, setContactWizard] = useState({
    active: false,
    step: 0, // 0: Name, 1: Email, 2: Subject, 3: Message
    data: { name: '', email: '', subject: '', message: '' }
  });

  // Standard GUI Form State
  const [guiForm, setGuiForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState({ success: null, error: null, loading: false });

  const terminalEndRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom of terminal whenever history updates
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const handleCommandSubmit = async (e) => {
    e.preventDefault();
    const command = inputValue.trim();
    if (!command) return;

    // Add command to history
    const newHistory = [...history, { text: `visitor@portfolio:~$ ${command}`, type: 'input' }];
    setInputValue('');

    const cmdLower = command.toLowerCase();

    // 1. If Contact Wizard is active, process the input as the wizard answer
    if (contactWizard.active) {
      handleWizardStep(command, newHistory);
      return;
    }

    // 2. Standard command parsing
    if (cmdLower === 'help') {
      newHistory.push({ text: 'Available commands:', type: 'output' });
      newHistory.push({ text: '  about      - Display background and bio info', type: 'output' });
      newHistory.push({ text: '  skills     - View categorized technical skills', type: 'output' });
      newHistory.push({ text: '  projects   - Showcase main portfolio projects', type: 'output' });
      newHistory.push({ text: '  contact    - Launch interactive terminal wizard to send a message', type: 'output' });
      newHistory.push({ text: '  clear      - Clear the console buffer', type: 'output' });
      newHistory.push({ text: '  help       - Print this command table', type: 'output' });
    } else if (cmdLower === 'clear') {
      setHistory([]);
      return;
    } else if (cmdLower === 'about') {
      newHistory.push({ text: 'ABOUT ME:', type: 'header' });
      newHistory.push({ text: 'Full-Stack Developer focused on building premium web applications.', type: 'output' });
      newHistory.push({ text: 'Specializes in React frontend styling (CSS) and Node.js backend integrations.', type: 'output' });
    } else if (cmdLower === 'skills') {
      newHistory.push({ text: 'TECHNICAL SKILLS:', type: 'header' });
      const categories = [...new Set(skills.map(s => s.category))];
      categories.forEach(cat => {
        const catSkills = skills.filter(s => s.category === cat).map(s => `${s.name} (${s.level}%)`).join(', ');
        newHistory.push({ text: `  [${cat}]: ${catSkills}`, type: 'output' });
      });
    } else if (cmdLower === 'projects') {
      newHistory.push({ text: 'FEATURED PROJECTS:', type: 'header' });
      projects.forEach((p, idx) => {
        newHistory.push({ text: `  ${idx + 1}. ${p.title} [${p.category}] - ${p.description}`, type: 'output' });
      });
    } else if (cmdLower === 'contact') {
      setContactWizard({
        active: true,
        step: 0,
        data: { name: '', email: '', subject: '', message: '' }
      });
      newHistory.push({ text: 'LAUNCHING CONTACT WIZARD...', type: 'sys' });
      newHistory.push({ text: 'Enter your name:', type: 'prompt' });
    } else {
      newHistory.push({ text: `Command not found: "${command}". Type "help" for a list of commands.`, type: 'error' });
    }

    setHistory(newHistory);
  };

  const handleWizardStep = async (val, currentHistory) => {
    const { step, data } = contactWizard;
    const updatedData = { ...data };

    if (step === 0) {
      updatedData.name = val;
      setContactWizard({ active: true, step: 1, data: updatedData });
      currentHistory.push({ text: `Name set: ${val}`, type: 'output' });
      currentHistory.push({ text: 'Enter your email address:', type: 'prompt' });
      setHistory(currentHistory);
    } else if (step === 1) {
      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(val)) {
        currentHistory.push({ text: 'Invalid email address. Please try again:', type: 'error' });
        setHistory(currentHistory);
        return;
      }
      updatedData.email = val;
      setContactWizard({ active: true, step: 2, data: updatedData });
      currentHistory.push({ text: `Email set: ${val}`, type: 'output' });
      currentHistory.push({ text: 'Enter a subject:', type: 'prompt' });
      setHistory(currentHistory);
    } else if (step === 2) {
      updatedData.subject = val;
      setContactWizard({ active: true, step: 3, data: updatedData });
      currentHistory.push({ text: `Subject set: ${val}`, type: 'output' });
      currentHistory.push({ text: 'Enter your message:', type: 'prompt' });
      setHistory(currentHistory);
    } else if (step === 3) {
      updatedData.message = val;
      currentHistory.push({ text: 'Submitting message...', type: 'sys' });
      setHistory(currentHistory);

      // Submit contact form
      const success = await onSubmitContact(updatedData);
      
      const postSubmitHistory = [...currentHistory];
      if (success) {
        postSubmitHistory.push({ text: 'SUCCESS: Message transmitted successfully!', type: 'success' });
        postSubmitHistory.push({ text: 'Command console reset. Enter command:', type: 'sys' });
      } else {
        postSubmitHistory.push({ text: 'ERROR: Message transmission failed. Try again.', type: 'error' });
      }
      
      setContactWizard({ active: false, step: 0, data: { name: '', email: '', subject: '', message: '' } });
      setHistory(postSubmitHistory);
    }
  };

  // GUI Form Submission handler
  const handleGuiSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ success: null, error: null, loading: true });
    
    const success = await onSubmitContact(guiForm);
    if (success) {
      setFormStatus({ success: 'Message sent successfully!', error: null, loading: false });
      setGuiForm({ name: '', email: '', subject: '', message: '' });
    } else {
      setFormStatus({ success: null, error: 'Failed to send message. Please try again.', loading: false });
    }
  };

  const handleGuiChange = (e) => {
    setGuiForm({
      ...guiForm,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="terminal-wrapper">
      <div className="terminal-header-bar">
        <div className="terminal-dots">
          <div className="terminal-dot-btn red"></div>
          <div className="terminal-dot-btn yellow"></div>
          <div className="terminal-dot-btn green"></div>
        </div>
        <div className="terminal-title">
          {isTerminalMode ? 'developer-console - visitor@portfolio' : 'contact-form-gui'}
        </div>
        <button 
          className="terminal-mode-toggle"
          onClick={() => setIsTerminalMode(!isTerminalMode)}
        >
          {isTerminalMode ? 'Switch to Standard Form' : 'Switch to Terminal Console'}
        </button>
      </div>

      <div 
        className="terminal-body-content"
        style={{ background: isTerminalMode ? '#05070c' : 'rgba(7, 10, 19, 0.45)', color: isTerminalMode ? '#a78bfa' : 'var(--text-primary)' }}
      >
        {isTerminalMode ? (
          /* Terminal Console Mode */
          <>
            <div className="terminal-console-history">
              {history.map((line, idx) => {
                let colorClass = '#a78bfa'; // default violet
                if (line.type === 'sys') colorClass = '#06b6d4'; // cyan
                if (line.type === 'input') colorClass = '#f3f4f6'; // white
                if (line.type === 'error') colorClass = '#ef4444'; // red
                if (line.type === 'success') colorClass = '#10b981'; // emerald
                if (line.type === 'prompt') colorClass = '#fbbf24'; // amber
                if (line.type === 'header') colorClass = '#f472b6'; // pink

                return (
                  <div key={idx} className="terminal-line" style={{ color: colorClass }}>
                    {line.text}
                  </div>
                );
              })}
              <div ref={terminalEndRef} />
            </div>
            
            <form onSubmit={handleCommandSubmit} className="terminal-input-prompt">
              <span>{contactWizard.active ? `wizard-step-${contactWizard.step} :>` : 'visitor@portfolio:~$'}</span>
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                autoFocus
                placeholder={contactWizard.active ? "Type details here..." : "Type 'help'..."}
              />
            </form>
          </>
        ) : (
          /* Standard GUI Form Mode */
          <form onSubmit={handleGuiSubmit} className="contact-form-gui">
            <div className="form-group-row">
              <div className="form-field-group">
                <label>Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={guiForm.name}
                  onChange={handleGuiChange}
                  required 
                  placeholder="John Doe"
                />
              </div>
              <div className="form-field-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={guiForm.email}
                  onChange={handleGuiChange}
                  required 
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="form-field-group">
              <label>Subject</label>
              <input 
                type="text" 
                name="subject"
                value={guiForm.subject}
                onChange={handleGuiChange}
                required 
                placeholder="Collaboration Opportunity"
              />
            </div>

            <div className="form-field-group">
              <label>Message</label>
              <textarea 
                name="message"
                value={guiForm.message}
                onChange={handleGuiChange}
                required 
                placeholder="Hi there, I would love to talk about a project..."
              ></textarea>
            </div>

            {formStatus.success && <div style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>{formStatus.success}</div>}
            {formStatus.error && <div style={{ color: '#ef4444', fontSize: '0.9rem' }}>{formStatus.error}</div>}

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%' }}
              disabled={formStatus.loading}
            >
              {formStatus.loading ? 'Transmitting...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
