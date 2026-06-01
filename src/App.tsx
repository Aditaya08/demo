import React, { useState, useEffect, useRef } from 'react';
import { 
  Apple, Wifi, Battery, Search, Settings, Headphones, Monitor, 
  Maximize2, Minimize2, ChevronDown, User, Mic, MicOff, Video, 
  Phone, Info, MessageSquare, Grid, Lock, Sparkles, X, ArrowUp, 
  RotateCw, ArrowLeft, ArrowRight, Globe, BookOpen, Trash2
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'alma';
  text: string;
  type: 'text' | 'voice';
}

function App() {
  // Navigation & States
  const [activeTab, setActiveTab] = useState<'desktop' | 'meet'>('desktop');
  const [isAlmaOpen, setIsAlmaOpen] = useState(true);
  const [isAlmaMinimized, setIsAlmaMinimized] = useState(false);
  const [isNotesActive, setIsNotesActive] = useState(false);
  const [isNotesMinimized, setIsNotesMinimized] = useState(false);
  
  // Chat engine states
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'alma',
      text: '• 4:00-5:45 pm - investor call\n\nafternoon is kinda packed 🥲',
      type: 'text'
    },
    {
      id: '2',
      sender: 'user',
      text: 'move investor call to Friday',
      type: 'voice'
    },
    {
      id: '3',
      sender: 'alma',
      text: "done, moved it to Friday, 4 pm.\nhere's the meet link: https://meet.google.com/sbc-dmkr-uqk\n\nalso, added a 30mins buffer for the prep\ni thought you might need it",
      type: 'text'
    },
    {
      id: '4',
      sender: 'user',
      text: 'and setup an ideation call on thursday with the product & design team',
      type: 'voice'
    },
    {
      id: '5',
      sender: 'alma',
      text: "checked everyone's calendar - looks like everyone is free in the evening\n\nshould i schedule it for the Thursday, evening 5pm and send invites to everyone?\n\nalso, you've had this meeting 3 times in the last 2 weeks – want me to put together a prep doc for you?",
      type: 'text'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isAlmaTyping, setIsAlmaTyping] = useState(false);
  
  // Desktop Drag-and-drop system
  const [position, setPosition] = useState({ 
    x: typeof window !== 'undefined' ? Math.max(20, (window.innerWidth - 780) / 2) : 280, 
    y: typeof window !== 'undefined' ? Math.max(40, (window.innerHeight - 560) / 2) : 70 
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const chatEndRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  
  // Meeting transcripts
  const [transcripts, setTranscripts] = useState<Array<{ sender: string; time: string; text: string }>>([
    { sender: 'John Doe', time: '12:32 PM', text: "Hey everyone! Thanks for joining the sync." },
    { sender: 'Sarah', time: '12:32 PM', text: "Hi! Ready to review the new design systems." }
  ]);

  // System Time / Date clock
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      
      // Format Time: 9:41 AM
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
      
      // Format Date: Mon Jun 2
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      setCurrentDate(`${days[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Drag window event handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('.traffic-light') || target.closest('.mac-btn') || target.closest('.mac-btn-icon') || target.closest('input') || target.closest('button')) {
      return;
    }
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const newX = Math.max(10, Math.min(window.innerWidth - 790, e.clientX - dragOffset.x));
      const newY = Math.max(30, Math.min(window.innerHeight - 580, e.clientY - dragOffset.y));
      
      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  // Autoscroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isAlmaTyping]);

  // Interactive Voice/Chat Engine replies
  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      type: 'voice'
    };

    setChatMessages(prev => [...prev, userMsg]);
    const originalInput = inputValue.toLowerCase().trim();
    setInputValue('');
    setIsAlmaTyping(true);

    setTimeout(() => {
      let replyText = '';
      if (originalInput.includes('yes') || originalInput.includes('sure') || originalInput.includes('schedule') || originalInput.includes('ok')) {
        replyText = "Awesome! I've scheduled the Ideation Call for Thursday at 5:00 PM and sent calendar invites to the entire product & design team.\n\nI am also putting together a comprehensive prep doc using notes from your last 3 syncs. I'll share a draft with you shortly! 📄✨";
      } else if (originalInput.includes('meet') || originalInput.includes('link') || originalInput.includes('join')) {
        replyText = "Here is the direct Google Meet link to jump on the call: https://meet.google.com/hrw-mnor-fmr\n\nI will be waiting inside the call to capture notes, highlight action items, and provide suggestions in real-time. See you there! 🎙️";
      } else {
        replyText = `Got it! I am processing your request. I've noted down your instruction: "${originalInput}".\n\nWould you like me to coordinate this on your calendar, summarize your recent meetings, or fetch any specific documents for you?`;
      }

      const almaReply: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'alma',
        text: replyText,
        type: 'text'
      };

      setChatMessages(prev => [...prev, almaReply]);
      setIsAlmaTyping(false);
    }, 1500);
  };

  // Soundwave and transcript simulators for meet
  useEffect(() => {
    if (!isNotesActive) return;

    const transcriptPhrases = [
      { sender: 'Sarah', text: "Let's make sure the corners have a 16px border-radius, it looks super premium!" },
      { sender: 'John Doe', text: "Agreed. What about the accent colors? Should we stick to orange?" },
      { sender: 'Sarah', text: "Yes, standardizing on vivid orange (#ff5f15) creates an amazing contrast." },
      { sender: 'Alma AI', text: "Suggested: Added border-radius (16px) and vivid orange accent to the Design System board." }
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < transcriptPhrases.length) {
        const item = transcriptPhrases[index];
        setTranscripts(prev => [
          ...prev, 
          { sender: item.sender, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), text: item.text }
        ]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 6000);

    return () => clearInterval(interval);
  }, [isNotesActive]);

  // Publish active transcripts summary back to chat window
  const handlePublishNotes = () => {
    setIsNotesActive(false);
    setActiveTab('desktop');
    setIsAlmaOpen(true);
    setChatMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'alma',
        text: "Here is a quick summary of the notes I captured from your meeting:\n\n• Verified design system coordinates.\n• Confirmed 16px corner roundness standard.\n• Standardized vivid orange (#ff5f15) brand accent.\n\nShould I compile this into a full document?",
        type: 'text'
      }
    ]);
  };

  return (
    <div className="app-container">
      {/* 1. macOS Finder Menu Bar */}
      <header className="menu-bar">
        <div className="menu-left">
          <span className="menu-item font-bold apple-icon"><Apple className="w-4 h-4 fill-white text-white" /></span>
          <span className="menu-item font-semibold">Finder</span>
          <span className="menu-item">File</span>
          <span className="menu-item">Edit</span>
          <span className="menu-item">View</span>
          <span className="menu-item">Go</span>
          <span className="menu-item">Window</span>
          <span className="menu-item">Help</span>
        </div>
        <div className="menu-right">
          <span className="menu-item"><Battery className="w-4 h-4" /></span>
          <span className="menu-item"><Wifi className="w-4 h-4" /></span>
          <span className="menu-item"><Search className="w-4 h-4" /></span>
          <span className="menu-item" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', display: 'inline-block' }}></span>
            Alma
          </span>
          <span className="menu-item font-medium">{currentDate}</span>
          <span className="menu-item font-medium">{currentTime}</span>
        </div>
      </header>

      {/* Main Desktop Area */}
      <main className="desktop-area">
        {activeTab === 'desktop' ? (
          /* =========================================================================
             A. macOS DESKTOP SIMULATOR SCREEN
             ========================================================================= */
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            
            {/* 1. Draggable Chat Window ("Ask Alma") */}
            {isAlmaOpen && !isAlmaMinimized && (
              <div 
                ref={windowRef}
                style={{ 
                  left: `${position.x}px`, 
                  top: `${position.y}px`,
                  width: '780px',
                  height: '560px'
                }}
                className="chat-window"
              >
                {/* Window header */}
                <div onMouseDown={handleMouseDown} className="window-header">
                  <div className="header-left">
                    <div className="traffic-lights">
                      <button onClick={() => setIsAlmaOpen(false)} className="traffic-light traffic-close" aria-label="Close"></button>
                      <button onClick={() => setIsAlmaMinimized(true)} className="traffic-light traffic-minimize" aria-label="Minimize"></button>
                      <button className="traffic-light traffic-maximize" aria-label="Maximize"></button>
                    </div>
                    <span className="window-title">Ask Alma</span>
                    <span className="shortcut-pill">⌥ ␣</span>
                  </div>

                  <div className="header-right">
                    <button 
                      onClick={() => {
                        setActiveTab('meet');
                        setIsNotesActive(true);
                      }}
                      className="mac-btn"
                    >
                      <span>Capture</span>
                      <span className="shortcut-pill" style={{ fontSize: '9px', padding: '1px 3px' }}>⌥ S</span>
                    </button>
                    <button className="mac-btn-icon"><Headphones className="w-4 h-4" /></button>
                    <button className="mac-btn-icon"><Monitor className="w-4 h-4" /></button>
                    <button className="mac-btn-icon"><Settings className="w-4 h-4" /></button>
                  </div>
                </div>

                {/* Chat window body */}
                <div className="chat-body">
                  {chatMessages.map((msg) => {
                    if (msg.sender === 'alma') {
                      return (
                        <div key={msg.id} className="message-row alma">
                          <div className="alma-text">
                            {msg.text.includes('https://meet.google.com') ? (
                              <>
                                {msg.text.split('https://meet.google.com/sbc-dmkr-uqk')[0]}
                                <button 
                                  onClick={() => setActiveTab('meet')}
                                  style={{
                                    color: '#f97316', 
                                    background: 'transparent', 
                                    border: 'none', 
                                    textDecoration: 'underline', 
                                    fontWeight: '600', 
                                    cursor: 'pointer',
                                    fontSize: '14.5px'
                                  }}
                                >
                                  https://meet.google.com/sbc-dmkr-uqk
                                </button>
                                {msg.text.split('https://meet.google.com/sbc-dmkr-uqk')[1]}
                              </>
                            ) : msg.text}
                          </div>
                        </div>
                      );
                    } else {
                      return (
                        <div key={msg.id} className="message-row user">
                          {/* S-shaped Voice Arrow Indicator */}
                          <div className="chat-arrow-container">
                            <svg className="chat-arrow" viewBox="0 0 20 28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                              <path d="M1 2C1 14 16 12 16 26" />
                            </svg>
                          </div>
                          <div className="voice-card">
                            {msg.text}
                          </div>
                        </div>
                      );
                    }
                  })}

                  {/* Typing Indicator */}
                  {isAlmaTyping && (
                    <div className="typing-indicator">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Input panel footer */}
                <form onSubmit={handleSendMessage} className="window-footer">
                  <div className="input-wrapper">
                    <input 
                      type="text" 
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type your message..."
                      className="message-input"
                    />
                    <button 
                      type="submit" 
                      className={`send-button ${inputValue.trim() ? 'active' : ''}`}
                      disabled={!inputValue.trim()}
                    >
                      <ArrowUp className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 2. Desktop Minimized Hint Widget */}
            {(!isAlmaOpen || isAlmaMinimized) && (
              <div 
                onClick={() => {
                  setIsAlmaOpen(true);
                  setIsAlmaMinimized(false);
                }}
                className="hint-widget"
              >
                <div className="hint-content">
                  <div className="hint-row">
                    <span>Ask Alma</span>
                    <span className="shortcut-pill">⌥ ␣</span>
                  </div>
                  <div className="hint-row border-b">
                    <span>Capture</span>
                    <span className="shortcut-pill">⌥ S</span>
                  </div>
                  <div className="hint-icons">
                    <Headphones className="w-4 h-4" />
                    <Monitor className="w-4 h-4" />
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            )}

          </div>
        ) : (
          /* =========================================================================
             B. GOOGLE MEET CALL WEB CLIENT SIMULATOR
             ========================================================================= */
          <div className="meet-container">
            <div className="chrome-browser">
              {/* Chrome Top Bar */}
              <div className="chrome-header">
                <div className="chrome-actions">
                  <button onClick={() => setActiveTab('desktop')} className="mac-btn-icon" style={{ padding: '4px' }}><ArrowLeft className="w-4 h-4" /></button>
                  <button className="mac-btn-icon" style={{ padding: '4px', color: 'rgba(255,255,255,0.2)' }}><ArrowRight className="w-4 h-4" /></button>
                  <button className="mac-btn-icon" style={{ padding: '4px' }}><RotateCw className="w-3.5 h-3.5" /></button>
                </div>
                
                <div className="chrome-address-bar">
                  <Lock className="w-3.5 h-3.5 text-green-400" />
                  <span className="chrome-address-text">https://meet.google.com/hrw-mnor-fmr</span>
                </div>
                
                <div className="chrome-badge">
                  <Globe className="w-4 h-4" />
                  <span>Google Chrome</span>
                </div>
              </div>

              {/* Viewport content */}
              <div className="meet-viewport">
                
                {/* 1. Main Participant: John Doe */}
                <div className="participant-tile large-tile">
                  <div className="participant-center">
                    <div className="large-avatar">
                      <User className="w-12 h-12 text-white/90" />
                    </div>
                    <span className="participant-name-text">John Doe</span>
                  </div>
                  <div className="tile-badge-name">John Doe</div>
                  <div className="tile-badge-status"><MicOff className="w-4 h-4" /></div>
                </div>

                {/* 2. PIP Participant: Sarah */}
                <div className="participant-tile pip-tile">
                  <div className="participant-center" style={{ gap: '8px' }}>
                    <div className="pip-avatar">
                      <User className="w-5 h-5 text-white/90" />
                    </div>
                    <span className="participant-name-text">Sarah</span>
                  </div>
                  <div className="tile-badge-name">Sarah</div>
                  <div className="tile-badge-status" style={{ width: '20px', height: '20px', top: '8px', right: '8px' }}>
                    <MicOff className="w-2.5 h-2.5" />
                  </div>
                </div>

                {/* 3. Google Meet Extension Widgets (Alma Note states) */}
                {/* State 1: Active Expanded notes */}
                {isNotesActive && !isNotesMinimized && (
                  <div className="notes-extension">
                    <div className="notes-header">
                      <div className="notes-title">
                        <Sparkles className="w-4 h-4 text-orange-500" />
                        <span>Alma AI Notes</span>
                      </div>
                      <div className="notes-actions">
                        <button onClick={() => setIsNotesMinimized(true)} className="mac-btn-icon" style={{ padding: '4px' }}><Minimize2 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setIsNotesActive(false)} className="mac-btn-icon" style={{ padding: '4px' }}><X className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>

                    <div className="notes-soundwave-container">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="soundwave">
                          <span className="soundwave-bar"></span>
                          <span className="soundwave-bar"></span>
                          <span className="soundwave-bar"></span>
                          <span className="soundwave-bar"></span>
                          <span className="soundwave-bar"></span>
                        </div>
                        <span className="notes-soundwave-text">Active note-taking</span>
                      </div>
                      <div className="notes-ping"></div>
                    </div>

                    <div className="transcript-feed">
                      {transcripts.map((t, idx) => (
                        <div key={idx} className="transcript-item">
                          <div className="transcript-item-header">
                            <span className={t.sender === 'Alma AI' ? 'transcript-item-header ai' : ''}>
                              {t.sender === 'Alma AI' && <Sparkles className="w-3 h-3 inline mr-1" />}
                              {t.sender}
                            </span>
                            <span className="transcript-time">{t.time}</span>
                          </div>
                          <p className={`transcript-text ${t.sender === 'Alma AI' ? 'ai' : ''}`}>{t.text}</p>
                        </div>
                      ))}
                    </div>

                    <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.1)' }}>
                      <button 
                        onClick={handlePublishNotes} 
                        className="mac-btn" 
                        style={{ 
                          width: '100%', 
                          justifyContent: 'center', 
                          background: 'var(--accent-orange)', 
                          borderColor: 'transparent', 
                          height: '36px',
                          fontSize: '13px'
                        }}
                      >
                        Publish to Chat
                      </button>
                    </div>
                  </div>
                )}

                {/* State 2: Unopened Start Widget popover */}
                {!isNotesActive && (
                  <div className="start-notes-popover">
                    <div className="notes-popover-header">
                      <div className="popover-icon">👾</div>
                      <div className="popover-text">
                        <span className="popover-title">Start Alma Notes</span>
                        <span className="popover-sub">Take notes & get suggestions in real time</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsNotesActive(true)} 
                      className="mac-btn" 
                      style={{ 
                        width: '100%', 
                        justifyContent: 'center', 
                        background: 'var(--accent-orange)', 
                        borderColor: 'transparent', 
                        height: '36px',
                        fontSize: '13px'
                      }}
                    >
                      Take Notes
                      <ChevronDown className="w-3.5 h-3.5 ml-1" />
                    </button>
                  </div>
                )}

                {/* State 3: Minimized capsule pill */}
                {isNotesActive && isNotesMinimized && (
                  <div onClick={() => setIsNotesMinimized(false)} className="notes-capsule">
                    <span className="capsule-face">👾</span>
                    <div className="capsule-dots">
                      <span className="capsule-dot"></span>
                      <span className="capsule-dot"></span>
                      <span className="capsule-dot"></span>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Control Bar */}
              <div className="meet-footer">
                <div className="meet-time">12:32 PM | hrw-mnor-fmr</div>
                <div className="meet-controls">
                  <button className="meet-controls-btn"><Mic className="w-4 h-4" /></button>
                  <button className="meet-controls-btn"><Video className="w-4 h-4" /></button>
                  <button className="meet-controls-btn"><Grid className="w-4 h-4" /></button>
                  <button className="meet-controls-btn"><MessageSquare className="w-4 h-4" /></button>
                  <button onClick={() => setActiveTab('desktop')} className="meet-controls-btn hangup"><Phone className="w-4 h-4 rotate-[135deg]" /></button>
                </div>
                <div className="meet-icons-right">
                  <Info className="w-4 h-4 cursor-pointer" />
                  <UsersListCount />
                  <Settings className="w-4 h-4 cursor-pointer" />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 3. macOS Bottom Dock container */}
      <footer style={{ width: '100%', display: 'flex', justifyContent: 'center', paddingBottom: '12px' }}>
        <div className="dock-container">
          <div onClick={() => setActiveTab('desktop')} className="dock-icon-wrapper">
            <span className="dock-icon-tooltip">Finder</span>
            <div className="dock-icon finder">Finder</div>
            <span className={`dock-dot ${activeTab === 'desktop' ? 'active' : ''}`}></span>
          </div>

          <div onClick={() => setActiveTab('meet')} className="dock-icon-wrapper">
            <span className="dock-icon-tooltip">Google Meet</span>
            <div className="dock-icon meet"><Video className="w-5 h-5 text-white" /></div>
            <span className={`dock-dot ${activeTab === 'meet' ? 'active' : ''}`}></span>
          </div>

          <div 
            onClick={() => {
              setActiveTab('desktop');
              setIsAlmaOpen(prev => !prev);
              setIsAlmaMinimized(false);
            }} 
            className="dock-icon-wrapper"
          >
            <span className="dock-icon-tooltip">Ask Alma</span>
            <div className="dock-icon alma">👾</div>
            <span className={`dock-dot ${isAlmaOpen && activeTab === 'desktop' ? 'active' : ''}`}></span>
          </div>

          <div className="dock-icon-wrapper">
            <span className="dock-icon-tooltip">Calendar</span>
            <div className="dock-icon calendar">
              <span className="cal-month">Jul</span>
              <span className="cal-day">17</span>
            </div>
            <span className="dock-dot"></span>
          </div>

          <div className="dock-icon-wrapper">
            <span className="dock-icon-tooltip">Books</span>
            <div className="dock-icon books"><BookOpen className="w-5 h-5 text-white" /></div>
            <span className="dock-dot"></span>
          </div>

          <div 
            onClick={() => window.open('https://www.figma.com/design/Wq5WIOitT4BMle3YGFbFbP/Designs-for-Assignment--Copy-?node-id=0-1&m=dev', '_blank')}
            className="dock-icon-wrapper"
          >
            <span className="dock-icon-tooltip">Figma Designs</span>
            <div className="dock-icon figma">FIG</div>
            <span className="dock-dot"></span>
          </div>

          <div className="dock-icon-wrapper">
            <span className="dock-icon-tooltip">Trash</span>
            <div className="dock-icon trash"><Trash2 className="w-5 h-5" /></div>
            <span className="dock-dot"></span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponent for Meet user count badge
function UsersListCount() {
  return (
    <div className="flex items-center gap-1 cursor-pointer" title="Participants" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <User className="w-4 h-4" />
      <span style={{ fontSize: '10px', fontWeight: 'bold', background: '#3c4043', padding: '2px 6px', borderRadius: '99px', color: '#fff', lineHeight: '1' }}>2</span>
    </div>
  );
}

export default App;
