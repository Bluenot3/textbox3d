import React, { useEffect, useRef, useState } from "react";

/**
 * TextCube — a 3D rotating cube that "streams" code onto all six faces.
 * - Fully self-contained (inline styles; no external CSS needed)
 * - Streams three example files (index.html, styles.css, main.js) twice across 6 faces
 * - Hover to pause rotation; click Generate to restart the stream
 */
export default function TextCube() {
  const [faceTexts, setFaceTexts] = useState(["", "", "", "", "", ""]);
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const streamingIntervals = useRef(Array(6).fill(null));

  // Maximum characters to display per face
  const maxChars = 200;

  // Demo website project files (cleaned quotes and CSS custom props)
  const generateCodeFiles = () => {
    const htmlFile = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Interactive Portfolio</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <nav class="navbar">
    <div class="logo">
      <span>&lt;dev/&gt;</span>
    </div>
    <ul class="nav-menu">
      <li><a href="#home">Home</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
  <section class="hero">
    <canvas id="particles"></canvas>
    <div class="hero-content">
      <h1 class="glitch" data-text="Hello World">Hello World</h1>
      <p class="typing">I'm a <span id="role"></span></p>
      <button class="cta">View My Work</button>
    </div>
  </section>
  <section id="projects" class="projects">
    <h2>Featured Projects</h2>
    <div class="project-grid">
      <div class="project-card">
        <img src="project1.jpg" alt="Project" />
        <h3>E-commerce Platform</h3>
        <p>Full-stack React application</p>
      </div>
    </div>
  </section>
  <script src="main.js"></script>
</body>
</html>`;

    const cssFile = `*{margin:0;padding:0;box-sizing:border-box}
:root{--primary:#00ffff;--secondary:#ff00ff;--dark:#0a0a0a;--text:#ffffff}
body{font-family:"Courier New",monospace;background:var(--dark);color:var(--text);overflow-x:hidden}
.navbar{position:fixed;width:100%;padding:1rem 2rem;background:rgba(10,10,10,.9);backdrop-filter:blur(10px);z-index:1000}
.logo{font-size:1.5rem;color:var(--primary);font-weight:700}
.nav-menu{display:flex;list-style:none;gap:2rem;float:right}
.nav-menu a{color:var(--text);text-decoration:none;transition:color .3s}
.nav-menu a:hover{color:var(--primary)}
.hero{height:100vh;display:flex;align-items:center;justify-content:center;position:relative}
#particles{position:absolute;width:100%;height:100%;top:0;left:0}
.hero-content{text-align:center;z-index:10}
.glitch{font-size:4rem;font-weight:700;text-transform:uppercase;position:relative;color:var(--text);letter-spacing:5px;animation:glitch 2s infinite}
.glitch::before,.glitch::after{content:attr(data-text);position:absolute;top:0;left:0}
.glitch::before{animation:glitch-1 .5s infinite;color:var(--primary);z-index:-1}
.glitch::after{animation:glitch-2 .5s infinite;color:var(--secondary);z-index:-2}
@keyframes glitch{0%,100%{transform:translate(0)}20%{transform:translate(-2px,2px)}40%{transform:translate(-2px,-2px)}60%{transform:translate(2px,2px)}80%{transform:translate(2px,-2px)}}
@keyframes glitch-1{0%,100%{clip:rect(0,900px,0,0)}25%{clip:rect(0,900px,20px,0)}50%{clip:rect(40px,900px,60px,0)}75%{clip:rect(80px,900px,100px,0)}}
.cta{margin-top:2rem;padding:1rem 2rem;background:linear-gradient(45deg,var(--primary),var(--secondary));border:none;color:var(--dark);font-weight:700;cursor:pointer;transition:transform .3s}
.cta:hover{transform:scale(1.05)}`;

    const jsFile = `// Particle System\nclass ParticleSystem{\n  constructor(canvas){\n    this.canvas=canvas;\n    this.ctx=canvas.getContext('2d');\n    this.particles=[];\n    this.init();\n  }\n  init(){\n    this.canvas.width=window.innerWidth;\n    this.canvas.height=window.innerHeight;\n    for(let i=0;i<100;i++){\n      this.particles.push({x:Math.random()*this.canvas.width,y:Math.random()*this.canvas.height,vx:Math.random()*2-1,vy:Math.random()*2-1,size:Math.random()*2+1});\n    }\n    this.animate();\n  }\n  animate(){\n    this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);\n    this.ctx.fillStyle='rgba(0,255,255,0.5)';\n    this.particles.forEach(p=>{\n      p.x+=p.vx; p.y+=p.vy;\n      if(p.x<0||p.x>this.canvas.width) p.vx*=-1;\n      if(p.y<0||p.y>this.canvas.height) p.vy*=-1;\n      this.ctx.beginPath();\n      this.ctx.arc(p.x,p.y,p.size,0,Math.PI*2);\n      this.ctx.fill();\n    });\n    this.particles.forEach((p1,i)=>{\n      this.particles.slice(i+1).forEach(p2=>{\n        const dist=Math.hypot(p1.x-p2.x,p1.y-p2.y);\n        if(dist<100){\n          this.ctx.strokeStyle=\`rgba(0,255,255,\${0.2*(1-dist/100)})\`;\n          this.ctx.beginPath();\n          this.ctx.moveTo(p1.x,p1.y);\n          this.ctx.lineTo(p2.x,p2.y);\n          this.ctx.stroke();\n        }\n      })\n    });\n    requestAnimationFrame(()=>this.animate());\n  }\n}\n\n// Typing Effect\nclass TypeWriter{\n  constructor(element,words){\n    this.element=element; this.words=words; this.wordIndex=0; this.charIndex=0; this.isDeleting=false; this.type();\n  }\n  type(){\n    const current=this.words[this.wordIndex%this.words.length];\n    if(this.isDeleting){\n      this.element.textContent=current.substring(0,this.charIndex--);\n    }else{\n      this.element.textContent=current.substring(0,this.charIndex++);\n    }\n    let speed=this.isDeleting?50:100;\n    if(!this.isDeleting && this.charIndex===current.length){\n      speed=2000; this.isDeleting=true;\n    }else if(this.isDeleting && this.charIndex===0){\n      this.isDeleting=false; this.wordIndex++;\n    }\n    setTimeout(()=>this.type(),speed);\n  }\n}\n\n// Initialize when DOM loads\ndocument.addEventListener('DOMContentLoaded',()=>{\n  const canvas=document.getElementById('particles');\n  if(canvas) new ParticleSystem(canvas);\n  const role=document.getElementById('role');\n  if(role) new TypeWriter(role,['Developer','Designer','Creator']);\n  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{\n    anchor.addEventListener('click',e=>{\n      e.preventDefault();\n      const target=document.querySelector(anchor.getAttribute('href'));\n      if(target) target.scrollIntoView({behavior:'smooth'});\n    });\n  });\n});`;

    // Six faces: HTML, CSS, JS, then repeat for the opposite faces
    return [htmlFile, cssFile, jsFile, htmlFile, cssFile, jsFile];
  };

  const handleGenerate = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setFaceTexts(["", "", "", "", "", ""]);

    // Clear any existing intervals
    streamingIntervals.current.forEach((intId) => intId && clearInterval(intId));
    streamingIntervals.current = Array(6).fill(null);

    const codeFiles = generateCodeFiles();

    // Stream each file character by character
    codeFiles.forEach((file, faceIndex) => {
      let charIndex = 0;
      const interval = setInterval(() => {
        if (charIndex < file.length) {
          setFaceTexts((prev) => {
            const next = [...prev];
            next[faceIndex] = (next[faceIndex] + file[charIndex]).slice(-maxChars);
            return next;
          });
          charIndex++;
        } else {
          clearInterval(interval);
          streamingIntervals.current[faceIndex] = null;
          // If all faces done, end generating state
          if (streamingIntervals.current.every((intId) => intId === null)) {
            setIsGenerating(false);
          }
        }
      }, 16); // ~60 FPS feel

      streamingIntervals.current[faceIndex] = interval;
    });
  };

  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      streamingIntervals.current.forEach((intId) => intId && clearInterval(intId));
    };
  }, []);

  const faceStyles = {
    front: {
      transform: "translateZ(110px)",
      color: "#0ff",
      background: "rgba(0,255,255,0.05)",
      borderColor: "rgba(0,255,255,0.3)",
    },
    right: {
      transform: "rotateY(90deg) translateZ(110px)",
      color: "#f0f",
      background: "rgba(255,0,255,0.05)",
      borderColor: "rgba(255,0,255,0.3)",
    },
    back: {
      transform: "rotateY(180deg) translateZ(110px)",
      color: "#0f0",
      background: "rgba(0,255,0,0.05)",
      borderColor: "rgba(0,255,0,0.3)",
    },
    left: {
      transform: "rotateY(-90deg) translateZ(110px)",
      color: "#f80",
      background: "rgba(255,136,0,0.05)",
      borderColor: "rgba(255,136,0,0.3)",
    },
    top: {
      transform: "rotateX(90deg) translateZ(110px)",
      color: "#ff0",
      background: "rgba(255,255,0,0.05)",
      borderColor: "rgba(255,255,0,0.3)",
    },
    bottom: {
      transform: "rotateX(-90deg) translateZ(110px)",
      color: "#88f",
      background: "rgba(136,136,255,0.05)",
      borderColor: "rgba(136,136,255,0.3)",
    },
  };

  const faceLabels = [
    "index.html",
    "styles.css",
    "main.js",
    "index.html",
    "styles.css",
    "main.js",
  ];

  const containerStyle = {
    width: "100vw",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f0f10",
    perspective: "1100px",
    margin: 0,
    padding: 0,
    gap: "32px",
  } as const;

  const cubeWrapperStyle = {
    width: 260,
    height: 260,
    display: "grid",
    placeItems: "center",
  } as const;

  const cubeStyle = {
    width: 220,
    height: 220,
    position: "relative" as const,
    transformStyle: "preserve-3d" as const,
    animation: "tc-rotate 10s linear infinite",
    willChange: "transform",
  };

  const faceBaseStyle = {
    position: "absolute" as const,
    width: 220,
    height: 220,
    display: "flex",
    flexDirection: "column" as const,
    fontSize: 11,
    lineHeight: 1.25,
    overflow: "hidden" as const,
    wordBreak: "break-all" as const,
    padding: 10,
    boxSizing: "border-box" as const,
    border: "1px solid",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    backgroundClip: "padding-box",
    backfaceVisibility: "hidden" as const,
  };

  const labelStyle = {
    fontSize: 10,
    fontWeight: 700,
    marginBottom: 6,
    opacity: 0.85,
    borderBottom: "1px solid rgba(255,255,255,0.12)",
    paddingBottom: 4,
    letterSpacing: 0.3,
  } as const;

  const codeStyle = {
    flex: 1,
    overflow: "hidden" as const,
    whiteSpace: "pre-wrap" as const,
    wordWrap: "break-word" as const,
    margin: 0,
  } as const;

  const inputContainerStyle = {
    display: "flex",
    gap: 12,
    padding: 16,
    background: "rgba(255,255,255,0.05)",
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.1)",
    alignItems: "center",
  } as const;

  const inputStyle = {
    padding: "10px 14px",
    fontSize: 16,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: 8,
    color: "#fff",
    width: 320,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    outline: "none",
  } as const;

  const buttonStyle = {
    padding: "10px 16px",
    fontSize: 16,
    background: isGenerating
      ? "rgba(100,100,100,0.25)"
      : "rgba(0,255,255,0.22)",
    border: "1px solid rgba(0,255,255,0.5)",
    borderRadius: 8,
    color: isGenerating ? "#7d7d7d" : "#0ff",
    cursor: isGenerating ? "not-allowed" : "pointer",
    fontFamily:
      "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    transition: "all .25s",
  } as const;

  return (
    <div style={containerStyle}>
      <style>{`
        @keyframes tc-rotate {
          from { transform: rotateX(-18deg) rotateY(28deg); }
          to   { transform: rotateX(-18deg) rotateY(388deg); }
        }
        .tc-btn:hover:not(:disabled){
          background: rgba(0,255,255,0.3) !important;
          box-shadow: 0 0 24px rgba(0,255,255,0.5);
        }
        .tc-cube:hover{ animation-play-state: paused; }
        ::placeholder{ color: rgba(255,255,255,0.45); }
      `}</style>

      <div style={inputContainerStyle}>
        <input
          type="text"
          placeholder="e.g. Build me a portfolio website"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleGenerate();
          }}
          style={inputStyle}
          disabled={isGenerating}
        />
        <button
          onClick={handleGenerate}
          style={buttonStyle}
          className="tc-btn"
          disabled={isGenerating}
        >
          {isGenerating ? "Generating…" : "Generate Code"}
        </button>
      </div>

      <div style={cubeWrapperStyle}>
        <div style={cubeStyle} className="tc-cube">
          {Object.entries(faceStyles).map(([face, style], index) => (
            <div
              key={face}
              style={{
                ...faceBaseStyle,
                ...style,
                borderColor: (style as any).borderColor,
              }}
              aria-label={`${faceLabels[index]} face`}
            >
              <div style={{ ...labelStyle, color: (style as any).color }}>
                {faceLabels[index]}
              </div>
              <pre style={{ ...codeStyle, color: (style as any).color }}>
                {faceTexts[index]}
              </pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
