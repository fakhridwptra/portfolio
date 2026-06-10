import React, { useState, useEffect } from 'react';
import './App.css';
import { translations } from './translations';
import profileImg from './assets/poto_profil.jpeg';
import SpaceBackground from './SpaceBackground';
import Interactive3DShape from './Interactive3DShape';
import CursorStardust from './CursorStardust';

// Hardcoded particle layout to avoid resetting animations on render
const particlesData = Array.from({ length: 15 }).map((_, i) => ({
  left: `${(i * 6.5) + 4}%`,
  animationDelay: `${(i * 0.9)}s`,
  animationDuration: `${10 + (i % 4) * 4}s`
}));

const codeSnippets = {
  kotlin: [
    [
      { type: 'comment', text: '// CornAI - YOLOv8 TFLite Leaf Scan' }
    ],
    [
      { type: 'keyword', text: 'class ' },
      { type: 'type', text: 'LeafScannerAnalyzer' },
      { type: 'symbol', text: '(' }
    ],
    [
      { type: 'text', text: '    ' },
      { type: 'keyword', text: 'private val ' },
      { type: 'text', text: 'classifier' },
      { type: 'symbol', text: ': ' },
      { type: 'type', text: 'YOLOv8Classifier' }
    ],
    [
      { type: 'symbol', text: ') : ' },
      { type: 'type', text: 'ImageAnalysis.Analyzer' },
      { type: 'symbol', text: ' {' }
    ],
    [
      { type: 'text', text: '    ' },
      { type: 'keyword', text: 'override fun ' },
      { type: 'function', text: 'analyze' },
      { type: 'symbol', text: '(' },
      { type: 'text', text: 'image' },
      { type: 'symbol', text: ': ' },
      { type: 'type', text: 'ImageProxy' },
      { type: 'symbol', text: ') {' }
    ],
    [
      { type: 'text', text: '        ' },
      { type: 'keyword', text: 'val ' },
      { type: 'text', text: 'bitmap = image.' },
      { type: 'function', text: 'toBitmap' },
      { type: 'symbol', text: '()' }
    ],
    [
      { type: 'text', text: '        ' },
      { type: 'keyword', text: 'val ' },
      { type: 'text', text: 'results = classifier.' },
      { type: 'function', text: 'detect' },
      { type: 'symbol', text: '(' },
      { type: 'text', text: 'bitmap' },
      { type: 'symbol', text: ')' }
    ],
    [
      { type: 'text', text: '        ' },
      { type: 'function', text: 'updateUI' },
      { type: 'symbol', text: '(' },
      { type: 'text', text: 'results' },
      { type: 'symbol', text: ')' }
    ],
    [
      { type: 'text', text: '        image.' },
      { type: 'function', text: 'close' },
      { type: 'symbol', text: '()' }
    ],
    [
      { type: 'text', text: '    }' }
    ],
    [
      { type: 'symbol', text: '}' }
    ]
  ],
  react: [
    [
      { type: 'comment', text: '// Spotlight Border Glow Calculation' }
    ],
    [
      { type: 'keyword', text: 'const ' },
      { type: 'function', text: 'handleCardMouseMove ' },
      { type: 'symbol', text: '= (' },
      { type: 'text', text: 'e' },
      { type: 'symbol', text: ') => {' }
    ],
    [
      { type: 'text', text: '    ' },
      { type: 'keyword', text: 'const ' },
      { type: 'text', text: 'card = e.currentTarget;' }
    ],
    [
      { type: 'text', text: '    ' },
      { type: 'keyword', text: 'const ' },
      { type: 'text', text: 'rect = card.' },
      { type: 'function', text: 'getBoundingClientRect' },
      { type: 'symbol', text: '();' }
    ],
    [
      { type: 'text', text: '    ' },
      { type: 'keyword', text: 'const ' },
      { type: 'text', text: 'x = e.clientX - rect.left;' }
    ],
    [
      { type: 'text', text: '    ' },
      { type: 'keyword', text: 'const ' },
      { type: 'text', text: 'y = e.clientY - rect.top;' }
    ],
    [
      { type: 'text', text: '    card.style.' },
      { type: 'function', text: 'setProperty' },
      { type: 'symbol', text: '(' },
      { type: 'string', text: '"--mouse-x"' },
      { type: 'symbol', text: ', ' },
      { type: 'string', text: '`' },
      { type: 'symbol', text: '${' },
      { type: 'text', text: 'x' },
      { type: 'symbol', text: '}' },
      { type: 'string', text: 'px`' },
      { type: 'symbol', text: ');' }
    ],
    [
      { type: 'text', text: '    card.style.' },
      { type: 'function', text: 'setProperty' },
      { type: 'symbol', text: '(' },
      { type: 'string', text: '"--mouse-y"' },
      { type: 'symbol', text: ', ' },
      { type: 'string', text: '`' },
      { type: 'symbol', text: '${' },
      { type: 'text', text: 'y' },
      { type: 'symbol', text: '}' },
      { type: 'string', text: 'px`' },
      { type: 'symbol', text: ');' }
    ],
    [
      { type: 'symbol', text: '};' }
    ]
  ],
  laravel: [
    [
      { type: 'comment', text: '// Authentic Source Verification API' }
    ],
    [
      { type: 'keyword', text: 'class ' },
      { type: 'type', text: 'HoaxDetectionController' },
      { type: 'keyword', text: ' extends ' },
      { type: 'type', text: 'Controller' },
      { type: 'symbol', text: ' {' }
    ],
    [
      { type: 'text', text: '    ' },
      { type: 'keyword', text: 'public function ' },
      { type: 'function', text: 'verify' },
      { type: 'symbol', text: '(' },
      { type: 'type', text: 'Request ' },
      { type: 'text', text: '$request' },
      { type: 'symbol', text: ') {' }
    ],
    [
      { type: 'text', text: '        ' },
      { type: 'text', text: '$validated = $request->' },
      { type: 'function', text: 'validate' },
      { type: 'symbol', text: '([' }
    ],
    [
      { type: 'text', text: '            ' },
      { type: 'string', text: '"text"' },
      { type: 'symbol', text: ' => ' },
      { type: 'string', text: '"required|string"' }
    ],
    [
      { type: 'text', text: '        ]);' }
    ],
    [
      { type: 'text', text: '        ' },
      { type: 'text', text: '$score = $this->nlpService->' },
      { type: 'function', text: 'analyze' },
      { type: 'symbol', text: '(' },
      { type: 'text', text: '$validated[' },
      { type: 'string', text: '"text"' },
      { type: 'symbol', text: ']);' }
    ],
    [
      { type: 'text', text: '        ' },
      { type: 'keyword', text: 'return ' },
      { type: 'function', text: 'response' },
      { type: 'symbol', text: '()->' },
      { type: 'function', text: 'json' },
      { type: 'symbol', text: '([' },
      { type: 'string', text: '"confidence"' },
      { type: 'symbol', text: ' => ' },
      { type: 'text', text: '$score' },
      { type: 'symbol', text: ']);' }
    ],
    [
      { type: 'text', text: '    }' }
    ],
    [
      { type: 'symbol', text: '}' }
    ]
  ]
};

const renderHighlightedCode = (lines) => {
  return lines.map((line, i) => (
    <div key={i} style={{ display: 'flex', flexWrap: 'wrap' }}>
      {line.map((token, j) => {
        let className = '';
        if (token.type === 'keyword') className = 'code-keyword';
        else if (token.type === 'string') className = 'code-string';
        else if (token.type === 'function') className = 'code-function';
        else if (token.type === 'comment') className = 'code-comment';
        else if (token.type === 'type') className = 'code-type';
        else if (token.type === 'symbol') className = 'code-symbol';
        return (
          <span key={j} className={className}>
            {token.text}
          </span>
        );
      })}
    </div>
  ));
};

const themeStyles = {
  mono: { // Premium Black & White / Platinum Silver
    '--accent-primary': '#ffffff',
    '--accent-secondary': '#a1a1aa',
    '--accent-glow': 'rgba(255, 255, 255, 0.15)',
    '--accent-glow-purple': 'rgba(161, 161, 170, 0.15)',
    '--accent-emerald': '#e4e4e7'
  }
};

// Custom Hook for clean typewriter typing reveal
function useScramble(text, startDelay = 0, duration = 1000) {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    if (!text) return;
    let isMounted = true;
    let index = 0;
    const speed = Math.max(15, Math.floor(duration / text.length));
    
    setDisplayText(''); // Reset
    
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (!isMounted) {
          clearInterval(interval);
          return;
        }
        index++;
        if (index > text.length) {
          setDisplayText(text);
          clearInterval(interval);
          return;
        }
        
        setDisplayText(text.substring(0, index));
      }, speed);
    }, startDelay);

    return () => {
      isMounted = false;
      clearTimeout(timeout);
    };
  }, [text, startDelay, duration]);

  return displayText;
}

// Typewriter title cycler for Hero section (Clean Typing-Deleting Typewriter Loop)
function ScramblingTitle({ titles }) {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(80);

  useEffect(() => {
    let isMounted = true;
    const currentWordIndex = loopNum % titles.length;
    const fullText = titles[currentWordIndex];

    const handleTick = () => {
      if (!isMounted) return;

      if (!isDeleting) {
        // Typing: add one character
        const nextText = fullText.substring(0, displayText.length + 1);
        setDisplayText(nextText);
        
        // If finished typing, pause before deleting
        if (nextText === fullText) {
          setTypingSpeed(2500); // Hold for 2.5s
          setIsDeleting(true);
        } else {
          // Natural typing speed (60ms - 100ms per character)
          setTypingSpeed(60 + Math.random() * 40);
        }
      } else {
        // Deleting: remove one character
        const nextText = fullText.substring(0, displayText.length - 1);
        setDisplayText(nextText);

        // If finished deleting, pause before typing next word
        if (nextText === '') {
          setIsDeleting(false);
          setLoopNum(prev => prev + 1);
          setTypingSpeed(400); // 400ms pause before starting next word
        } else {
          // Deleting is fast and constant (30ms per character)
          setTypingSpeed(30);
        }
      }
    };

    const timer = setTimeout(handleTick, typingSpeed);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [displayText, isDeleting, loopNum, titles, typingSpeed]);

  return (
    <span className="hero-title-glow typewriter-container">
      {displayText || '\u00A0'}
      <span className="typewriter-cursor">|</span>
    </span>
  );
}

function App() {
  const [lang, setLang] = useState('en');
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isWarping, setIsWarping] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [activeProject, setActiveProject] = useState(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  // God-tier feature states
  const [accentColor, setAccentColor] = useState('mono');
  const [showPicker, setShowPicker] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const progressIntervalRef = React.useRef(null);
  const scrollTimeoutRef = React.useRef(null);
  // loadingLogs state removed in favor of pure render function
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'output', text: 'Initializing FakhriOS v1.0.0 shell...' },
    { type: 'output', text: 'Type "help" to see available commands.' }
  ]);
  const [codeTab, setCodeTab] = useState('kotlin');
  const [showCvPreview, setShowCvPreview] = useState(false);
  const [isHackerMode, setIsHackerMode] = useState(false);
  const [projectFilter, setProjectFilter] = useState('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Reset active carousel index when project filter changes
  useEffect(() => {
    setActiveProjectIndex(0);
  }, [projectFilter]);

  const getLoadingLogs = (progress) => {
    const logs = ['> INITIALIZING PORTFOLIO ENGINE...'];
    if (progress >= 20) logs.push('> SECURING Connection... STATUS: ESTABLISHED');
    if (progress >= 40) logs.push('> RETRIEVING FAKHRI\'S PROFILE & BIOGRAPHY...');
    if (progress >= 65) logs.push('> WELCOME TO MY PORTFOLIO!');
    if (progress >= 85) logs.push('> USER: FAKHRI DWI PUTRA (BINUS CS)');
    if (progress >= 95) logs.push('> ACCESS GRANTED. SYSTEM ONLINE.');
    return logs;
  };

  const t = translations[lang];
  const scrambledSplashSubtitle = useScramble(t.hero.title, 750, 1000);

  // Web Audio Synthesizer
  const playSynthSound = (frequency = 1200, type = 'sine', duration = 0.04) => {
    if (isMuted) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.015, ctx.currentTime); // Low volume
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  };

  const handleHoverSound = () => playSynthSound(1300, 'sine', 0.03);
  const handleClickSound = () => playSynthSound(800, 'triangle', 0.06);

  const handleNavLinkClick = (e, id) => {
    if (e) e.preventDefault();
    setIsMobileMenuOpen(false);
    handleClickSound();
    
    // Trigger warp speed animation
    setIsWarping(true);
    const timer = setTimeout(() => {
      setIsWarping(false);
    }, 800);

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 3D Card Parallax & Spotlight Border effect
  const handleCardMouseMove = (e) => {
    if (typeof e.clientX !== 'number' || typeof e.clientY !== 'number') return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((centerY - y) / centerY) * 3; // Max 3 deg
    const rotateY = ((x - centerX) / centerX) * 3; // Max 3 deg
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.008, 1.008, 1.008)`;
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = '';
  };

  const handleSkipIntro = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    // Play enter click sound
    playSynthSound(600, 'triangle', 0.08);
    setIsFadingOut(true);
    setTimeout(() => setIsLoading(false), 800); // 800ms smooth fade-out to match CSS transition
  };

  // Loading Screen simulated progress ticks (Cinematic Slowdown - Waits for User Click at 100%)
  useEffect(() => {
    progressIntervalRef.current = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressIntervalRef.current);
          return 100;
        }
        return prev + 1;
      });
    }, 32); // 32ms tick = ~3.2 seconds duration. Stays at 100% until clicked.

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, []);

  // Terminal commands interpreter
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    
    const inputCmd = terminalInput.trim().toLowerCase();
    const newLines = [...terminalHistory, { type: 'input', text: terminalInput }];
    
    let replyText = '';
    
    switch(inputCmd) {
      case 'help':
        replyText = lang === 'en' 
          ? 'Available commands: help, skills, projects, education, secret, clear'
          : 'Perintah tersedia: help, skills, projects, education, secret, clear';
        break;
      case 'skills':
        replyText = `Mobile: Kotlin, Jetpack Compose, React Native. Frontend: React.js, Vue.js. Backend: Node.js, Laravel. DevOps & DB: Docker, GCP, MySQL.`;
        break;
      case 'projects':
        replyText = `Featured: 1. CornAI (Hackathon elevAte 2025 Winner) | 2. Tabayun (National Essay Winner) | 3. Hoax Detection Web App`;
        break;
      case 'education':
        replyText = `Bina Nusantara University, Bachelor of Computer Science. Graduation Expected: 2027 in Bandung, Indonesia.`;
        break;
      case 'secret':
        replyText = `Easter Egg Unlocked! 🔑 "Fakhri Dwi Putra is an exceptional Full-Stack & Mobile Engineer. Hire him immediately!"`;
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      default:
        replyText = lang === 'en'
          ? `Command not found: "${inputCmd}". Type "help" for a list of commands.`
          : `Perintah tidak ditemukan: "${inputCmd}". Ketik "help" untuk melihat daftar perintah.`;
    }
    
    setTerminalHistory([...newLines, { type: 'output', text: replyText }]);
    setTerminalInput('');
    playSynthSound(900, 'sine', 0.05);
  };

  // Change navbar appearance, scroll progress, and parallax on scroll (Optimized to prevent layout jitter)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // 1. Scrolled navbar style
          const scrollVal = window.scrollY;
          const shouldBeScrolled = scrollVal > 50;
          setScrolled(prev => prev !== shouldBeScrolled ? shouldBeScrolled : prev);

          // 3. Parallax effect on ambient glow spots
          const glow1 = document.querySelector('.glow-spot-1');
          const glow2 = document.querySelector('.glow-spot-2');
          if (glow1) glow1.style.transform = `translate3d(0, ${scrollVal * 0.15}px, 0)`;
          if (glow2) glow2.style.transform = `translate3d(0, -${scrollVal * 0.1}px, 0)`;

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor active section using IntersectionObserver (highly performant, prevents thrashing, optimized for scroll snap)
  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'achievements', 'experience', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-90px 0px -80% 0px', // Match the top boundary of snapping sections (navbar height)
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);



  // Track mouse coordinates for background cursor glow (disabled on touch devices)
  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const updateMousePos = (e) => {
      if (typeof e.clientX === 'number' && typeof e.clientY === 'number') {
        setMousePos({ x: e.clientX, y: e.clientY });
      }
    };
    window.addEventListener('mousemove', updateMousePos);
    return () => window.removeEventListener('mousemove', updateMousePos);
  }, []);



  // Konami Code detector
  useEffect(() => {
    const konamiCode = [
      'arrowup', 'arrowup', 'arrowdown', 'arrowdown',
      'arrowleft', 'arrowright', 'arrowleft', 'arrowright',
      'b', 'a'
    ];
    let inputSequence = [];

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isHackerMode) {
        setIsHackerMode(false);
        playSynthSound(500, 'sine', 0.1);
        return;
      }
      
      inputSequence.push(e.key.toLowerCase());
      inputSequence = inputSequence.slice(-konamiCode.length);

      if (inputSequence.join(',') === konamiCode.join(',')) {
        setIsHackerMode(true);
        inputSequence = [];
        
        // Play hack sound arpeggio
        playSynthSound(500, 'sawtooth', 0.08);
        setTimeout(() => playSynthSound(650, 'sawtooth', 0.08), 80);
        setTimeout(() => playSynthSound(800, 'sawtooth', 0.08), 160);
        setTimeout(() => playSynthSound(1050, 'sawtooth', 0.15), 240);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isHackerMode, isMuted]);

  // Matrix Rain canvas animation
  useEffect(() => {
    if (!isHackerMode) return;
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓ'.split('');
    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize) + 1;
    
    const drops = Array.from({ length: columns }).map(() => Math.floor(Math.random() * -100));
    
    const draw = () => {
      ctx.fillStyle = 'rgba(4, 4, 9, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      let charColor = '#ffffff'; // White Matrix rain
      
      ctx.fillStyle = charColor;
      ctx.font = fontSize + 'px monospace';
      
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        
        if (y > 0) {
          ctx.fillText(text, x, y);
        }
        
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isHackerMode, accentColor]);

  // 3D Scroll Reveal Observer
  useEffect(() => {
    const sections = document.querySelectorAll('section, .marquee-container, .philosophy-section, .github-stats-container');
    
    const observerOptions = {
      root: null,
      threshold: 0.1, // Trigger when 10% of the section is visible
      rootMargin: '0px 0px -60px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
          observer.unobserve(entry.target); // Reveal once, never trigger fade-out or re-animate
        }
      });
    }, observerOptions);
    
    sections.forEach(sec => {
      sec.classList.add('section-reveal-3d');
      observer.observe(sec);
    });
    
    return () => {
      sections.forEach(sec => observer.unobserve(sec));
    };
  }, []);

  // 3D Scroll Parallax effect removed to prevent blurry text and restore flat, clean scrolling as requested

  const handleLangToggle = () => {
    setLang(lang === 'en' ? 'id' : 'en');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    fetch("https://formsubmit.co/ajax/fakhridwptra@gmail.com", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        _subject: "Pesan Portofolio Baru dari " + formData.name
      })
    })
    .then(response => response.json())
    .then(data => {
      setIsSubmitting(false);
      if (data.success === "true" || data.success === true) {
        setFormStatus({
          type: 'success',
          message: t.contact.success
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus({
          type: 'error',
          message: t.contact.error
        });
      }
    })
    .catch(error => {
      setIsSubmitting(false);
      setFormStatus({
        type: 'error',
        message: t.contact.error
      });
    });
  };

  // Skill categorization from Fakhri's CV
  const skillsData = {
    frontend: ['React.js', 'Vue.js', 'Canvas API', 'HTML5', 'CSS3', 'JavaScript', 'Python', 'C'],
    backend: ['Node.js', 'Laravel', 'REST APIs', 'Google Cloud Platform (GCP)', 'Compute Engine'],
    mobile: ['Android (Kotlin)', 'React Native', 'Jetpack Compose', 'CameraX', 'Android Studio'],
    tools: ['Docker Desktop', 'Git', 'GitHub', 'VS Code', 'Figma', 'MySQL', 'Room DB']
  };

  // Custom SVG Icons
  const GlobeIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
  );

  const GithubIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
  );

  const ExternalIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
  );

  const SmartphoneIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
  );

  const CodeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
  );

  const SendIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
  );

  const WhatsappIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
  );

  const MapPinIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
  );

  const MailIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
  );

  const LinkedinIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
  );

  const UserIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
  );

  return (
    <div className={`app-container ${isLoading ? 'intro-loading' : 'intro-complete'} ${isWarping ? 'warp-active' : ''}`} style={themeStyles[accentColor]}>
      <SpaceBackground isWarping={isWarping} />
      <CursorStardust />

      {/* 1. Splash Welcome Screen */}
      {isLoading && (
        <div 
          className={`loading-screen ${isFadingOut ? 'fade-out' : ''}`}
          onClick={handleSkipIntro}
          onTouchStart={handleSkipIntro}
          style={{ cursor: 'pointer' }}
        >
          <div className="splash-container">
            <div className="splash-icons">
              <div className="splash-icon-circle">
                <CodeIcon />
              </div>
              <div className="splash-icon-circle">
                <UserIcon />
              </div>
              <div className="splash-icon-circle">
                <GithubIcon />
              </div>
            </div>
            
            <div className="splash-title-wrapper">
              <h1 className="splash-title-name">FAKHRI DWI PUTRA</h1>
              <div className="splash-subtitle">{scrambledSplashSubtitle}</div>
            </div>
            
            <div className="splash-badge">
              🌐 fakhri.my.id
            </div>
            
            <div className="splash-loader-bar">
              <div className="splash-loader-progress" style={{ width: `${loadingProgress}%` }}></div>
            </div>

            <button 
              className={`splash-skip-btn ${loadingProgress >= 100 ? 'pulse-enter' : ''}`} 
              onClick={(e) => { e.stopPropagation(); handleSkipIntro(); }}
              onMouseEnter={handleHoverSound}
              aria-label="Enter Portfolio"
            >
              {loadingProgress >= 100
                ? (lang === 'en' ? 'CLICK ANYWHERE TO ENTER →' : 'KLIK DI MANA SAJA UNTUK MASUK →')
                : (lang === 'en' ? 'SKIP INTRO →' : 'LEWATI INTRO →')
              }
            </button>
          </div>
        </div>
      )}

      {/* Grid Pattern and Glow Areas */}
      <div className="bg-grid"></div>
      <div className="glow-spot-1"></div>
      <div className="glow-spot-2"></div>
      <div className="glow-spot-3"></div>
      
      {/* Background Cursor Glow */}
      <div 
        className="cursor-glow" 
        style={{ transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)` }}
      ></div>

      {/* Floating Particles */}
      <div className="particle-container">
        {particlesData.map((p, i) => (
          <div 
            key={i} 
            className="particle" 
            style={{ 
              left: p.left, 
              animationDelay: p.animationDelay, 
              animationDuration: p.animationDuration 
            }}
          />
        ))}
      </div>

      {/* --- HEADER / NAVBAR --- */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'menu-open' : ''}`}>
        <nav className="nav-container">
          <a href="#hero" className="nav-logo" id="nav-logo" onClick={(e) => handleNavLinkClick(e, 'hero')}>
            FAKHRI<span className="dot"></span>
          </a>
          <ul className={`nav-menu ${isMobileMenuOpen ? 'show' : ''}`}>
            <li><a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} onMouseEnter={handleHoverSound} onClick={(e) => handleNavLinkClick(e, 'about')}>{t.nav.about}</a></li>
            <li><a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`} onMouseEnter={handleHoverSound} onClick={(e) => handleNavLinkClick(e, 'skills')}>{t.nav.skills}</a></li>
            <li><a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`} onMouseEnter={handleHoverSound} onClick={(e) => handleNavLinkClick(e, 'projects')}>{t.nav.projects}</a></li>
            <li><a href="#achievements" className={`nav-link ${activeSection === 'achievements' ? 'active' : ''}`} onMouseEnter={handleHoverSound} onClick={(e) => handleNavLinkClick(e, 'achievements')}>{t.nav.achievements}</a></li>
            <li><a href="#experience" className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`} onMouseEnter={handleHoverSound} onClick={(e) => handleNavLinkClick(e, 'experience')}>{t.nav.experience}</a></li>
            <li><a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} onMouseEnter={handleHoverSound} onClick={(e) => handleNavLinkClick(e, 'contact')}>{t.nav.contact}</a></li>
          </ul>
          <div className="nav-actions">
            <button className="lang-toggle" onClick={handleLangToggle} onMouseEnter={handleHoverSound} aria-label="Toggle language">
              <GlobeIcon />
              {lang.toUpperCase()}
            </button>
            <button 
              className="audio-toggle" 
              onClick={() => { playSynthSound(800, 'triangle', 0.05); setIsMuted(!isMuted); }} 
              onMouseEnter={handleHoverSound} 
              aria-label="Toggle Sound"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}
            >
              {isMuted ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v6a3 3 0 0 0 3 3h1.586l4.707 4.707A1 1 0 0 0 20 22V4a1 1 0 0 0-1.707-.707L13.586 8H12a3 3 0 0 0-3 3z"></path></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
              )}
            </button>
            <button 
              onClick={() => { handleClickSound(); setShowCvPreview(true); }} 
              className="btn-resume" 
              onMouseEnter={handleHoverSound}
              style={{ background: 'transparent', cursor: 'pointer' }}
            >
              {t.nav.resume}
            </button>
            <button 
              className="mobile-toggle"
              onClick={() => { handleClickSound(); setIsMobileMenuOpen(!isMobileMenuOpen); }}
              aria-label="Toggle menu"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </nav>
      </header>

      <div className="content-wrapper">
        {/* --- HERO SECTION --- */}
        <section className="hero-section" id="hero">
          <div className="hero-grid-layout">
            <div className="hero-text-content">
              <div className="hero-greeting">{t.hero.greeting}</div>
              <h1 className="hero-name">Fakhri Dwi Putra</h1>
              <div className="hero-title-wrapper" style={{ minHeight: '1.7rem' }}>
                <ScramblingTitle titles={[
                  t.hero.title,
                  lang === 'en' ? 'Mobile Engineer' : 'Mobile Engineer',
                  lang === 'en' ? 'Hackathon Winner' : 'Pemenang Hackathon',
                  lang === 'en' ? 'Computer Science Student' : 'Mahasiswa Ilmu Komputer'
                ]} />
              </div>
              <p className="hero-desc">{t.hero.subtitle}</p>
              <div className="hero-ctas">
                <a href="#projects" className="btn-primary" onClick={(e) => handleNavLinkClick(e, 'projects')}>
                  {t.hero.cta_projects}
                  <ExternalIcon />
                </a>
                <a href="#contact" className="btn-secondary" onClick={(e) => handleNavLinkClick(e, 'contact')}>
                  {t.hero.cta_contact}
                </a>
              </div>
            </div>
            <div className="hero-image-container">
              <div className="hero-image-glow-ring"></div>
              <img src={profileImg} alt="Fakhri Dwi Putra" className="hero-profile-image" />
              <div className="hero-3d-orbit" style={{ position: 'absolute', zIndex: 6, bottom: '-15px', right: '-15px' }}>
                <Interactive3DShape type="sphere" size={100} />
              </div>
            </div>
          </div>
          
          {/* Scroll Down Indicator */}
          <a 
            href="#about" 
            className="scroll-indicator" 
            aria-label="Scroll down"
            onMouseEnter={handleHoverSound}
            onClick={(e) => handleNavLinkClick(e, 'about')}
          >
            <span>Scroll</span>
            <div className="mouse-icon">
              <div className="mouse-wheel"></div>
            </div>
          </a>
        </section>

        {/* --- ABOUT SECTION --- */}
        <section className="about-section" id="about">
          <div className="section-title-wrapper">
            <span className="section-tag">/ {t.nav.about}</span>
            <h2 className="section-title">{t.about.title}</h2>
            <p className="section-subtitle">{t.about.subtitle}</p>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            <div className="about-stats">
              <div 
                className="stat-card"
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onMouseEnter={handleHoverSound}
              >
                <div className="card-spotlight"></div>
                <span className="stat-num" style={{ fontSize: '1.8rem', zIndex: 2 }}>📍</span>
                <div className="stat-info" style={{ zIndex: 2 }}>
                  <h4>{t.about.details.experience_label}</h4>
                  <p>{t.about.details.experience_val}</p>
                </div>
              </div>
              <div 
                className="stat-card"
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onMouseEnter={handleHoverSound}
              >
                <div className="card-spotlight"></div>
                <span className="stat-num" style={{ fontSize: '1.8rem', zIndex: 2 }}>🎓</span>
                <div className="stat-info" style={{ zIndex: 2 }}>
                  <h4>{t.about.details.projects_label}</h4>
                  <p>{t.about.details.projects_val}</p>
                </div>
              </div>
              <div 
                className="stat-card"
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onMouseEnter={handleHoverSound}
              >
                <div className="card-spotlight"></div>
                <span className="stat-num" style={{ fontSize: '1.8rem', zIndex: 2 }}>💼</span>
                <div className="stat-info" style={{ zIndex: 2 }}>
                  <h4>{t.about.details.availability_label}</h4>
                  <p>{t.about.details.availability_val}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mini Shell Terminal Emulator */}
          <div className="terminal-box" onMouseEnter={handleHoverSound}>
            <div className="terminal-header">
              <div className="terminal-dots">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
              </div>
              <span className="terminal-title">fakhri@fakhrios:~</span>
              <div style={{ width: '42px' }}></div>
            </div>
            <div className="terminal-body" onClick={() => document.getElementById('terminal-input-id')?.focus()}>
              {terminalHistory.map((item, i) => (
                <div key={i} className="terminal-line">
                  {item.type === 'input' ? (
                    <>
                      <span className="terminal-prompt">fakhrios $ </span>
                      <span>{item.text}</span>
                    </>
                  ) : (
                    <span className="terminal-output">{item.text}</span>
                  )}
                </div>
              ))}
              <form onSubmit={handleTerminalSubmit} className="terminal-input-line">
                <span className="terminal-prompt">fakhrios $ </span>
                <input
                  id="terminal-input-id"
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  className="terminal-input"
                  autoComplete="off"
                />
              </form>
            </div>
          </div>
        </section>

        {/* --- SKILLS SECTION --- */}
        <section className="skills-section" id="skills">
          <div className="section-title-wrapper">
            <span className="section-tag">/ {t.nav.skills}</span>
            <h2 className="section-title">{t.skills.title}</h2>
            <p className="section-subtitle">{t.skills.subtitle}</p>
          </div>
          <div className="skills-grid">
            <div 
              className="skill-category-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onMouseEnter={handleHoverSound}
            >
              <div className="card-spotlight"></div>
              <h3 style={{ zIndex: 2 }}>{t.skills.categories.frontend}</h3>
              <div className="skill-list" style={{ zIndex: 2 }}>
                {skillsData.frontend.map((skill, index) => (
                  <span key={index} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
            <div 
              className="skill-category-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onMouseEnter={handleHoverSound}
            >
              <div className="card-spotlight"></div>
              <h3 style={{ zIndex: 2 }}>{t.skills.categories.backend}</h3>
              <div className="skill-list" style={{ zIndex: 2 }}>
                {skillsData.backend.map((skill, index) => (
                  <span key={index} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
            <div 
              className="skill-category-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onMouseEnter={handleHoverSound}
            >
              <div className="card-spotlight"></div>
              <h3 style={{ zIndex: 2 }}>{t.skills.categories.mobile}</h3>
              <div className="skill-list" style={{ zIndex: 2 }}>
                {skillsData.mobile.map((skill, index) => (
                  <span key={index} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
            <div 
              className="skill-category-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onMouseEnter={handleHoverSound}
            >
              <div className="card-spotlight"></div>
              <h3 style={{ zIndex: 2 }}>{t.skills.categories.tools}</h3>
              <div className="skill-list" style={{ zIndex: 2 }}>
                {skillsData.tools.map((skill, index) => (
                  <span key={index} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Clean Code Snippet Playground */}
          <div className="code-playground" onMouseEnter={handleHoverSound}>
            <div className="code-tabs">
              <button 
                className={`code-tab-btn ${codeTab === 'kotlin' ? 'active' : ''}`}
                onClick={() => { handleClickSound(); setCodeTab('kotlin'); }}
              >
                Kotlin (Android)
              </button>
              <button 
                className={`code-tab-btn ${codeTab === 'react' ? 'active' : ''}`}
                onClick={() => { handleClickSound(); setCodeTab('react'); }}
              >
                React (Web)
              </button>
              <button 
                className={`code-tab-btn ${codeTab === 'laravel' ? 'active' : ''}`}
                onClick={() => { handleClickSound(); setCodeTab('laravel'); }}
              >
                Laravel (PHP)
              </button>
            </div>
            <div className="code-window" key={codeTab}>
              <div className="code-lines-sidebar">
                {Array.from({ length: codeSnippets[codeTab].length }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <div className="code-content-panel">
                {renderHighlightedCode(codeSnippets[codeTab])}
              </div>
            </div>
          </div>
        </section>

        {/* Clean, Subtle Section Divider */}
        <div className="section-divider"></div>


        {/* --- PROJECTS SECTION --- */}
        <section className="projects-section" id="projects">
          <div className="section-title-wrapper">
            <span className="section-tag">/ {t.nav.projects}</span>
            <h2 className="section-title">{t.projects.title}</h2>
            <p className="section-subtitle">{t.projects.subtitle}</p>
          </div>
          {/* Projects Filter Bar */}
          <div className="projects-filter-bar">
            <button 
              className={`filter-btn ${projectFilter === 'all' ? 'active' : ''}`}
              onClick={() => { handleClickSound(); setProjectFilter('all'); }}
              onMouseEnter={handleHoverSound}
            >
              {lang === 'en' ? 'All Projects' : 'Semua Proyek'}
            </button>
            <button 
              className={`filter-btn ${projectFilter === 'mobile' ? 'active' : ''}`}
              onClick={() => { handleClickSound(); setProjectFilter('mobile'); }}
              onMouseEnter={handleHoverSound}
            >
              Mobile Apps
            </button>
            <button 
              className={`filter-btn ${projectFilter === 'web' ? 'active' : ''}`}
              onClick={() => { handleClickSound(); setProjectFilter('web'); }}
              onMouseEnter={handleHoverSound}
            >
              Web Apps
            </button>
            <button 
              className={`filter-btn ${projectFilter === 'ai' ? 'active' : ''}`}
              onClick={() => { handleClickSound(); setProjectFilter('ai'); }}
              onMouseEnter={handleHoverSound}
            >
              AI/ML Solutions
            </button>
          </div>

          {/* Projects 3D Carousel */}
          <div className="projects-carousel-container">
            {/* Carousel Navigation Buttons */}
            <button 
              className="carousel-nav-btn prev" 
              onClick={() => {
                handleClickSound();
                const filtered = t.projects.items.filter(project => {
                  if (projectFilter === 'all') return true;
                  if (projectFilter === 'mobile') return project.title === 'CornAI' || project.title === 'Tabayun';
                  if (projectFilter === 'web') return project.title === 'Hoax Detection - Web App';
                  if (projectFilter === 'ai') return project.title === 'CornAI' || project.title === 'Tabayun' || project.title === 'Hoax Detection - Web App';
                  return true;
                });
                setActiveProjectIndex(prev => (prev - 1 + filtered.length) % filtered.length);
              }}
              aria-label="Previous Project"
            >
              &lsaquo;
            </button>

            <div className="projects-carousel-track">
              {(() => {
                const filtered = t.projects.items.filter(project => {
                  if (projectFilter === 'all') return true;
                  if (projectFilter === 'mobile') return project.title === 'CornAI' || project.title === 'Tabayun';
                  if (projectFilter === 'web') return project.title === 'Hoax Detection - Web App';
                  if (projectFilter === 'ai') return project.title === 'CornAI' || project.title === 'Tabayun' || project.title === 'Hoax Detection - Web App';
                  return true;
                });
                const n = filtered.length;

                return filtered.map((project, idx) => {
                  const isCornAI = project.title === 'CornAI';
                  const isTabayun = project.title === 'Tabayun';
                  const githubUrl = project.github || "https://github.com/fakhridwptra";
                  
                  let cardAccentClass = '';
                  let scannerOverlay = null;
                  let visualColor = 'var(--accent-primary)';
                  
                  if (isCornAI) {
                    cardAccentClass = 'cornai-card';
                    scannerOverlay = <div className="project-scanner-overlay"></div>;
                    visualColor = 'var(--accent-emerald)';
                  } else if (isTabayun) {
                    cardAccentClass = 'cornai-card';
                    visualColor = 'var(--accent-secondary)';
                  }

                  // 3D Carousel Positioning calculations
                  let offset = idx - activeProjectIndex;
                  // Handle circular array indexing wraps
                  if (offset < -n / 2) offset += n;
                  if (offset > n / 2) offset -= n;

                  const isActive = offset === 0;
                  const isMobile = window.innerWidth <= 768;
                  
                  // Compute perspective transforms based on offset and viewport size
                  const rotY = offset * -35; 
                  const transX = isMobile ? offset * 70 : offset * 280;
                  const transZ = isMobile ? Math.abs(offset) * -110 : Math.abs(offset) * -190;
                  const scale = isMobile ? (isActive ? 1.0 : 0.82) : (isActive ? 1.0 : 0.88);

                  const cardStyle = isMobile ? {
                    // On mobile: show only active card, hide others completely to prevent lag
                    display: isActive ? 'flex' : 'none',
                    zIndex: isActive ? 10 : 0,
                    opacity: 1,
                    filter: 'none',
                    pointerEvents: 'auto',
                    position: 'relative',
                    transform: 'none',
                  } : {
                    // On desktop: full 3D carousel effect
                    transform: isActive ? 'none' : `translateX(${transX}px) translateZ(${transZ}px) rotateY(${rotY}deg) scale(${scale})`,
                    zIndex: 10 - Math.abs(offset),
                    opacity: isActive ? 1.0 : 0.45,
                    filter: isActive ? 'none' : 'blur(2px)',
                    pointerEvents: isActive ? 'auto' : 'none',
                    cursor: isActive ? 'default' : 'pointer'
                  };

                  return (
                    <div 
                      key={idx} 
                      className={`project-card ${cardAccentClass} ${isActive ? 'active' : 'inactive'}`}
                      style={cardStyle}
                      onMouseMove={isActive ? handleCardMouseMove : undefined}
                      onMouseLeave={isActive ? handleCardMouseLeave : undefined}
                      onMouseEnter={isActive ? handleHoverSound : undefined}
                      onClick={() => {
                        if (!isActive) {
                          handleClickSound();
                          setActiveProjectIndex(idx);
                        }
                      }}
                    >
                      <div className="card-spotlight"></div>
                      {scannerOverlay}
                      
                      {/* Decorative Project Art */}
                      <div className="project-visual" style={{ zIndex: 2 }}>
                        <div className="project-placeholder-art">
                          {isCornAI ? (
                            <Interactive3DShape type="octahedron" size={120} />
                          ) : isTabayun ? (
                            <Interactive3DShape type="cube" size={120} />
                          ) : (
                            <Interactive3DShape type="torus" size={120} />
                          )}
                          <span style={{ fontSize: '0.8rem', color: visualColor, marginTop: '8px', letterSpacing: '2px' }}>
                            {isCornAI ? "AI SCANNER" : isTabayun ? "AI MOBILE APP" : "WEB APP"}
                          </span>
                        </div>
                      </div>

                      <div className="project-content" style={{ zIndex: 2 }}>
                        <span className="project-category" style={{ color: visualColor }}>{project.category}</span>
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-desc">{project.desc}</p>
                        
                        <div className="project-tech">
                          {project.tech.map((t, i) => (
                            <span key={i}>{t}</span>
                          ))}
                        </div>

                        <div className="project-highlights" style={{ marginBottom: '16px' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-main)', display: 'block', marginBottom: '8px' }}>Key Highlights:</span>
                          <ul style={{ listStyleType: 'none', paddingLeft: '0', margin: '0' }}>
                            {project.achievements.map((ach, index) => (
                              <li key={index} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', gap: '8px' }}>
                                <span style={{ color: visualColor }}>✓</span>
                                <span>{ach}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="project-links">
                          <a href={githubUrl} target="_blank" rel="noreferrer" className="project-link" onMouseEnter={handleHoverSound}>
                            <GithubIcon />
                            {t.projects.github_link}
                          </a>
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleClickSound(); setActiveProject(project); }} 
                            className="project-link"
                            onMouseEnter={handleHoverSound}
                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}
                          >
                            <ExternalIcon />
                            {t.projects.view_project}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>

            <button 
              className="carousel-nav-btn next" 
              onClick={() => {
                handleClickSound();
                const filtered = t.projects.items.filter(project => {
                  if (projectFilter === 'all') return true;
                  if (projectFilter === 'mobile') return project.title === 'CornAI' || project.title === 'Tabayun';
                  if (projectFilter === 'web') return project.title === 'Hoax Detection - Web App';
                  if (projectFilter === 'ai') return project.title === 'CornAI' || project.title === 'Tabayun' || project.title === 'Hoax Detection - Web App';
                  return true;
                });
                setActiveProjectIndex(prev => (prev + 1) % filtered.length);
              }}
              aria-label="Next Project"
            >
              &rsaquo;
            </button>
          </div>

          {/* GitHub Stats Card */}
          <div className="github-stats-container">
            <div 
              className="github-stats-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onMouseEnter={handleHoverSound}
            >
              <div className="card-spotlight"></div>
              <div className="github-header" style={{ zIndex: 2 }}>
                <div className="github-user">
                  <div className="github-user-icon">
                    <GithubIcon />
                  </div>
                  <div className="github-title-wrap">
                    <h4>fakhridwptra</h4>
                    <p>GitHub Developer Stats</p>
                  </div>
                </div>
                <a href="https://github.com/fakhridwptra" target="_blank" rel="noreferrer" className="project-link" onMouseEnter={handleHoverSound} style={{ border: 'none', padding: 0 }}>
                  <ExternalIcon />
                  {lang === 'en' ? 'Visit GitHub' : 'Kunjungi GitHub'}
                </a>
              </div>
              <div className="github-stats-grid" style={{ zIndex: 2 }}>
                <div className="github-stat-item">
                  <span className="github-stat-label">{lang === 'en' ? 'Total Commits' : 'Total Komit'}</span>
                  <span className="github-stat-val">340+</span>
                </div>
                <div className="github-stat-item">
                  <span className="github-stat-label">Stars</span>
                  <span className="github-stat-val">12</span>
                </div>
                <div className="github-stat-item">
                  <span className="github-stat-label">{lang === 'en' ? 'Repositories' : 'Repositori'}</span>
                  <span className="github-stat-val">15</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- ACHIEVEMENTS SECTION --- */}
        <section className="about-section" id="achievements" style={{ padding: '80px 0' }}>
          <div className="section-title-wrapper">
            <span className="section-tag">/ {t.nav.achievements}</span>
            <h2 className="section-title">{t.achievements.title}</h2>
            <p className="section-subtitle">{t.achievements.subtitle}</p>
          </div>
          <div className="skills-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {t.achievements.items.map((item, idx) => (
              <div 
                key={idx} 
                className="skill-category-card" 
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onMouseEnter={handleHoverSound}
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid rgba(0, 242, 254, 0.1)' }}
              >
                <div className="card-spotlight"></div>
                <div style={{ zIndex: 2 }}>
                  <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>🏆 {item.title}</span>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '8px', borderBottom: 'none', paddingBottom: '0' }}>{item.organization}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- PHILOSOPHY SECTION --- */}
        <section className="philosophy-section">
          <div 
            className="philosophy-card"
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            onMouseEnter={handleHoverSound}
          >
            <div className="card-spotlight"></div>
            <p className="philosophy-quote">"{t.philosophy.quote}"</p>
            <div className="philosophy-author">
              {t.philosophy.author}
            </div>
          </div>
        </section>

        {/* --- EXPERIENCE SECTION --- */}
        <section className="experience-section" id="experience">
          <div className="section-title-wrapper">
            <span className="section-tag">/ {t.nav.experience}</span>
            <h2 className="section-title">{t.experience.title}</h2>
            <p className="section-subtitle">{t.experience.subtitle}</p>
          </div>
          <div className="timeline">
            {t.experience.items.map((item, idx) => {
              const isBinus = item.company.includes("Binus") || item.company.includes("Bina Nusantara");
              return (
                <div key={idx} className="timeline-item">
                  <div className="timeline-dot icon-dot">
                    {isBinus ? "🎓" : "⚙️"}
                  </div>
                  <div 
                    className="timeline-content"
                    onMouseMove={handleCardMouseMove}
                    onMouseLeave={handleCardMouseLeave}
                    onMouseEnter={handleHoverSound}
                  >
                    <div className="card-spotlight"></div>
                    <span className="timeline-period" style={{ zIndex: 2 }}>{item.period}</span>
                    <h3 className="timeline-role" style={{ zIndex: 2 }}>{item.role}</h3>
                    <h4 className="timeline-company" style={{ zIndex: 2 }}>{item.company}</h4>
                    <p className="timeline-desc" style={{ zIndex: 2 }}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* --- CONTACT SECTION --- */}
        <section className="contact-section" id="contact">
          <div className="section-title-wrapper" style={{ textAlign: 'center' }}>
            <span className="section-tag">/ {t.nav.contact}</span>
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="section-subtitle">{t.contact.subtitle}</p>
          </div>
          <div className="contact-container">
            <div className="contact-grid">
              
              {/* Contact Info Cards (Left) */}
              <div className="contact-info-list">
                <a href={lang === 'en' ? "https://api.whatsapp.com/send?phone=6289828882600&text=Hello%20Fakhri%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%21" : "https://api.whatsapp.com/send?phone=6289828882600&text=Halo%20Fakhri%2C%20saya%20tertarik%20untuk%20terhubung%20setelah%20melihat%20website%20portofolio%20Anda%21"} target="_blank" rel="noreferrer" className="contact-info-card">
                  <div className="contact-info-icon">
                    <WhatsappIcon />
                  </div>
                  <div className="contact-info-content">
                    <h4>{t.contact.whatsapp_title}</h4>
                    <p>+62 898 2888 2600</p>
                  </div>
                </a>
                
                <a href="mailto:fakhridwptra@gmail.com" className="contact-info-card">
                  <div className="contact-info-icon">
                    <MailIcon />
                  </div>
                  <div className="contact-info-content">
                    <h4>{t.contact.email_title}</h4>
                    <p>fakhridwptra@gmail.com</p>
                  </div>
                </a>
                
                <a href="https://www.linkedin.com/in/fakhri-dwi-putra" target="_blank" rel="noreferrer" className="contact-info-card">
                  <div className="contact-info-icon">
                    <LinkedinIcon />
                  </div>
                  <div className="contact-info-content">
                    <h4>{t.contact.linkedin_title}</h4>
                    <p>fakhri-dwi-putra</p>
                  </div>
                </a>
                
                <div className="contact-info-card" style={{ cursor: 'default' }}>
                  <div className="contact-info-icon">
                    <MapPinIcon />
                  </div>
                  <div className="contact-info-content">
                    <h4>{t.contact.location_title}</h4>
                    <p>Bandung, Indonesia</p>
                  </div>
                </div>
              </div>
              
              {/* Contact Form (Right) */}
              <div className="contact-card">
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={t.contact.name_placeholder}
                      className="form-input"
                      required
                      id="contact-name"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder={t.contact.email_placeholder}
                      className="form-input"
                      required
                      id="contact-email"
                    />
                  </div>
                  <div className="form-group">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={t.contact.msg_placeholder}
                      className="form-textarea"
                      required
                      id="contact-message"
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-submit" disabled={isSubmitting} id="contact-submit">
                    {isSubmitting ? (
                      <span>{t.contact.sending}</span>
                    ) : (
                      <>
                        <span>{t.contact.submit}</span>
                        <SendIcon />
                      </>
                    )}
                  </button>
                  {formStatus.message && (
                    <div className={`form-status ${formStatus.type}`}>
                      {formStatus.message}
                    </div>
                  )}
                </form>
              </div>
              
            </div>
          </div>
          
          {/* --- FOOTER (inside contact section for clean scroll snapping) --- */}
          <footer className="footer" style={{ borderTop: '1px solid var(--border-normal)', marginTop: '40px', padding: '24px 0 0', width: '100%' }}>
            <div className="footer-container">
              <div className="footer-socials">
                <a href="https://github.com/fakhridwptra" className="social-icon" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GithubIcon />
                </a>
                <a href="https://www.linkedin.com/in/fakhri-dwi-putra" className="social-icon" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="mailto:fakhridwptra@gmail.com" className="social-icon" aria-label="Email">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </a>
              </div>
              <p className="footer-copy" style={{ marginTop: '12px', margin: 0 }}>
                {t.footer.copyright.replace('{year}', new Date().getFullYear())}
              </p>
            </div>
          </footer>
        </section>
      </div>

      {/* --- CASE STUDY MODAL --- */}
      {activeProject && (
        <div className="modal-overlay" onClick={() => setActiveProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-wrapper">
                <span className="modal-category">{activeProject.category}</span>
                <h3 className="modal-title">{activeProject.title}</h3>
              </div>
              <button className="modal-close-btn" onClick={() => setActiveProject(null)} aria-label="Close modal">
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-section">
                <h4 className="modal-section-title">{lang === 'en' ? "The Challenge" : "Tantangan Proyek"}</h4>
                <p className="modal-text">{activeProject.caseStudy.challenge}</p>
              </div>
              
              <div className="modal-section">
                <h4 className="modal-section-title">{lang === 'en' ? "Our Solution" : "Solusi Kami"}</h4>
                <p className="modal-text">{activeProject.caseStudy.solution}</p>
              </div>
              
              <div className="modal-section">
                <h4 className="modal-section-title">{lang === 'en' ? "Key Technical Features" : "Fitur Teknis Utama"}</h4>
                <ul className="modal-bullet-list">
                  {activeProject.caseStudy.keyFeatures.map((feat, i) => (
                    <li key={i}>
                      <span className="bullet">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="modal-section">
                <h4 className="modal-section-title">Tech Stack</h4>
                <div className="modal-tech-tags">
                  {activeProject.tech.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}



      {/* 10. PDF Resume Previewer Lightbox */}
      {showCvPreview && (
        <div className="preview-modal-overlay" onClick={() => setShowCvPreview(false)}>
          <div className="preview-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-wrapper">
                <span className="modal-category">PDF Resume Viewer</span>
                <h3 className="modal-title">{lang === 'en' ? "Curriculum Vitae" : "Riwayat Hidup"}</h3>
              </div>
              <button 
                className="modal-close-btn" 
                onClick={() => { handleClickSound(); setShowCvPreview(false); }} 
                aria-label="Close CV preview"
              >
                ✕
              </button>
            </div>
            <iframe 
              src="/cv.pdf" 
              title="Fakhri Dwi Putra CV" 
              className="preview-iframe"
            ></iframe>
          </div>
        </div>
      )}

      {/* 11. Hacker Mode Override (Konami Code Matrix Rain) */}
      {isHackerMode && (
        <div className="hacker-overlay">
          <canvas id="matrix-canvas" className="matrix-canvas"></canvas>
          <div className="hacker-content">
            <h2 className="hacker-title">FAKHRIOS OVERRIDE ACTIVE</h2>
            <p className="hacker-subtitle">
              {lang === 'en' 
                ? 'Hacker Mode unlocked via Konami Code. Access granted. Press ESC to return.'
                : 'Mode Hacker terbuka via Kode Konami. Akses diterima. Tekan ESC untuk kembali.'}
            </p>
            <button 
              onClick={() => { handleClickSound(); setIsHackerMode(false); }} 
              className="btn-exit-hacker"
            >
              {lang === 'en' ? 'Exit Hacker Mode' : 'Keluar Mode Hacker'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
