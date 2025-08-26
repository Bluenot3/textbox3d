'use client';

import React, { useState, useEffect, useRef } from 'react';

interface Settings {
  animationSpeed: number;
  rotationX: number;
  rotationY: number;
  autoRotate: boolean;
  fontSize: number;
  streamingSpeed: number;
  theme: 'cyberpunk' | 'minimal' | 'neon' | 'matrix';
  showLabels: boolean;
  glowEffect: boolean;
  codeType: 'web' | 'python' | 'javascript' | 'typescript';
}

interface FaceConfig {
  id: string;
  label: string;
  transform: string;
  color: string;
  bgColor: string;
  borderColor: string;
  clipPath?: string;
}

const TextZ = () => {
  const [faceTexts, setFaceTexts] = useState<string[]>(['', '', '', '', '', '', '', '']);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  const streamingIntervals = useRef<NodeJS.Timeout[]>([]);
  
  const [settings, setSettings] = useState<Settings>({
    animationSpeed: 20,
    rotationX: -15,
    rotationY: 30,
    autoRotate: true,
    fontSize: 8,
    streamingSpeed: 15,
    theme: 'cyberpunk',
    showLabels: true,
    glowEffect: true,
    codeType: 'web',
  });

  const maxChars = 120;

  // Generate different types of code based on selection
  const generateCodeFiles = (): string[] => {
    if (settings.codeType === 'web') {
      return generateWebCode();
    } else if (settings.codeType === 'python') {
      return generatePythonCode();
    } else if (settings.codeType === 'javascript') {
      return generateJavaScriptCode();
    } else {
      return generateTypeScriptCode();
    }
  };

  const generateWebCode = (): string[] => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Z-Portfolio</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1 class="z-logo">Z</h1>
        <nav class="nav-menu">
            <a href="#home">Home</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
        </nav>
    </div>
    <script src="app.js"></script>
</body>
</html>`;

    const css = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Courier New', monospace;
  background: #0a0a0a;
  color: #fff;
  overflow: hidden;
}

.container {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.z-logo {
  font-size: 8rem;
  font-weight: bold;
  color: #00ffff;
  text-shadow: 0 0 20px #00ffff;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.nav-menu {
  position: absolute;
  bottom: 50px;
  display: flex;
  gap: 30px;
}

.nav-menu a {
  color: #fff;
  text-decoration: none;
  transition: all 0.3s;
}

.nav-menu a:hover {
  color: #00ffff;
  transform: translateY(-2px);
}`;

    const js = `class ZAnimation {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.init();
  }

  init() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    document.body.appendChild(this.canvas);
    
    for (let i = 0; i < 50; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1
      });
    }
    
    this.animate();
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      
      if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;
      
      this.ctx.fillStyle = '#00ffff';
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

new ZAnimation();`;

    const config = `{
  "name": "Z-Portfolio",
  "version": "1.0.0",
  "description": "Interactive 3D portfolio",
  "main": "app.js",
  "scripts": {
    "start": "python -m http.server",
    "dev": "live-server --port=3000"
  },
  "keywords": ["3d", "portfolio", "interactive"],
  "author": "Z Developer",
  "license": "MIT"
}`;

    const readme = `# Z-Portfolio

A cutting-edge 3D interactive portfolio experience.

## Features
- 3D letter Z visualization
- Particle animation system
- Responsive design
- Modern CSS animations

## Installation
\`\`\`bash
# Clone the repository
git clone https://github.com/username/z-portfolio.git

# Navigate to project
cd z-portfolio

# Start development server
npm run dev
\`\`\`

## Usage
Open index.html in your browser to experience the 3D Z portfolio.

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript
- Canvas API`;

    const packageJson = `{
  "name": "@z/3d-portfolio",
  "version": "2.0.0",
  "description": "Advanced 3D portfolio with Z letter design",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "three": "^0.155.0",
    "gsap": "^3.12.2"
  },
  "devDependencies": {
    "vite": "^4.4.9"
  }
}`;

    const dockerfile = `FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]`;

    const gitignore = `node_modules/
dist/
build/
*.log
.DS_Store
.vscode/
.idea/
*.swp
*.swo
*~`;

    return [html, css, js, config, readme, packageJson, dockerfile, gitignore];
  };

  const generatePythonCode = (): string[] => {
    return [
      `import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

class ZLetter3D:
    def __init__(self):
        self.fig = plt.figure(figsize=(10, 8))
        self.ax = self.fig.add_subplot(111, projection='3d')
        self.setup_z_letter()
    
    def setup_z_letter(self):
        # Define Z letter coordinates
        x = np.array([0, 1, 1, 0, 0, 1, 1, 0])
        y = np.array([0, 0, 1, 1, 0, 0, 1, 1])
        z = np.array([0, 0, 0, 0, 1, 1, 1, 1])
        
        self.ax.scatter(x, y, z, c='cyan', s=100)
        self.ax.plot([0, 1], [0, 0], [0, 0], 'c-', linewidth=3)
        self.ax.plot([1, 0], [0, 1], [0, 0], 'c-', linewidth=3)
        self.ax.plot([0, 1], [1, 1], [1, 1], 'c-', linewidth=3)
        
    def show(self):
        self.ax.set_xlabel('X')
        self.ax.set_ylabel('Y')
        self.ax.set_zlabel('Z')
        plt.title('3D Letter Z')
        plt.show()

if __name__ == "__main__":
    z_letter = ZLetter3D()
    z_letter.show()`,
      
      `import pygame
import sys
import math

class ZAnimation:
    def __init__(self):
        pygame.init()
        self.width, self.height = 800, 600
        self.screen = pygame.display.set_mode((self.width, self.height))
        pygame.display.set_caption("Z Letter Animation")
        self.clock = pygame.time.Clock()
        self.angle = 0
        
    def draw_z(self, x, y, size, angle):
        # Calculate Z letter points with rotation
        points = []
        z_points = [
            (0, 0), (1, 0), (1, 1), (0, 1),
            (0, 0), (1, 1), (0, 1), (1, 0)
        ]
        
        for px, py in z_points:
            # Rotate points
            rx = px * math.cos(angle) - py * math.sin(angle)
            ry = px * math.sin(angle) + py * math.cos(angle)
            points.append((x + rx * size, y + ry * size))
        
        # Draw Z letter
        pygame.draw.lines(self.screen, (0, 255, 255), False, points[:4], 3)
        pygame.draw.line(self.screen, (0, 255, 255), points[1], points[5], 3)
        
    def run(self):
        running = True
        while running:
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    running = False
            
            self.screen.fill((0, 0, 0))
            self.draw_z(400, 300, 100, self.angle)
            
            self.angle += 0.02
            pygame.display.flip()
            self.clock.tick(60)
        
        pygame.quit()
        sys.exit()

if __name__ == "__main__":
    animation = ZAnimation()
    animation.run()`,

      `import tkinter as tk
from tkinter import ttk
import math
import time

class ZLetterApp:
    def __init__(self, root):
        self.root = root
        self.root.title("3D Z Letter")
        self.root.geometry("600x500")
        self.root.configure(bg='black')
        
        self.canvas = tk.Canvas(root, width=600, height=400, bg='black')
        self.canvas.pack(pady=20)
        
        self.angle = 0
        self.animate()
    
    def draw_3d_z(self):
        self.canvas.delete("all")
        
        # 3D Z letter coordinates
        center_x, center_y = 300, 200
        size = 80
        
        # Calculate 3D projection
        z_points = [
            (-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1),
            (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)
        ]
        
        # Project 3D to 2D
        projected = []
        for x, y, z in z_points:
            # Rotate around Y axis
            rot_x = x * math.cos(self.angle) - z * math.sin(self.angle)
            rot_z = x * math.sin(self.angle) + z * math.cos(self.angle)
            
            # Simple perspective projection
            perspective = 200 / (200 + rot_z)
            proj_x = center_x + rot_x * size * perspective
            proj_y = center_y + y * size * perspective
            
            projected.append((proj_x, proj_y))
        
        # Draw Z letter edges
        edges = [(0, 1), (1, 2), (2, 3), (3, 0), (4, 5), (5, 6), (6, 7), (7, 4)]
        for start, end in edges:
            self.canvas.create_line(
                projected[start][0], projected[start][1],
                projected[end][0], projected[end][1],
                fill='cyan', width=2
            )
    
    def animate(self):
        self.draw_3d_z()
        self.angle += 0.05
        self.root.after(50, self.animate)

if __name__ == "__main__":
    root = tk.Tk()
    app = ZLetterApp(root)
    root.mainloop()`,

      `import requests
import json
from typing import Dict, List

class ZCodeGenerator:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "https://api.z-ai.com/v1"
        
    def generate_z_code(self, prompt: str, language: str = "python") -> Dict:
        """Generate Z-shaped code based on prompt"""
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        
        data = {
            "prompt": prompt,
            "language": language,
            "style": "z-shaped",
            "max_tokens": 1000
        }
        
        response = requests.post(
            f"{self.base_url}/generate",
            headers=headers,
            json=data
        )
        
        return response.json()
    
    def get_z_templates(self) -> List[Dict]:
        """Get available Z-shaped code templates"""
        templates = [
            {"name": "3D Z Animation", "language": "python", "complexity": "medium"},
            {"name": "Z Letter Graphics", "language": "javascript", "complexity": "easy"},
            {"name": "Z Data Structure", "language": "python", "complexity": "hard"}
        ]
        return templates

# Usage example
generator = ZCodeGenerator("your-api-key")
result = generator.generate_z_code("Create a 3D rotating Z letter")`,

      `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(title="Z-Letter API", version="1.0.0")

class ZLetterRequest(BaseModel):
    text: str
    size: int = 100
    rotation: float = 0.0
    color: str = "cyan"

class ZLetterResponse(BaseModel):
    z_letter: dict
    svg_code: str
    processing_time: float

@app.get("/")
async def root():
    return {"message": "Z-Letter Generation API"}

@app.post("/generate-z", response_model=ZLetterResponse)
async def generate_z_letter(request: ZLetterRequest):
    import time
    start_time = time.time()
    
    # Generate Z letter coordinates
    z_coords = {
        "top_line": [(0, 0), (1, 0)],
        "diagonal": [(1, 0), (0, 1)],
        "bottom_line": [(0, 1), (1, 1)]
    }
    
    # Generate SVG code
    svg_code = f'''
    <svg width="{request.size * 2}" height="{request.size * 2}">
        <line x1="0" y1="0" x2="{request.size}" y2="0" 
              stroke="{request.color}" stroke-width="3" />
        <line x1="{request.size}" y1="0" x2="0" y2="{request.size}" 
              stroke="{request.color}" stroke-width="3" />
        <line x1="0" y1="{request.size}" x2="{request.size}" y2="{request.size}" 
              stroke="{request.color}" stroke-width="3" />
    </svg>
    '''
    
    processing_time = time.time() - start_time
    
    return ZLetterResponse(
        z_letter=z_coords,
        svg_code=svg_code,
        processing_time=processing_time
    )

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)`,

      `import pytest
import numpy as np
from z_letter import ZLetter3D

class TestZLetter:
    def test_z_letter_initialization(self):
        z_letter = ZLetter3D()
        assert z_letter.fig is not None
        assert z_letter.ax is not None
    
    def test_z_letter_coordinates(self):
        z_letter = ZLetter3D()
        # Test that Z letter has correct structure
        assert hasattr(z_letter, 'setup_z_letter')
    
    def test_3d_projection(self):
        # Test 3D to 2D projection
        point_3d = np.array([1, 1, 1])
        # Simple projection test
        projected_2d = point_3d[:2]  # Simple orthographic projection
        assert len(projected_2d) == 2
    
    def test_z_letter_rotation(self):
        angle = np.pi / 4  # 45 degrees
        cos_a, sin_a = np.cos(angle), np.sin(angle)
        
        # Test rotation matrix
        rotation_matrix = np.array([
            [cos_a, -sin_a],
            [sin_a, cos_a]
        ])
        
        assert rotation_matrix.shape == (2, 2)
        assert np.allclose(np.linalg.det(rotation_matrix), 1.0)

if __name__ == "__main__":
    pytest.main([__file__])`,

      `[build-system]
requires = ["setuptools>=45", "wheel"]
build-backend = "setuptools.build_meta"

[project]
name = "z-letter-3d"
version = "1.0.0"
description = "3D Z letter generation and animation library"
authors = [
    {name = "Z Developer", email = "z@example.com"},
]
license = {text = "MIT"}
readme = "README.md"
requires-python = ">=3.8"
classifiers = [
    "Development Status :: 4 - Beta",
    "Intended Audience :: Developers",
    "License :: OSI Approved :: MIT License",
    "Programming Language :: Python :: 3",
    "Programming Language :: Python :: 3.8",
    "Programming Language :: Python :: 3.9",
    "Programming Language :: Python :: 3.10",
    "Programming Language :: Python :: 3.11",
]
dependencies = [
    "numpy>=1.20.0",
    "matplotlib>=3.3.0",
    "pygame>=2.0.0",
]

[project.optional-dependencies]
dev = [
    "pytest>=6.0",
    "black>=21.0",
    "flake8>=3.8",
    "mypy>=0.900",
]

[project.urls]
Homepage = "https://github.com/z-developer/z-letter-3d"
Repository = "https://github.com/z-developer/z-letter-3d"
Documentation = "https://z-letter-3d.readthedocs.io"

[project.scripts]
z-letter = "z_letter.cli:main"`,

      `# Z-Letter 3D Library

A powerful Python library for creating and animating 3D Z letters.

## Installation

\`\`\`bash
pip install z-letter-3d
\`\`\`

## Quick Start

\`\`\`python
from z_letter import ZLetter3D

# Create a 3D Z letter
z_letter = ZLetter3D()
z_letter.show()
\`\`\`

## Features

- 3D Z letter generation
- Multiple rendering backends (matplotlib, pygame, tkinter)
- Animation support
- Customizable colors and sizes
- Export to various formats

## Examples

### Basic Usage
\`\`\`python
from z_letter import ZLetter3D, ZAnimation

# Static 3D Z letter
z_letter = ZLetter3D()
z_letter.setup_z_letter()
z_letter.show()

# Animated Z letter
animation = ZAnimation()
animation.run()
\`\`\`

### Advanced Configuration
\`\`\`python
from z_letter import ZLetter3D
import numpy as np

# Custom Z letter with colors
z_letter = ZLetter3D()
z_letter.set_color('#00ffff')
z_letter.set_size(200)
z_letter.set_rotation_speed(0.1)
z_letter.animate()
\`\`\`

## API Reference

### ZLetter3D
Main class for 3D Z letter generation.

#### Methods
- \`setup_z_letter()\`: Initialize Z letter coordinates
- \`set_color(color)\`: Set Z letter color
- \`set_size(size)\`: Set Z letter size
- \`animate()\`: Start animation
- \`show()\`: Display the Z letter

### ZAnimation
Class for Z letter animations.

#### Methods
- \`run()\`: Start the animation loop
- \`set_speed(speed)\`: Set animation speed
- \`pause()\`: Pause animation
- \`resume()\`: Resume animation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details.`
    ];
  };

  const generateJavaScriptCode = (): string[] => {
    return [
      `class ZLetter3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.rotation = { x: 0, y: 0, z: 0 };
    this.vertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    this.edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    this.init();
  }

  init() {
    this.canvas.width = 800;
    this.canvas.height = 600;
    this.animate();
  }

  project(vertex) {
    const [x, y, z] = vertex;
    const distance = 5;
    const scale = distance / (distance + z);
    return [
      this.canvas.width / 2 + x * scale * 100,
      this.canvas.height / 2 + y * scale * 100
    ];
  }

  rotateVertex(vertex) {
    let [x, y, z] = vertex;
    
    // Rotate around Y axis
    const cosY = Math.cos(this.rotation.y);
    const sinY = Math.sin(this.rotation.y);
    const tempX = x * cosY - z * sinY;
    const tempZ = x * sinY + z * cosY;
    x = tempX;
    z = tempZ;
    
    // Rotate around X axis
    const cosX = Math.cos(this.rotation.x);
    const sinX = Math.sin(this.rotation.x);
    const tempY = y * cosX - z * sinX;
    z = y * sinX + z * cosX;
    y = tempY;
    
    return [x, y, z];
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    const projectedVertices = this.vertices.map(vertex => {
      const rotated = this.rotateVertex(vertex);
      return this.project(rotated);
    });

    this.ctx.strokeStyle = '#00ffff';
    this.ctx.lineWidth = 2;
    
    this.edges.forEach(edge => {
      const [start, end] = edge;
      this.ctx.beginPath();
      this.ctx.moveTo(projectedVertices[start][0], projectedVertices[start][1]);
      this.ctx.lineTo(projectedVertices[end][0], projectedVertices[end][1]);
      this.ctx.stroke();
    });
  }

  animate() {
    this.rotation.y += 0.01;
    this.rotation.x += 0.005;
    this.draw();
    requestAnimationFrame(() => this.animate());
  }
}

// Usage
const canvas = document.getElementById('zCanvas');
new ZLetter3D(canvas);`,

      `import * as THREE from 'three';

class ZLetterGeometry extends THREE.BufferGeometry {
  constructor() {
    super();
    this.createZLetter();
  }

  createZLetter() {
    const vertices = [];
    const indices = [];
    
    // Define Z letter shape vertices
    const zShape = [
      // Top line
      new THREE.Vector3(-1, 1, 0), new THREE.Vector3(1, 1, 0),
      // Diagonal
      new THREE.Vector3(1, 1, 0), new THREE.Vector3(-1, -1, 0),
      // Bottom line
      new THREE.Vector3(-1, -1, 0), new THREE.Vector3(1, -1, 0)
    ];

    // Create 3D extrusion
    const depth = 0.5;
    zShape.forEach((vertex, i) => {
      vertices.push(vertex.x, vertex.y, vertex.z);
      vertices.push(vertex.x, vertex.y, depth);
    });

    // Create faces
    for (let i = 0; i < zShape.length - 1; i += 2) {
      const base = i * 2;
      // Front face
      indices.push(base, base + 1, base + 2);
      indices.push(base + 1, base + 3, base + 2);
      // Back face
      indices.push(base + 4, base + 6, base + 5);
      indices.push(base + 5, base + 6, base + 7);
    }

    this.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    this.setIndex(indices);
    this.computeVertexNormals();
  }
}

class ZLetterScene {
  constructor() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer();
    this.init();
  }

  init() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(this.renderer.domElement);

    const geometry = new ZLetterGeometry();
    const material = new THREE.MeshPhongMaterial({ 
      color: 0x00ffff,
      transparent: true,
      opacity: 0.8
    });
    
    this.zLetter = new THREE.Mesh(geometry, material);
    this.scene.add(this.zLetter);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040);
    this.scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(1, 1, 1);
    this.scene.add(directionalLight);

    this.camera.position.z = 5;
    this.animate();
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    
    this.zLetter.rotation.x += 0.01;
    this.zLetter.rotation.y += 0.01;
    
    this.renderer.render(this.scene, this.camera);
  }
}

new ZLetterScene();`,

      `class ZLetterAnimation {
  constructor(container) {
    this.container = container;
    this.particles = [];
    this.mouse = { x: 0, y: 0 };
    this.init();
  }

  init() {
    this.container.style.position = 'relative';
    this.container.style.width = '100%';
    this.container.style.height = '100vh';
    this.container.style.background = '#000';
    this.container.style.overflow = 'hidden';

    // Create Z letter structure
    this.createZLetter();
    
    // Create particle system
    this.createParticles();
    
    // Event listeners
    this.container.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    this.animate();
  }

  createZLetter() {
    const zElement = document.createElement('div');
    zElement.style.position = 'absolute';
    zElement.style.top = '50%';
    zElement.style.left = '50%';
    zElement.style.transform = 'translate(-50%, -50%)';
    zElement.style.fontSize = '10rem';
    zElement.style.fontWeight = 'bold';
    zElement.style.color = '#00ffff';
    zElement.style.textShadow = '0 0 20px #00ffff';
    zElement.style.zIndex = '10';
    zElement.textContent = 'Z';
    
    this.container.appendChild(zElement);
    this.zElement = zElement;
  }

  createParticles() {
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.width = '4px';
      particle.style.height = '4px';
      particle.style.background = '#00ffff';
      particle.style.borderRadius = '50%';
      particle.style.pointerEvents = 'none';
      
      const particleData = {
        element: particle,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: Math.random() * 100 + 50
      };
      
      particle.style.left = particleData.x + 'px';
      particle.style.top = particleData.y + 'px';
      
      this.container.appendChild(particle);
      this.particles.push(particleData);
    }
  }

  animate() {
    this.particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life--;

      // Mouse interaction
      const dx = this.mouse.x - particle.x;
      const dy = this.mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 100) {
        particle.vx += dx * 0.0001;
        particle.vy += dy * 0.0001;
      }

      // Boundary check
      if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
      if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;

      particle.element.style.left = particle.x + 'px';
      particle.element.style.top = particle.y + 'px';
      particle.element.style.opacity = particle.life / 100;

      // Respawn particle
      if (particle.life <= 0) {
        particle.x = Math.random() * window.innerWidth;
        particle.y = Math.random() * window.innerHeight;
        particle.life = Math.random() * 100 + 50;
      }
    });

    // Rotate Z letter
    const time = Date.now() * 0.001;
    this.zElement.style.transform = \`translate(-50%, -50%) rotateZ(\${Math.sin(time) * 10}deg)\`;

    requestAnimationFrame(() => this.animate());
  }
}

// Usage
const container = document.getElementById('zContainer');
new ZLetterAnimation(container);`,

      `// Z Letter Data Structure and Algorithms
class ZStructure {
  constructor() {
    this.data = [];
    this.height = 0;
  }

  // Z-shaped traversal of 2D array
  zTraverse(matrix) {
    const result = [];
    const rows = matrix.length;
    const cols = matrix[0].length;
    
    for (let i = 0; i < rows; i++) {
      if (i % 2 === 0) {
        // Left to right
        for (let j = 0; j < cols; j++) {
          result.push(matrix[i][j]);
        }
      } else {
        // Right to left (diagonal pattern)
        for (let j = cols - 1; j >= 0; j--) {
          result.push(matrix[i][j]);
        }
      }
    }
    
    return result;
  }

  // Z-shaped search algorithm
  zSearch(array, target) {
    let left = 0;
    let right = array.length - 1;
    
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      
      if (array[mid] === target) {
        return mid;
      } else if (array[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    
    return -1;
  }

  // Z-pattern sorting
  zSort(array) {
    return array.sort((a, b) => {
      // Z-shaped comparison
      const aZ = this.calculateZValue(a);
      const bZ = this.calculateZValue(b);
      return aZ - bZ;
    });
  }

  calculateZValue(value) {
    // Calculate Z-order curve value
    let z = 0;
    let bit = 0;
    
    while (value > 0) {
      z |= (value & 1) << bit;
      value >>= 1;
      bit += 2;
    }
    
    return z;
  }

  // Z-compression algorithm
  zCompress(data) {
    const compressed = [];
    let current = data[0];
    let count = 1;
    
    for (let i = 1; i < data.length; i++) {
      if (data[i] === current) {
        count++;
      } else {
        compressed.push([current, count]);
        current = data[i];
        count = 1;
      }
    }
    
    compressed.push([current, count]);
    return compressed;
  }

  // Z-decompression
  zDecompress(compressed) {
    const decompressed = [];
    
    for (const [value, count] of compressed) {
      for (let i = 0; i < count; i++) {
        decompressed.push(value);
      }
    }
    
    return decompressed;
  }
}

// Usage examples
const zStructure = new ZStructure();

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log('Z Traversal:', zStructure.zTraverse(matrix));
console.log('Z Search:', zStructure.zSearch([1, 2, 3, 4, 5], 3));
console.log('Z Sort:', zStructure.zSort([5, 2, 8, 1, 9]));`,

      `// Z Letter React Component
import React, { useState, useEffect, useRef } from 'react';

const ZLetter3D = ({ size = 200, color = '#00ffff' }) => {
  const canvasRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw 3D Z letter
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      
      // Apply rotation
      ctx.rotate(rotation.y);
      ctx.scale(1, Math.cos(rotation.x));
      
      // Draw Z letter
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      
      // Top line
      ctx.beginPath();
      ctx.moveTo(-size/2, -size/2);
      ctx.lineTo(size/2, -size/2);
      ctx.stroke();
      
      // Diagonal
      ctx.beginPath();
      ctx.moveTo(size/2, -size/2);
      ctx.lineTo(-size/2, size/2);
      ctx.stroke();
      
      // Bottom line
      ctx.beginPath();
      ctx.moveTo(-size/2, size/2);
      ctx.lineTo(size/2, size/2);
      ctx.stroke();
      
      ctx.restore();
      
      // Update rotation
      setRotation(prev => ({
        x: prev.x + 0.01,
        y: prev.y + 0.02
      }));
      
      requestAnimationFrame(animate);
    };
    
    animate();
  }, [size, color]);
  
  return (
    <canvas
      ref={canvasRef}
      width={400}
      height={400}
      style={{ background: '#000' }}
    />
  );
};

// Z Letter Animation Component
const ZLetterAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(true);
  const [speed, setSpeed] = useState(1);
  
  return (
    <div className="z-letter-container">
      <ZLetter3D size={300} color="#00ffff" />
      <div className="controls">
        <button onClick={() => setIsAnimating(!isAnimating)}>
          {isAnimating ? 'Pause' : 'Play'}
        </button>
        <input
          type="range"
          min="0.1"
          max="3"
          step="0.1"
          value={speed}
          onChange={(e) => setSpeed(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
};

export default ZLetterAnimation;`,

      `// Z Letter Web Component
class ZLetterElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.rotation = { x: 0, y: 0 };
  }

  connectedCallback() {
    this.render();
    this.animate();
  }

  render() {
    const size = this.getAttribute('size') || '200';
    const color = this.getAttribute('color') || '#00ffff';
    
    this.shadowRoot.innerHTML = \`
      <style>
        :host {
          display: inline-block;
          position: relative;
        }
        
        canvas {
          background: #000;
          border-radius: 8px;
        }
      </style>
      <canvas width="\${size}" height="\${size}"></canvas>
    \`;
    
    this.canvas = this.shadowRoot.querySelector('canvas');
    this.ctx = this.canvas.getContext('2d');
  }

  drawZLetter() {
    const { width, height } = this.canvas;
    const centerX = width / 2;
    const centerY = height / 2;
    const size = Math.min(width, height) * 0.8;
    
    this.ctx.clearRect(0, 0, width, height);
    
    this.ctx.save();
    this.ctx.translate(centerX, centerY);
    this.ctx.rotate(this.rotation.y);
    this.ctx.scale(1, Math.cos(this.rotation.x));
    
    this.ctx.strokeStyle = this.getAttribute('color') || '#00ffff';
    this.ctx.lineWidth = 4;
    this.ctx.lineCap = 'round';
    
    // Draw Z letter
    this.ctx.beginPath();
    this.ctx.moveTo(-size/2, -size/2);
    this.ctx.lineTo(size/2, -size/2);
    this.ctx.moveTo(size/2, -size/2);
    this.ctx.lineTo(-size/2, size/2);
    this.ctx.moveTo(-size/2, size/2);
    this.ctx.lineTo(size/2, size/2);
    this.ctx.stroke();
    
    this.ctx.restore();
  }

  animate() {
    this.rotation.x += 0.01;
    this.rotation.y += 0.02;
    
    this.drawZLetter();
    
    requestAnimationFrame(() => this.animate());
  }
}

customElements.define('z-letter', ZLetterElement);

// Usage in HTML:
// <z-letter size="300" color="#ff00ff"></z-letter>`,

      `{
  "name": "@z/letter-3d",
  "version": "3.0.0",
  "description": "Advanced 3D Z letter components and utilities",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist/**/*"
  ],
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "lint": "eslint src --ext .ts,.tsx",
    "type-check": "tsc --noEmit"
  },
  "keywords": [
    "3d",
    "z-letter",
    "animation",
    "graphics",
    "webgl",
    "canvas",
    "react",
    "vue"
  ],
  "author": "Z Developer",
  "license": "MIT",
  "peerDependencies": {
    "react": ">=16.8.0",
    "three": ">=0.155.0"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "@types/three": "^0.155.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "eslint": "^8.0.0",
    "typescript": "^5.0.0",
    "vite": "^4.4.0",
    "vitest": "^0.34.0"
  },
  "dependencies": {
    "gsap": "^3.12.0"
  }
}`,

      `# Z Letter 3D JavaScript Library

A comprehensive JavaScript library for creating stunning 3D Z letter animations and graphics.

## 🚀 Features

- **Multiple Rendering Backends**: Canvas, WebGL/Three.js, SVG
- **Framework Agnostic**: Works with React, Vue, Angular, or vanilla JS
- **Animation System**: Smooth animations with GSAP integration
- **Interactive Controls**: Mouse/touch interactions
- **Responsive Design**: Adapts to any screen size
- **Performance Optimized**: Efficient rendering and memory management

## 📦 Installation

\`\`\`bash
npm install @z/letter-3d
\`\`\`

## 🎯 Quick Start

### Vanilla JavaScript
\`\`\`javascript
import { ZLetter3D } from '@z/letter-3d';

const zLetter = new ZLetter3D({
  container: document.getElementById('container'),
  size: 300,
  color: '#00ffff',
  autoRotate: true
});
\`\`\`

### React
\`\`\`jsx
import { ZLetter3D } from '@z/letter-3d/react';

function App() {
  return (
    <ZLetter3D 
      size={400} 
      color="#ff00ff"
      animationSpeed={1.5}
    />
  );
}
\`\`\`

### Vue
\`\`\`vue
<template>
  <ZLetter3D 
    :size="300" 
    color="#00ff00"
    :auto-rotate="true"
  />
</template>

<script>
import { ZLetter3D } from '@z/letter-3d/vue';

export default {
  components: { ZLetter3D }
};
</script>
\`\`\`

## 🔧 Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| \`size\` | number | 200 | Size of the Z letter |
| \`color\` | string | '#00ffff' | Color of the Z letter |
| \`autoRotate\` | boolean | true | Enable automatic rotation |
| \`animationSpeed\` | number | 1 | Animation speed multiplier |
| \`interactive\` | boolean | true | Enable mouse/touch interaction |
| \`glowEffect\` | boolean | true | Enable glow effect |
| \`renderer\` | string | 'canvas' | Rendering backend ('canvas', 'webgl', 'svg') |

## 🎨 Customization

### Colors and Themes
\`\`\`javascript
const zLetter = new ZLetter3D({
  color: '#ff00ff',
  backgroundColor: '#000',
  glowColor: '#ff00ff80'
});
\`\`\`

### Animation Presets
\`\`\`javascript
import { animationPresets } from '@z/letter-3d';

zLetter.setAnimation(animationPresets.pulse);
zLetter.setAnimation(animationPresets.wave);
zLetter.setAnimation(animationPresets.spin);
\`\`\`

### Custom Shaders (WebGL)
\`\`\`javascript
const customShader = \`
  uniform float time;
  varying vec2 vUv;
  
  void main() {
    vec3 color = vec3(
      sin(time + vUv.x * 10.0) * 0.5 + 0.5,
      cos(time + vUv.y * 10.0) * 0.5 + 0.5,
      sin(time * 2.0) * 0.5 + 0.5
    );
    gl_FragColor = vec4(color, 1.0);
  }
\`;

zLetter.setCustomShader(customShader);
\`\`\`

## 🎮 Events

\`\`\`javascript
zLetter.on('click', (event) => {
  console.log('Z letter clicked!', event);
});

zLetter.on('animationComplete', () => {
  console.log('Animation completed');
});
\`\`\`

## 📱 Performance

The library is optimized for performance with:

- **RequestAnimationFrame**: Smooth 60fps animations
- **Object Pooling**: Efficient memory management
- **Lazy Loading**: Load resources only when needed
- **Web Workers**: Heavy computations offloaded to workers

## 🔧 API Reference

### Methods
- \`start()\`: Start animation
- \`stop()\`: Stop animation
- \`reset()\`: Reset to initial state
- \`destroy()\`: Clean up resources
- \`resize(width, height)\`: Resize the canvas
- \`setColor(color)\`: Change the color
- \`setSpeed(speed)\`: Change animation speed

### Properties
- \`isAnimating\`: boolean - Current animation state
- \`rotation\`: object - Current rotation values
- \`scale\`: number - Current scale value
- \`opacity\`: number - Current opacity value

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.`
    ];
  };

  const generateTypeScriptCode = (): string[] => {
    return [
      `// Z Letter 3D - TypeScript Implementation
interface Vector3D {
  x: number;
  y: number;
  z: number;
}

interface ZLetterConfig {
  size?: number;
  color?: string;
  autoRotate?: boolean;
  animationSpeed?: number;
  glowEffect?: boolean;
}

interface Rotation {
  x: number;
  y: number;
  z: number;
}

class ZLetter3D {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: Required<ZLetterConfig>;
  private rotation: Rotation = { x: 0, y: 0, z: 0 };
  private animationId: number | null = null;
  
  // Z letter vertices (8 corners of a cube)
  private vertices: Vector3D[] = [
    { x: -1, y: -1, z: -1 }, { x: 1, y: -1, z: -1 },
    { x: 1, y: 1, z: -1 }, { x: -1, y: 1, z: -1 },
    { x: -1, y: -1, z: 1 }, { x: 1, y: -1, z: 1 },
    { x: 1, y: 1, z: 1 }, { x: -1, y: 1, z: 1 }
  ];
  
  // Z letter edges
  private edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 0], // Front face
    [4, 5], [5, 6], [6, 7], [7, 4], // Back face
    [0, 4], [1, 5], [2, 6], [3, 7]  // Connecting edges
  ];

  constructor(canvas: HTMLCanvasElement, config: ZLetterConfig = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    
    this.config = {
      size: config.size ?? 200,
      color: config.color ?? '#00ffff',
      autoRotate: config.autoRotate ?? true,
      animationSpeed: config.animationSpeed ?? 1,
      glowEffect: config.glowEffect ?? true
    };
    
    this.init();
  }

  private init(): void {
    this.canvas.width = this.config.size * 2;
    this.canvas.height = this.config.size * 2;
    
    if (this.config.autoRotate) {
      this.start();
    }
  }

  private project(vertex: Vector3D): [number, number] {
    const distance = 5;
    const scale = distance / (distance + vertex.z);
    return [
      this.canvas.width / 2 + vertex.x * scale * this.config.size / 2,
      this.canvas.height / 2 + vertex.y * scale * this.config.size / 2
    ];
  }

  private rotateVertex(vertex: Vector3D): Vector3D {
    let { x, y, z } = vertex;
    
    // Rotate around Y axis
    const cosY = Math.cos(this.rotation.y);
    const sinY = Math.sin(this.rotation.y);
    const tempX = x * cosY - z * sinY;
    const tempZ = x * sinY + z * cosY;
    x = tempX;
    z = tempZ;
    
    // Rotate around X axis
    const cosX = Math.cos(this.rotation.x);
    const sinX = Math.sin(this.rotation.x);
    const tempY = y * cosX - z * sinX;
    z = y * sinX + z * cosX;
    y = tempY;
    
    return { x, y, z };
  }

  private draw(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    const projectedVertices = this.vertices.map(vertex => {
      const rotated = this.rotateVertex(vertex);
      return this.project(rotated);
    });

    if (this.config.glowEffect) {
      this.ctx.shadowColor = this.config.color;
      this.ctx.shadowBlur = 20;
    }

    this.ctx.strokeStyle = this.config.color;
    this.ctx.lineWidth = 3;
    this.ctx.lineCap = 'round';
    
    this.edges.forEach(edge => {
      const [start, end] = edge;
      this.ctx.beginPath();
      this.ctx.moveTo(projectedVertices[start][0], projectedVertices[start][1]);
      this.ctx.lineTo(projectedVertices[end][0], projectedVertices[end][1]);
      this.ctx.stroke();
    });
  }

  private animate = (): void => {
    this.rotation.y += 0.01 * this.config.animationSpeed;
    this.rotation.x += 0.005 * this.config.animationSpeed;
    
    this.draw();
    
    this.animationId = requestAnimationFrame(this.animate);
  };

  public start(): void {
    if (!this.animationId) {
      this.animate();
    }
  }

  public stop(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  public reset(): void {
    this.rotation = { x: 0, y: 0, z: 0 };
    this.draw();
  }

  public setRotation(x: number, y: number, z: number): void {
    this.rotation = { x, y, z };
    this.draw();
  }

  public setColor(color: string): void {
    this.config.color = color;
    this.draw();
  }

  public setSpeed(speed: number): void {
    this.config.animationSpeed = speed;
  }

  public destroy(): void {
    this.stop();
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
}

// Usage
const canvas = document.getElementById('zCanvas') as HTMLCanvasElement;
const zLetter = new ZLetter3D(canvas, {
  size: 300,
  color: '#00ffff',
  autoRotate: true,
  animationSpeed: 1.5,
  glowEffect: true
});`,

      `import React, { useRef, useEffect, useState } from 'react';

interface ZLetterProps {
  size?: number;
  color?: string;
  autoRotate?: boolean;
  animationSpeed?: number;
  glowEffect?: boolean;
  interactive?: boolean;
  className?: string;
  onRotationChange?: (rotation: { x: number; y: number; z: number }) => void;
}

interface ZLetterState {
  rotation: {
    x: number;
    y: number;
    z: number;
  };
  isAnimating: boolean;
  isHovered: boolean;
}

const ZLetter3D: React.FC<ZLetterProps> = ({
  size = 200,
  color = '#00ffff',
  autoRotate = true,
  animationSpeed = 1,
  glowEffect = true,
  interactive = true,
  className = '',
  onRotationChange
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [state, setState] = useState<ZLetterState>({
    rotation: { x: 0, y: 0, z: 0 },
    isAnimating: autoRotate,
    isHovered: false
  });

  // Z letter vertices
  const vertices = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
  ];

  // Z letter edges
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 0], // Front face
    [4, 5], [5, 6], [6, 7], [7, 4], // Back face
    [0, 4], [1, 5], [2, 6], [3, 7]  // Connecting edges
  ];

  const project = (vertex: number[]): [number, number] => {
    const [x, y, z] = vertex;
    const distance = 5;
    const scale = distance / (distance + z);
    return [
      size + x * scale * size / 2,
      size + y * scale * size / 2
    ];
  };

  const rotateVertex = (vertex: number[]): number[] => {
    let [x, y, z] = vertex;
    const { rotation } = state;
    
    // Rotate around Y axis
    const cosY = Math.cos(rotation.y);
    const sinY = Math.sin(rotation.y);
    const tempX = x * cosY - z * sinY;
    const tempZ = x * sinY + z * cosY;
    x = tempX;
    z = tempZ;
    
    // Rotate around X axis
    const cosX = Math.cos(rotation.x);
    const sinX = Math.sin(rotation.x);
    const tempY = y * cosX - z * sinX;
    z = y * sinX + z * cosX;
    y = tempY;
    
    return [x, y, z];
  };

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const projectedVertices = vertices.map(vertex => {
      const rotated = rotateVertex(vertex);
      return project(rotated);
    });

    if (glowEffect) {
      ctx.shadowColor = color;
      ctx.shadowBlur = state.isHovered ? 30 : 20;
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = state.isHovered ? 4 : 3;
    ctx.lineCap = 'round';
    
    edges.forEach(edge => {
      const [start, end] = edge;
      ctx.beginPath();
      ctx.moveTo(projectedVertices[start][0], projectedVertices[start][1]);
      ctx.lineTo(projectedVertices[end][0], projectedVertices[end][1]);
      ctx.stroke();
    });
  };

  const animate = () => {
    setState(prev => {
      const newRotation = {
        x: prev.rotation.x + 0.005 * animationSpeed,
        y: prev.rotation.y + 0.01 * animationSpeed,
        z: prev.rotation.z
      };
      
      onRotationChange?.(newRotation);
      
      return {
        ...prev,
        rotation: newRotation
      };
    });
    
    draw();
    
    if (state.isAnimating) {
      animationRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = size * 2;
      canvas.height = size * 2;
      draw();
    }
  }, [size, color, glowEffect]);

  useEffect(() => {
    if (state.isAnimating) {
      animationRef.current = requestAnimationFrame(animate);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [state.isAnimating, animationSpeed]);

  const handleMouseEnter = () => {
    if (interactive) {
      setState(prev => ({ ...prev, isHovered: true }));
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setState(prev => ({ ...prev, isHovered: false }));
    }
  };

  const handleClick = () => {
    setState(prev => ({ 
      ...prev, 
      isAnimating: !prev.isAnimating 
    }));
  };

  return (
    <canvas
      ref={canvasRef}
      className={\`cursor-pointer transition-all duration-300 \${className}\`}
      style={{
        background: 'radial-gradient(circle, #001122 0%, #000000 100%)',
        borderRadius: '8px',
        transform: state.isHovered ? 'scale(1.05)' : 'scale(1)'
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    />
  );
};

export default ZLetter3D;`,

      `// Z Letter Animation System with Advanced Features
type AnimationTimingFunction = 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'bounce' | 'elastic';

interface AnimationKeyframe {
  time: number;
  rotation: { x: number; y: number; z: number };
  scale?: number;
  opacity?: number;
  color?: string;
}

interface ZLetterAnimationConfig {
  duration?: number;
  timingFunction?: AnimationTimingFunction;
  loop?: boolean;
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
  keyframes?: AnimationKeyframe[];
}

class ZLetterAnimator {
  private zLetter: ZLetter3D;
  private config: Required<ZLetterAnimationConfig>;
  private startTime: number = 0;
  private isPlaying: boolean = false;
  private currentDirection: number = 1;

  constructor(zLetter: ZLetter3D, config: ZLetterAnimationConfig = {}) {
    this.zLetter = zLetter;
    this.config = {
      duration: config.duration ?? 2000,
      timingFunction: config.timingFunction ?? 'linear',
      loop: config.loop ?? true,
      direction: config.direction ?? 'normal',
      keyframes: config.keyframes ?? this.getDefaultKeyframes()
    };
  }

  private getDefaultKeyframes(): AnimationKeyframe[] {
    return [
      { time: 0, rotation: { x: 0, y: 0, z: 0 } },
      { time: 0.5, rotation: { x: Math.PI / 4, y: Math.PI / 2, z: 0 } },
      { time: 1, rotation: { x: 0, y: Math.PI, z: 0 } }
    ];
  }

  private interpolateKeyframe(progress: number): AnimationKeyframe {
    const keyframes = this.config.keyframes;
    
    // Find surrounding keyframes
    let prevKeyframe = keyframes[0];
    let nextKeyframe = keyframes[keyframes.length - 1];
    
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (progress >= keyframes[i].time && progress <= keyframes[i + 1].time) {
        prevKeyframe = keyframes[i];
        nextKeyframe = keyframes[i + 1];
        break;
      }
    }
    
    // Calculate local progress
    const localProgress = (progress - prevKeyframe.time) / (nextKeyframe.time - prevKeyframe.time);
    const easedProgress = this.applyTimingFunction(localProgress);
    
    // Interpolate values
    return {
      time: progress,
      rotation: {
        x: this.interpolateValue(prevKeyframe.rotation.x, nextKeyframe.rotation.x, easedProgress),
        y: this.interpolateValue(prevKeyframe.rotation.y, nextKeyframe.rotation.y, easedProgress),
        z: this.interpolateValue(prevKeyframe.rotation.z, nextKeyframe.rotation.z, easedProgress)
      },
      scale: this.interpolateValue(prevKeyframe.scale ?? 1, nextKeyframe.scale ?? 1, easedProgress),
      opacity: this.interpolateValue(prevKeyframe.opacity ?? 1, nextKeyframe.opacity ?? 1, easedProgress),
      color: prevKeyframe.color ?? nextKeyframe.color
    };
  }

  private interpolateValue(start: number, end: number, progress: number): number {
    return start + (end - start) * progress;
  }

  private applyTimingFunction(progress: number): number {
    switch (this.config.timingFunction) {
      case 'ease-in':
        return progress * progress;
      case 'ease-out':
        return 1 - Math.pow(1 - progress, 2);
      case 'ease-in-out':
        return progress < 0.5 
          ? 2 * progress * progress 
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      case 'bounce':
        const n1 = 7.5625;
        const d1 = 2.75;
        if (progress < 1 / d1) {
          return n1 * progress * progress;
        } else if (progress < 2 / d1) {
          return n1 * (progress -= 1.5 / d1) * progress + 0.75;
        } else if (progress < 2.5 / d1) {
          return n1 * (progress -= 2.25 / d1) * progress + 0.9375;
        } else {
          return n1 * (progress -= 2.625 / d1) * progress + 0.984375;
        }
      case 'elastic':
        const c4 = (2 * Math.PI) / 3;
        return progress === 0
          ? 0
          : progress === 1
          ? 1
          : -Math.pow(2, 10 * progress - 10) * Math.sin((progress * 10 - 10.75) * c4);
      default:
        return progress;
    }
  }

  private animate = (timestamp: number): void => {
    if (!this.startTime) this.startTime = timestamp;
    
    const elapsed = timestamp - this.startTime;
    const progress = Math.min(elapsed / this.config.duration, 1);
    
    // Apply direction
    const adjustedProgress = this.currentDirection > 0 ? progress : 1 - progress;
    
    const keyframe = this.interpolateKeyframe(adjustedProgress);
    
    // Apply to Z letter
    this.zLetter.setRotation(
      keyframe.rotation.x,
      keyframe.rotation.y,
      keyframe.rotation.z
    );
    
    if (keyframe.scale !== undefined) {
      // Apply scale if Z letter supports it
    }
    
    if (keyframe.color !== undefined) {
      this.zLetter.setColor(keyframe.color);
    }
    
    // Check if animation is complete
    if (progress >= 1) {
      if (this.config.loop) {
        // Handle loop direction
        if (this.config.direction === 'alternate' || this.config.direction === 'alternate-reverse') {
          this.currentDirection *= -1;
        }
        this.startTime = timestamp;
      } else {
        this.stop();
        return;
      }
    }
    
    if (this.isPlaying) {
      requestAnimationFrame(this.animate);
    }
  };

  public play(): void {
    if (!this.isPlaying) {
      this.isPlaying = true;
      this.startTime = 0;
      requestAnimationFrame(this.animate);
    }
  }

  public pause(): void {
    this.isPlaying = false;
  }

  public stop(): void {
    this.isPlaying = false;
    this.startTime = 0;
    this.currentDirection = this.config.direction === 'reverse' || this.config.direction === 'alternate-reverse' ? -1 : 1;
    
    // Reset to first keyframe
    const firstKeyframe = this.config.keyframes[0];
    this.zLetter.setRotation(
      firstKeyframe.rotation.x,
      firstKeyframe.rotation.y,
      firstKeyframe.rotation.z
    );
  }

  public reset(): void {
    this.stop();
    this.play();
  }

  public setKeyframes(keyframes: AnimationKeyframe[]): void {
    this.config.keyframes = keyframes;
  }

  public setConfig(config: Partial<ZLetterAnimationConfig>): void {
    this.config = { ...this.config, ...config };
  }
}

// Animation presets
export const animationPresets = {
  spin: {
    duration: 2000,
    timingFunction: 'linear' as const,
    loop: true,
    keyframes: [
      { time: 0, rotation: { x: 0, y: 0, z: 0 } },
      { time: 1, rotation: { x: 0, y: Math.PI * 2, z: 0 } }
    ]
  },
  
  pulse: {
    duration: 1000,
    timingFunction: 'ease-in-out' as const,
    loop: true,
    direction: 'alternate' as const,
    keyframes: [
      { time: 0, rotation: { x: 0, y: 0, z: 0 }, scale: 1 },
      { time: 1, rotation: { x: 0.1, y: 0.1, z: 0 }, scale: 1.2 }
    ]
  },
  
  bounce: {
    duration: 1500,
    timingFunction: 'bounce' as const,
    loop: true,
    keyframes: [
      { time: 0, rotation: { x: 0, y: 0, z: 0 } },
      { time: 0.5, rotation: { x: 0.5, y: 0.5, z: 0 } },
      { time: 1, rotation: { x: 0, y: 0, z: 0 } }
    ]
  }
};

// Usage
// const animator = new ZLetterAnimator(zLetter, animationPresets.spin);
// animator.play();`,

      `// Z Letter Physics Engine
interface PhysicsConfig {
  gravity?: number;
  friction?: number;
  bounce?: number;
  wind?: { x: number; y: number; z: number };
  constraints?: Constraint[];
}

interface Constraint {
  type: 'distance' | 'angle' | 'fixed';
  particles: number[];
  stiffness?: number;
  restLength?: number;
  restAngle?: number;
}

interface Particle {
  position: Vector3D;
  velocity: Vector3D;
  acceleration: Vector3D;
  mass: number;
  radius: number;
  fixed?: boolean;
}

class ZLetterPhysics {
  private particles: Particle[] = [];
  private constraints: Constraint[] = [];
  private config: Required<PhysicsConfig>;
  private timeStep: number = 1 / 60;

  constructor(config: PhysicsConfig = {}) {
    this.config = {
      gravity: config.gravity ?? 9.81,
      friction: config.friction ?? 0.99,
      bounce: config.bounce ?? 0.8,
      wind: config.wind ?? { x: 0, y: 0, z: 0 },
      constraints: config.constraints ?? []
    };
    
    this.initializeZLetterParticles();
  }

  private initializeZLetterParticles(): void {
    // Create particles for Z letter structure
    const zStructure = [
      // Top line
      { x: -1, y: 1, z: 0 }, { x: 0, y: 1, z: 0 }, { x: 1, y: 1, z: 0 },
      // Diagonal
      { x: 1, y: 0, z: 0 }, { x: 0, y: -1, z: 0 },
      // Bottom line
      { x: -1, y: -1, z: 0 }, { x: 1, y: -1, z: 0 }
    ];

    zStructure.forEach((pos, index) => {
      this.particles.push({
        position: { ...pos },
        velocity: { x: 0, y: 0, z: 0 },
        acceleration: { x: 0, y: 0, z: 0 },
        mass: 1,
        radius: 0.1,
        fixed: index === 0 // Fix first particle
      });
    });

    // Create distance constraints for Z letter
    this.constraints = [
      // Top line
      { type: 'distance', particles: [0, 1], stiffness: 0.8, restLength: 1 },
      { type: 'distance', particles: [1, 2], stiffness: 0.8, restLength: 1 },
      // Diagonal
      { type: 'distance', particles: [2, 3], stiffness: 0.8, restLength: 1.414 },
      { type: 'distance', particles: [3, 4], stiffness: 0.8, restLength: 1.414 },
      // Bottom line
      { type: 'distance', particles: [4, 5], stiffness: 0.8, restLength: 1 },
      { type: 'distance', particles: [5, 6], stiffness: 0.8, restLength: 1 }
    ];
  }

  public applyForce(force: Vector3D, particleIndex?: number): void {
    if (particleIndex !== undefined) {
      const particle = this.particles[particleIndex];
      if (particle && !particle.fixed) {
        particle.acceleration.x += force.x / particle.mass;
        particle.acceleration.y += force.y / particle.mass;
        particle.acceleration.z += force.z / particle.mass;
      }
    } else {
      // Apply to all non-fixed particles
      this.particles.forEach(particle => {
        if (!particle.fixed) {
          particle.acceleration.x += force.x / particle.mass;
          particle.acceleration.y += force.y / particle.mass;
          particle.acceleration.z += force.z / particle.mass;
        }
      });
    }
  }

  public update(deltaTime: number): void {
    const steps = Math.ceil(deltaTime / this.timeStep);
    const stepTime = deltaTime / steps;

    for (let step = 0; step < steps; step++) {
      this.updateStep(stepTime);
    }
  }

  private updateStep(deltaTime: number): void {
    // Apply forces
    this.particles.forEach(particle => {
      if (!particle.fixed) {
        // Gravity
        particle.acceleration.y -= this.config.gravity;
        
        // Wind
        particle.acceleration.x += this.config.wind.x;
        particle.acceleration.y += this.config.wind.y;
        particle.acceleration.z += this.config.wind.z;
        
        // Friction
        particle.velocity.x *= this.config.friction;
        particle.velocity.y *= this.config.friction;
        particle.velocity.z *= this.config.friction;
      }
    });

    // Integrate motion
    this.particles.forEach(particle => {
      if (!particle.fixed) {
        // Verlet integration
        particle.velocity.x += particle.acceleration.x * deltaTime;
        particle.velocity.y += particle.acceleration.y * deltaTime;
        particle.velocity.z += particle.acceleration.z * deltaTime;
        
        particle.position.x += particle.velocity.x * deltaTime;
        particle.position.y += particle.velocity.y * deltaTime;
        particle.position.z += particle.velocity.z * deltaTime;
        
        // Reset acceleration
        particle.acceleration = { x: 0, y: 0, z: 0 };
      }
    });

    // Satisfy constraints
    this.satisfyConstraints();
  }

  private satisfyConstraints(): void {
    const iterations = 3;
    
    for (let i = 0; i < iterations; i++) {
      this.constraints.forEach(constraint => {
        if (constraint.type === 'distance') {
          this.satisfyDistanceConstraint(constraint);
        }
      });
    }
  }

  private satisfyDistanceConstraint(constraint: Constraint): void {
    const [p1Index, p2Index] = constraint.particles;
    const p1 = this.particles[p1Index];
    const p2 = this.particles[p2Index];
    
    if (!p1 || !p2) return;
    
    const dx = p2.position.x - p1.position.x;
    const dy = p2.position.y - p1.position.y;
    const dz = p2.position.z - p1.position.z;
    
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const restLength = constraint.restLength ?? 1;
    const stiffness = constraint.stiffness ?? 0.5;
    
    if (distance > 0) {
      const difference = (restLength - distance) / distance;
      const translateX = dx * difference * stiffness;
      const translateY = dy * difference * stiffness;
      const translateZ = dz * difference * stiffness;
      
      if (!p1.fixed) {
        p1.position.x -= translateX * 0.5;
        p1.position.y -= translateY * 0.5;
        p1.position.z -= translateZ * 0.5;
      }
      
      if (!p2.fixed) {
        p2.position.x += translateX * 0.5;
        p2.position.y += translateY * 0.5;
        p2.position.z += translateZ * 0.5;
      }
    }
  }

  public getParticlePositions(): Vector3D[] {
    return this.particles.map(p => ({ ...p.position }));
  }

  public addExplosion(center: Vector3D, force: number): void {
    this.particles.forEach((particle, index) => {
      if (!particle.fixed) {
        const dx = particle.position.x - center.x;
        const dy = particle.position.y - center.y;
        const dz = particle.position.z - center.z;
        
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
        
        if (distance > 0) {
          const explosionForce = force / (distance * distance);
          this.applyForce({
            x: (dx / distance) * explosionForce,
            y: (dy / distance) * explosionForce,
            z: (dz / distance) * explosionForce
          }, index);
        }
      }
    });
  }

  public setWind(wind: Vector3D): void {
    this.config.wind = wind;
  }

  public reset(): void {
    this.particles.forEach((particle, index) => {
      particle.position = { x: index % 3 - 1, y: Math.floor(index / 3) - 1, z: 0 };
      particle.velocity = { x: 0, y: 0, z: 0 };
      particle.acceleration = { x: 0, y: 0, z: 0 };
    });
  }
}

// Usage
// const physics = new ZLetterPhysics();
// physics.addExplosion({ x: 0, y: 0, z: 0 }, 10);
// physics.update(1/60);`,

      `// Z Letter Machine Learning Integration
interface TrainingData {
  input: number[];
  output: number[];
}

interface NeuralNetworkConfig {
  layers: number[];
  learningRate?: number;
  activation?: 'sigmoid' | 'relu' | 'tanh';
}

class ZLetterNeuralNetwork {
  private layers: NeuralLayer[];
  private config: Required<NeuralNetworkConfig>;
  private trainingData: TrainingData[] = [];

  constructor(config: NeuralNetworkConfig) {
    this.config = {
      learningRate: config.learningRate ?? 0.01,
      activation: config.activation ?? 'relu',
      layers: config.layers
    };
    
    this.layers = this.createLayers();
  }

  private createLayers(): NeuralLayer[] {
    const layers: NeuralLayer[] = [];
    
    for (let i = 0; i < this.config.layers.length - 1; i++) {
      const inputSize = this.config.layers[i];
      const outputSize = this.config.layers[i + 1];
      
      layers.push(new NeuralLayer(inputSize, outputSize, this.config.activation));
    }
    
    return layers;
  }

  public forward(input: number[]): number[] {
    let output = input;
    
    for (const layer of this.layers) {
      output = layer.forward(output);
    }
    
    return output;
  }

  public backward(target: number[]): void {
    // Calculate output layer error
    const output = this.layers[this.layers.length - 1].getOutput();
    const error = output.map((value, index) => target[index] - value);
    
    // Backpropagate error
    for (let i = this.layers.length - 1; i >= 0; i--) {
      error = this.layers[i].backward(error, this.config.learningRate);
    }
  }

  public train(data: TrainingData[], epochs: number = 1000): void {
    this.trainingData = data;
    
    for (let epoch = 0; epoch < epochs; epoch++) {
      let totalError = 0;
      
      for (const sample of data) {
        const output = this.forward(sample.input);
        this.backward(sample.output);
        
        // Calculate error
        const error = output.reduce((sum, value, index) => {
          return sum + Math.pow(sample.output[index] - value, 2);
        }, 0);
        
        totalError += error;
      }
      
      if (epoch % 100 === 0) {
        console.log(\`Epoch \${epoch}, Error: \${totalError}\`);
      }
    }
  }

  public predictZLetterFeatures(input: number[]): number[] {
    return this.forward(input);
  }

  public saveModel(): string {
    const modelData = {
      config: this.config,
      layers: this.layers.map(layer => layer.save())
    };
    
    return JSON.stringify(modelData);
  }

  public loadModel(modelData: string): void {
    const data = JSON.parse(modelData);
    this.config = data.config;
    this.layers = data.layers.map((layerData: any) => 
      NeuralLayer.load(layerData)
    );
  }
}

class NeuralLayer {
  private weights: number[][];
  private biases: number[];
  private activation: string;
  private lastInput: number[] = [];
  private lastOutput: number[] = [];

  constructor(inputSize: number, outputSize: number, activation: string) {
    this.weights = this.initializeWeights(inputSize, outputSize);
    this.biases = new Array(outputSize).fill(0);
    this.activation = activation;
  }

  private initializeWeights(inputSize: number, outputSize: number): number[][] {
    const weights: number[][] = [];
    
    for (let i = 0; i < outputSize; i++) {
      weights[i] = [];
      for (let j = 0; j < inputSize; j++) {
        weights[i][j] = (Math.random() - 0.5) * 2;
      }
    }
    
    return weights;
  }

  public forward(input: number[]): number[] {
    this.lastInput = input;
    const output: number[] = [];
    
    for (let i = 0; i < this.weights.length; i++) {
      let sum = this.biases[i];
      
      for (let j = 0; j < input.length; j++) {
        sum += this.weights[i][j] * input[j];
      }
      
      output[i] = this.activate(sum);
    }
    
    this.lastOutput = output;
    return output;
  }

  public backward(error: number[], learningRate: number): number[] {
    const nextError: number[] = [];
    
    // Calculate gradients and update weights
    for (let i = 0; i < this.weights.length; i++) {
      const gradient = error[i] * this.activateDerivative(this.lastOutput[i]);
      
      // Update weights
      for (let j = 0; j < this.lastInput.length; j++) {
        this.weights[i][j] += learningRate * gradient * this.lastInput[j];
        
        // Accumulate error for previous layer
        if (!nextError[j]) nextError[j] = 0;
        nextError[j] += gradient * this.weights[i][j];
      }
      
      // Update bias
      this.biases[i] += learningRate * gradient;
    }
    
    return nextError;
  }

  private activate(x: number): number {
    switch (this.activation) {
      case 'sigmoid':
        return 1 / (1 + Math.exp(-x));
      case 'tanh':
        return Math.tanh(x);
      case 'relu':
      default:
        return Math.max(0, x);
    }
  }

  private activateDerivative(x: number): number {
    switch (this.activation) {
      case 'sigmoid':
        const s = this.activate(x);
        return s * (1 - s);
      case 'tanh':
        const t = this.activate(x);
        return 1 - t * t;
      case 'relu':
      default:
        return x > 0 ? 1 : 0;
    }
  }

  public getOutput(): number[] {
    return this.lastOutput;
  }

  public save(): any {
    return {
      weights: this.weights,
      biases: this.biases,
      activation: this.activation
    };
  }

  public static load(data: any): NeuralLayer {
    const layer = new NeuralLayer(0, 0, data.activation);
    layer.weights = data.weights;
    layer.biases = data.biases;
    return layer;
  }
}

// Z Letter Feature Extractor
class ZLetterFeatureExtractor {
  public extractFeatures(imageData: ImageData): number[] {
    const features: number[] = [];
    
    // Extract basic features
    features.push(this.extractAspectRatio(imageData));
    features.push(this.extractDensity(imageData));
    features.push(this.extractSymmetry(imageData));
    features.push(this.extractLinearity(imageData));
    
    return features;
  }

  private extractAspectRatio(imageData: ImageData): number {
    // Simple aspect ratio calculation
    return 1.0; // Placeholder
  }

  private extractDensity(imageData: ImageData): number {
    // Calculate pixel density
    const data = imageData.data;
    let filledPixels = 0;
    
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 0) { // Alpha channel
        filledPixels++;
      }
    }
    
    return filledPixels / (data.length / 4);
  }

  private extractSymmetry(imageData: ImageData): number {
    // Calculate symmetry score
    return 0.8; // Placeholder
  }

  private extractLinearity(imageData: ImageData): number {
    // Calculate linearity of Z letter
    return 0.9; // Placeholder
  }
}

// Usage
// const network = new ZLetterNeuralNetwork({
//   layers: [4, 8, 6, 3],
//   learningRate: 0.01,
//   activation: 'relu'
// });
// 
// const trainingData = [
//   { input: [1, 0, 0, 1], output: [1, 0, 0] },
//   { input: [0, 1, 1, 0], output: [0, 1, 0] }
// ];
// 
// network.train(trainingData, 1000);
// const prediction = network.predictZLetterFeatures([1, 0, 0, 1]);`,

      `// Z Letter State Management with Redux Toolkit
import { createSlice, PayloadAction, configureStore } from '@reduxjs/toolkit';

interface ZLetterState {
  rotation: {
    x: number;
    y: number;
    z: number;
  };
  color: string;
  size: number;
  isAnimating: boolean;
  animationSpeed: number;
  glowEffect: boolean;
  theme: 'light' | 'dark' | 'cyberpunk';
  currentCode: string;
  generatedFiles: string[];
  settings: {
    autoRotate: boolean;
    interactive: boolean;
    showGrid: boolean;
    showAxes: boolean;
  };
}

const initialState: ZLetterState = {
  rotation: { x: 0, y: 0, z: 0 },
  color: '#00ffff',
  size: 200,
  isAnimating: true,
  animationSpeed: 1,
  glowEffect: true,
  theme: 'cyberpunk',
  currentCode: '',
  generatedFiles: [],
  settings: {
    autoRotate: true,
    interactive: true,
    showGrid: false,
    showAxes: false
  }
};

const zLetterSlice = createSlice({
  name: 'zLetter',
  initialState,
  reducers: {
    setRotation: (state, action: PayloadAction<{ x: number; y: number; z: number }>) => {
      state.rotation = action.payload;
    },
    updateRotation: (state, action: PayloadAction<{ x?: number; y?: number; z?: number }>) => {
      state.rotation = { ...state.rotation, ...action.payload };
    },
    setColor: (state, action: PayloadAction<string>) => {
      state.color = action.payload;
    },
    setSize: (state, action: PayloadAction<number>) => {
      state.size = action.payload;
    },
    setAnimating: (state, action: PayloadAction<boolean>) => {
      state.isAnimating = action.payload;
    },
    setAnimationSpeed: (state, action: PayloadAction<number>) => {
      state.animationSpeed = action.payload;
    },
    setGlowEffect: (state, action: PayloadAction<boolean>) => {
      state.glowEffect = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'cyberpunk'>) => {
      state.theme = action.payload;
    },
    setCurrentCode: (state, action: PayloadAction<string>) => {
      state.currentCode = action.payload;
    },
    addGeneratedFile: (state, action: PayloadAction<string>) => {
      state.generatedFiles.push(action.payload);
    },
    clearGeneratedFiles: (state) => {
      state.generatedFiles = [];
    },
    updateSettings: (state, action: PayloadAction<Partial<ZLetterState['settings']>>) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    resetState: (state) => {
      Object.assign(state, initialState);
    }
  }
});

export const {
  setRotation,
  updateRotation,
  setColor,
  setSize,
  setAnimating,
  setAnimationSpeed,
  setGlowEffect,
  setTheme,
  setCurrentCode,
  addGeneratedFile,
  clearGeneratedFiles,
  updateSettings,
  resetState
} = zLetterSlice.actions;

// Selectors
export const selectRotation = (state: { zLetter: ZLetterState }) => state.zLetter.rotation;
export const selectColor = (state: { zLetter: ZLetterState }) => state.zLetter.color;
export const selectSize = (state: { zLetter: ZLetterState }) => state.zLetter.size;
export const selectIsAnimating = (state: { zLetter: ZLetterState }) => state.zLetter.isAnimating;
export const selectAnimationSpeed = (state: { zLetter: ZLetterState }) => state.zLetter.animationSpeed;
export const selectGlowEffect = (state: { zLetter: ZLetterState }) => state.zLetter.glowEffect;
export const selectTheme = (state: { zLetter: ZLetterState }) => state.zLetter.theme;
export const selectCurrentCode = (state: { zLetter: ZLetterState }) => state.zLetter.currentCode;
export const selectGeneratedFiles = (state: { zLetter: ZLetterState }) => state.zLetter.generatedFiles;
export const selectSettings = (state: { zLetter: ZLetterState }) => state.zLetter.settings;

// Store configuration
export const store = configureStore({
  reducer: {
    zLetter: zLetterSlice.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['zLetter/setCurrentCode', 'zLetter/addGeneratedFile']
      }
    })
});

// TypeScript hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Custom hooks for React components
import { useDispatch, useSelector } from 'react-redux';

export const useZLetterStore = () => {
  const dispatch = useDispatch<AppDispatch>();
  const state = useSelector((state: RootState) => state.zLetter);
  
  return {
    // State
    ...state,
    
    // Actions
    setRotation: (rotation: { x: number; y: number; z: number }) => 
      dispatch(setRotation(rotation)),
    updateRotation: (rotation: { x?: number; y?: number; z?: number }) => 
      dispatch(updateRotation(rotation)),
    setColor: (color: string) => dispatch(setColor(color)),
    setSize: (size: number) => dispatch(setSize(size)),
    setAnimating: (isAnimating: boolean) => dispatch(setAnimating(isAnimating)),
    setAnimationSpeed: (speed: number) => dispatch(setAnimationSpeed(speed)),
    setGlowEffect: (glowEffect: boolean) => dispatch(setGlowEffect(glowEffect)),
    setTheme: (theme: 'light' | 'dark' | 'cyberpunk') => dispatch(setTheme(theme)),
    setCurrentCode: (code: string) => dispatch(setCurrentCode(code)),
    addGeneratedFile: (file: string) => dispatch(addGeneratedFile(file)),
    clearGeneratedFiles: () => dispatch(clearGeneratedFiles()),
    updateSettings: (settings: Partial<ZLetterState['settings']>) => 
      dispatch(updateSettings(settings)),
    resetState: () => dispatch(resetState())
  };
};

// Persistence utilities
export const saveState = (state: RootState) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('zLetterState', serializedState);
  } catch (e) {
    console.error('Failed to save state:', e);
  }
};

export const loadState = (): RootState | undefined => {
  try {
    const serializedState = localStorage.getItem('zLetterState');
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch (e) {
    console.error('Failed to load state:', e);
    return undefined;
  }
};

// Action creators for async operations
export const generateCodeAsync = (prompt: string) => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(setCurrentCode('Generating code...'));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const generatedCode = \`// Generated code for: \${prompt}\\nconsole.log('Hello from Z!');\`;
      
      dispatch(setCurrentCode(generatedCode));
      dispatch(addGeneratedFile(generatedCode));
      
    } catch (error) {
      console.error('Failed to generate code:', error);
      dispatch(setCurrentCode('Error generating code'));
    }
  };
};

// Middleware for logging
export const loggingMiddleware = (store: any) => (next: any) => (action: any) => {
  console.log('Dispatching action:', action.type);
  const result = next(action);
  console.log('Next state:', store.getState());
  return result;
};

// Enhanced store with middleware
export const enhancedStore = configureStore({
  reducer: {
    zLetter: zLetterSlice.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggingMiddleware)
});`,

      `{
  "name": "@z/letter-3d-ts",
  "version": "4.0.0",
  "description": "TypeScript-powered 3D Z letter components with advanced features",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist/**/*",
    "src/**/*"
  ],
  "scripts": {
    "build": "rollup -c",
    "dev": "rollup -c -w",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint src --ext .ts,.tsx",
    "type-check": "tsc --noEmit",
    "format": "prettier --write src/**/*.{ts,tsx}",
    "docs": "typedoc src/index.ts",
    "prepare": "npm run build"
  },
  "keywords": [
    "typescript",
    "3d",
    "z-letter",
    "animation",
    "graphics",
    "webgl",
    "canvas",
    "react",
    "vue",
    "angular",
    "machine-learning",
    "physics",
    "state-management"
  ],
  "author": "Z Developer Team",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/z-developer/z-letter-3d-ts.git"
  },
  "homepage": "https://z-letter-3d-ts.netlify.app",
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0",
    "@reduxjs/toolkit": ">=1.9.0",
    "three": ">=0.155.0"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "@types/three": "^0.155.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "@rollup/plugin-commonjs": "^25.0.0",
    "@rollup/plugin-node-resolve": "^15.0.0",
    "@rollup/plugin-typescript": "^11.0.0",
    "eslint": "^8.0.0",
    "eslint-config-prettier": "^9.0.0",
    "eslint-plugin-react": "^7.32.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "jest": "^29.0.0",
    "jest-environment-jsdom": "^29.0.0",
    "@types/jest": "^29.0.0",
    "prettier": "^3.0.0",
    "rollup": "^3.0.0",
    "rollup-plugin-peer-deps-external": "^2.2.4",
    "rollup-plugin-terser": "^7.0.0",
    "tslib": "^2.6.0",
    "typedoc": "^0.25.0",
    "typescript": "^5.0.0"
  },
  "dependencies": {
    "gsap": "^3.12.0",
    "redux": "^4.2.0",
    "react-redux": "^8.1.0"
  },
  "sideEffects": false,
  "engines": {
    "node": ">=16.0.0",
    "npm": ">=8.0.0"
  }
}`,

      `# Z Letter 3D TypeScript Library

🚀 A comprehensive, type-safe TypeScript library for creating stunning 3D Z letter visualizations with advanced features including physics simulation, machine learning integration, and state management.

## ✨ Features

### 🎯 Core Features
- **Type-Safe**: Full TypeScript support with comprehensive type definitions
- **Multiple Rendering Backends**: Canvas 2D, WebGL/Three.js, SVG
- **Framework Agnostic**: Works with React, Vue, Angular, or vanilla TypeScript
- **Animation System**: Advanced keyframe animations with easing functions
- **Interactive Controls**: Mouse/touch interactions with gesture support

### 🧠 Advanced Features
- **Physics Engine**: Realistic physics simulation with constraints and forces
- **Machine Learning**: Neural network integration for intelligent animations
- **State Management**: Redux Toolkit integration for complex applications
- **Performance Optimization**: Web Workers, object pooling, and efficient rendering

### 🎨 Customization
- **Themes**: Light, dark, and cyberpunk themes
- **Custom Shaders**: GLSL shader support for WebGL rendering
- **Plugin System**: Extensible architecture for custom features
- **Responsive Design**: Adapts to any screen size and orientation

## 📦 Installation

\`\`\`bash
npm install @z/letter-3d-ts
\`\`\`

## 🚀 Quick Start

### Basic Usage
\`\`\`typescript
import { ZLetter3D } from '@z/letter-3d-ts';

const zLetter = new ZLetter3D({
  canvas: document.getElementById('canvas') as HTMLCanvasElement,
  config: {
    size: 300,
    color: '#00ffff',
    autoRotate: true,
    animationSpeed: 1.5,
    glowEffect: true
  }
});

zLetter.start();
\`\`\`

### React Integration
\`\`\`tsx
import { ZLetter3D } from '@z/letter-3d-ts/react';
import { useZLetterStore } from '@z/letter-3d-ts/state';

function ZLetterComponent() {
  const { rotation, color, setRotation, setColor } = useZLetterStore();
  
  return (
    <div>
      <ZLetter3D
        size={400}
        color={color}
        onRotationChange={setRotation}
      />
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
    </div>
  );
}
\`\`\`

### Advanced Features
\`\`\`typescript
import { 
  ZLetter3D, 
  ZLetterPhysics, 
  ZLetterNeuralNetwork,
  ZLetterAnimator 
} from '@z/letter-3d-ts';

// Create Z letter with physics
const zLetter = new ZLetter3D(canvas);
const physics = new ZLetterPhysics();

// Add explosion effect
physics.addExplosion({ x: 0, y: 0, z: 0 }, 10);

// Machine learning integration
const network = new ZLetterNeuralNetwork({
  layers: [4, 8, 6, 3],
  learningRate: 0.01
});

// Train the network
const trainingData = [
  { input: [1, 0, 0, 1], output: [1, 0, 0] },
  { input: [0, 1, 1, 0], output: [0, 1, 0] }
];

network.train(trainingData, 1000);

// Advanced animations
const animator = new ZLetterAnimator(zLetter, {
  duration: 2000,
  timingFunction: 'elastic',
  loop: true,
  keyframes: [
    { time: 0, rotation: { x: 0, y: 0, z: 0 } },
    { time: 0.5, rotation: { x: Math.PI, y: Math.PI, z: 0 } },
    { time: 1, rotation: { x: 0, y: Math.PI * 2, z: 0 } }
  ]
});

animator.play();
\`\`\`

## 🔧 Configuration

### Core Configuration
\`\`\`typescript
interface ZLetterConfig {
  size?: number;                    // Size in pixels
  color?: string;                   // Color of the Z letter
  autoRotate?: boolean;             // Enable auto-rotation
  animationSpeed?: number;          // Animation speed multiplier
  glowEffect?: boolean;             // Enable glow effect
  theme?: 'light' | 'dark' | 'cyberpunk';  // Theme
  renderer?: 'canvas' | 'webgl' | 'svg';   // Rendering backend
}
\`\`\`

### Physics Configuration
\`\`\`typescript
interface PhysicsConfig {
  gravity?: number;                 // Gravity strength
  friction?: number;                // Friction coefficient
  bounce?: number;                  // Bounce coefficient
  wind?: Vector3D;                  // Wind force
  constraints?: Constraint[];       // Physics constraints
}
\`\`\`

### Neural Network Configuration
\`\`\`typescript
interface NeuralNetworkConfig {
  layers: number[];                // Network architecture
  learningRate?: number;           // Learning rate
  activation?: 'sigmoid' | 'relu' | 'tanh';  // Activation function
}
\`\`\`

## 🎮 API Reference

### ZLetter3D Class
\`\`\`typescript
class ZLetter3D {
  constructor(canvas: HTMLCanvasElement, config?: ZLetterConfig)
  
  // Animation control
  start(): void
  stop(): void
  reset(): void
  
  // Configuration
  setRotation(x: number, y: number, z: number): void
  setColor(color: string): void
  setSize(size: number): void
  setSpeed(speed: number): void
  
  // Utilities
  destroy(): void
  exportImage(format: 'png' | 'jpg'): string
}
\`\`\`

### ZLetterPhysics Class
\`\`\`typescript
class ZLetterPhysics {
  constructor(config?: PhysicsConfig)
  
  // Forces
  applyForce(force: Vector3D, particleIndex?: number): void
  addExplosion(center: Vector3D, force: number): void
  setWind(wind: Vector3D): void
  
  // Simulation
  update(deltaTime: number): void
  reset(): void
  
  // Data
  getParticlePositions(): Vector3D[]
}
\`\`\`

### ZLetterNeuralNetwork Class
\`\`\`typescript
class ZLetterNeuralNetwork {
  constructor(config: NeuralNetworkConfig)
  
  // Training
  train(data: TrainingData[], epochs?: number): void
  predict(input: number[]): number[]
  
  // Persistence
  saveModel(): string
  loadModel(modelData: string): void
}
\`\`\`

## 🎨 Themes and Styling

### Cyberpunk Theme
\`\`\`typescript
const cyberpunkTheme = {
  background: 'linear-gradient(45deg, #0a0a0a, #1a1a2e)',
  primaryColor: '#00ffff',
  secondaryColor: '#ff00ff',
  glowColor: '#00ffff80',
  fontFamily: 'Courier New, monospace'
};
\`\`\`

### Light Theme
\`\`\`typescript
const lightTheme = {
  background: '#ffffff',
  primaryColor: '#2563eb',
  secondaryColor: '#7c3aed',
  glowColor: 'transparent',
  fontFamily: 'Arial, sans-serif'
};
\`\`\`

## 🧪 Testing

\`\`\`bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test ZLetter3D.test.ts
\`\`\`

## 📚 Examples

### Physics Simulation
\`\`\`typescript
// Create a physics-based Z letter
const physics = new ZLetterPhysics({
  gravity: 9.81,
  friction: 0.95,
  bounce: 0.8
});

// Update physics loop
function animate() {
  physics.update(1/60);
  requestAnimationFrame(animate);
}

animate();
\`\`\`

### Machine Learning Features
\`\`\`typescript
// Create intelligent animations
const network = new ZLetterNeuralNetwork({
  layers: [4, 8, 6, 3],
  learningRate: 0.01
});

// Train on user interactions
const trainingData = gatherInteractionData();
network.train(trainingData);

// Predict next animation
const currentFeatures = extractCurrentFeatures();
const predictedAnimation = network.predict(currentFeatures);
\`\`\`

## 🔧 Performance Optimization

### Web Workers
\`\`\`typescript
// Offload heavy computations to Web Workers
const worker = new Worker('./physics-worker.ts');

worker.postMessage({ type: 'update', deltaTime: 1/60 });
worker.onmessage = (event) => {
  const positions = event.data.positions;
  updateZLetterPositions(positions);
};
\`\`\`

### Object Pooling
\`\`\`typescript
// Reuse objects instead of creating new ones
const particlePool = new ObjectPool<Particle>(() => new Particle());

function getParticle(): Particle {
  return particlePool.acquire();
}

function releaseParticle(particle: Particle): void {
  particlePool.release(particle);
}
\`\`\`

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup
\`\`\`bash
# Clone the repository
git clone https://github.com/z-developer/z-letter-3d-ts.git

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
\`\`\`

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Three.js for 3D graphics capabilities
- Redux Toolkit for state management
- GSAP for smooth animations
- The TypeScript community for inspiration and feedback`
    ];
  };

  const handleGenerate = () => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    setFaceTexts(['', '', '', '', '', '', '', '']);
    
    // Clear any existing intervals
    streamingIntervals.current.forEach(clearInterval);
    streamingIntervals.current = [];
    
    const codeFiles = generateCodeFiles();
    
    // Stream each file character by character
    codeFiles.forEach((file, faceIndex) => {
      let charIndex = 0;
      const interval = setInterval(() => {
        if (charIndex < file.length) {
          setFaceTexts(prev => {
            const newTexts = [...prev];
            newTexts[faceIndex] = (newTexts[faceIndex] + file[charIndex]).slice(-maxChars);
            return newTexts;
          });
          charIndex++;
        } else {
          clearInterval(interval);
          streamingIntervals.current[faceIndex] = null as any;
          // Check if all faces are done streaming
          if (streamingIntervals.current.every(int => int === null)) {
            setIsGenerating(false);
          }
        }
      }, settings.streamingSpeed);
      
      streamingIntervals.current[faceIndex] = interval;
    });
  };

  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      streamingIntervals.current.forEach(clearInterval);
    };
  }, []);

  const getThemeColors = () => {
    switch (settings.theme) {
      case 'minimal':
        return {
          front: { color: '#333', bg: 'rgba(51, 51, 51, 0.05)', border: 'rgba(51, 51, 51, 0.3)' },
          right: { color: '#666', bg: 'rgba(102, 102, 102, 0.05)', border: 'rgba(102, 102, 102, 0.3)' },
          top: { color: '#999', bg: 'rgba(153, 153, 153, 0.05)', border: 'rgba(153, 153, 153, 0.3)' },
          bottom: { color: '#222', bg: 'rgba(34, 34, 34, 0.05)', border: 'rgba(34, 34, 34, 0.3)' },
          back: { color: '#555', bg: 'rgba(85, 85, 85, 0.05)', border: 'rgba(85, 85, 85, 0.3)' },
          left: { color: '#777', bg: 'rgba(119, 119, 119, 0.05)', border: 'rgba(119, 119, 119, 0.3)' },
          frontBar: { color: '#444', bg: 'rgba(68, 68, 68, 0.05)', border: 'rgba(68, 68, 68, 0.3)' },
          backBar: { color: '#888', bg: 'rgba(136, 136, 136, 0.05)', border: 'rgba(136, 136, 136, 0.3)' },
        };
      case 'neon':
        return {
          front: { color: '#ff0080', bg: 'rgba(255, 0, 128, 0.05)', border: 'rgba(255, 0, 128, 0.3)' },
          right: { color: '#00ff80', bg: 'rgba(0, 255, 128, 0.05)', border: 'rgba(0, 255, 128, 0.3)' },
          top: { color: '#8000ff', bg: 'rgba(128, 0, 255, 0.05)', border: 'rgba(128, 0, 255, 0.3)' },
          bottom: { color: '#ff8000', bg: 'rgba(255, 128, 0, 0.05)', border: 'rgba(255, 128, 0, 0.3)' },
          back: { color: '#0080ff', bg: 'rgba(0, 128, 255, 0.05)', border: 'rgba(0, 128, 255, 0.3)' },
          left: { color: '#80ff00', bg: 'rgba(128, 255, 0, 0.05)', border: 'rgba(128, 255, 0, 0.3)' },
          frontBar: { color: '#ff0040', bg: 'rgba(255, 0, 64, 0.05)', border: 'rgba(255, 0, 64, 0.3)' },
          backBar: { color: '#40ff00', bg: 'rgba(64, 255, 0, 0.05)', border: 'rgba(64, 255, 0, 0.3)' },
        };
      case 'matrix':
        return {
          front: { color: '#00ff00', bg: 'rgba(0, 255, 0, 0.05)', border: 'rgba(0, 255, 0, 0.3)' },
          right: { color: '#00cc00', bg: 'rgba(0, 204, 0, 0.05)', border: 'rgba(0, 204, 0, 0.3)' },
          top: { color: '#009900', bg: 'rgba(0, 153, 0, 0.05)', border: 'rgba(0, 153, 0, 0.3)' },
          bottom: { color: '#006600', bg: 'rgba(0, 102, 0, 0.05)', border: 'rgba(0, 102, 0, 0.3)' },
          back: { color: '#003300', bg: 'rgba(0, 51, 0, 0.05)', border: 'rgba(0, 51, 0, 0.3)' },
          left: { color: '#00ff66', bg: 'rgba(0, 255, 102, 0.05)', border: 'rgba(0, 255, 102, 0.3)' },
          frontBar: { color: '#00cc33', bg: 'rgba(0, 204, 51, 0.05)', border: 'rgba(0, 204, 51, 0.3)' },
          backBar: { color: '#009966', bg: 'rgba(0, 153, 102, 0.05)', border: 'rgba(0, 153, 102, 0.3)' },
        };
      default: // cyberpunk
        return {
          front: { color: '#0ff', bg: 'rgba(0, 255, 255, 0.05)', border: 'rgba(0, 255, 255, 0.3)' },
          right: { color: '#f0f', bg: 'rgba(255, 0, 255, 0.05)', border: 'rgba(255, 0, 255, 0.3)' },
          top: { color: '#ff0', bg: 'rgba(255, 255, 0, 0.05)', border: 'rgba(255, 255, 0, 0.3)' },
          bottom: { color: '#0f0', bg: 'rgba(0, 255, 0, 0.05)', border: 'rgba(0, 255, 0, 0.3)' },
          back: { color: '#f80', bg: 'rgba(255, 136, 0, 0.05)', border: 'rgba(255, 136, 0, 0.3)' },
          left: { color: '#88f', bg: 'rgba(136, 136, 255, 0.05)', border: 'rgba(136, 136, 255, 0.3)' },
          frontBar: { color: '#08f', bg: 'rgba(0, 136, 255, 0.05)', border: 'rgba(0, 136, 255, 0.3)' },
          backBar: { color: '#f08', bg: 'rgba(255, 0, 136, 0.05)', border: 'rgba(255, 0, 136, 0.3)' },
        };
    }
  };

  const themeColors = getThemeColors();

  const faceStyles: Record<string, FaceConfig> = {
    front: {
      id: 'front',
      label: 'Front',
      transform: 'translateZ(100px)',
      color: themeColors.front.color,
      bgColor: themeColors.front.bg,
      borderColor: themeColors.front.border,
    },
    right: {
      id: 'right',
      label: 'Right',
      transform: 'rotateY(90deg) translateZ(100px)',
      color: themeColors.right.color,
      bgColor: themeColors.right.bg,
      borderColor: themeColors.right.border,
    },
    top: {
      id: 'top',
      label: 'Top',
      transform: 'rotateX(90deg) translateZ(50px)',
      color: themeColors.top.color,
      bgColor: themeColors.top.bg,
      borderColor: themeColors.top.border,
    },
    bottom: {
      id: 'bottom',
      label: 'Bottom',
      transform: 'rotateX(-90deg) translateZ(50px)',
      color: themeColors.bottom.color,
      bgColor: themeColors.bottom.bg,
      borderColor: themeColors.bottom.border,
    },
    back: {
      id: 'back',
      label: 'Back',
      transform: 'rotateY(180deg) translateZ(100px)',
      color: themeColors.back.color,
      bgColor: themeColors.back.bg,
      borderColor: themeColors.back.border,
    },
    left: {
      id: 'left',
      label: 'Left',
      transform: 'rotateY(-90deg) translateZ(100px)',
      color: themeColors.left.color,
      bgColor: themeColors.left.bg,
      borderColor: themeColors.left.border,
    },
    frontBar: {
      id: 'frontBar',
      label: 'Front Bar',
      transform: 'translateZ(100px) translateY(-75px)',
      color: themeColors.frontBar.color,
      bgColor: themeColors.frontBar.bg,
      borderColor: themeColors.frontBar.border,
      clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
    },
    backBar: {
      id: 'backBar',
      label: 'Back Bar',
      transform: 'rotateY(180deg) translateZ(100px) translateY(-75px)',
      color: themeColors.backBar.color,
      bgColor: themeColors.backBar.bg,
      borderColor: themeColors.backBar.border,
      clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
    },
  };

  const faceLabels = Object.values(faceStyles).map(face => face.label);

  const containerStyle = {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    background: settings.theme === 'minimal' ? '#f5f5f5' : 
                settings.theme === 'neon' ? '#0a0a0a' :
                settings.theme === 'matrix' ? '#000000' : '#1a1a1a',
    perspective: '1000px',
    margin: 0,
    padding: 0,
    gap: '20px',
    position: 'relative' as const,
  };

  const cubeStyle = {
    width: '200px',
    height: '200px',
    position: 'relative',
    transformStyle: 'preserve-3d',
    animation: settings.autoRotate ? `rotate ${20 / settings.animationSpeed}s infinite linear` : 'none',
    transform: `rotateX(${settings.rotationX}deg) rotateY(${settings.rotationY}deg)`,
  };

  const faceBaseStyle = {
    position: 'absolute',
    width: '200px',
    height: '200px',
    display: 'flex',
    flexDirection: 'column',
    fontSize: `${settings.fontSize}px`,
    lineHeight: '1.1',
    overflow: 'hidden',
    wordBreak: 'break-all' as const,
    padding: '8px',
    boxSizing: 'border-box',
    border: '1px solid',
    fontFamily: 'monospace',
    backdropFilter: 'blur(5px)',
  };

  const labelStyle = {
    fontSize: `${Math.max(settings.fontSize - 2, 6)}px`,
    fontWeight: 'bold',
    marginBottom: '4px',
    opacity: 0.8,
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    paddingBottom: '2px',
    textAlign: 'center' as const,
  };

  const codeStyle = {
    flex: 1,
    overflow: 'hidden',
    whiteSpace: 'pre-wrap' as const,
    wordWrap: 'break-word' as const,
    margin: 0,
    textAlign: 'left' as const,
    fontSize: `${Math.max(settings.fontSize - 1, 5)}px`,
  };

  const settingsPanelStyle = {
    position: 'absolute' as const,
    top: '20px',
    right: '20px',
    width: '320px',
    maxHeight: '80vh',
    background: settings.theme === 'minimal' ? 'rgba(255, 255, 255, 0.95)' : 
                settings.theme === 'neon' ? 'rgba(20, 20, 20, 0.95)' :
                settings.theme === 'matrix' ? 'rgba(0, 20, 0, 0.95)' : 'rgba(30, 30, 30, 0.95)',
    border: `1px solid ${settings.theme === 'minimal' ? '#ddd' : themeColors.front.border}`,
    borderRadius: '12px',
    padding: '20px',
    color: settings.theme === 'minimal' ? '#333' : '#fff',
    backdropFilter: 'blur(10px)',
    boxShadow: settings.glowEffect ? `0 0 30px ${themeColors.front.border}` : 'none',
    overflowY: 'auto' as const,
    transition: 'all 0.3s ease',
  };

  const inputContainerStyle = {
    display: 'flex',
    gap: '10px',
    padding: '15px',
    background: settings.theme === 'minimal' ? 'rgba(0, 0, 0, 0.05)' : 
                settings.theme === 'neon' ? 'rgba(255, 0, 255, 0.1)' :
                settings.theme === 'matrix' ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    border: `1px solid ${settings.theme === 'minimal' ? '#ddd' : themeColors.front.border}`,
    marginBottom: '15px',
  };

  const inputStyle = {
    padding: '8px 12px',
    fontSize: '14px',
    background: settings.theme === 'minimal' ? 'rgba(255, 255, 255, 0.8)' : 
                settings.theme === 'neon' ? 'rgba(255, 0, 255, 0.2)' :
                settings.theme === 'matrix' ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 255, 255, 0.1)',
    border: `1px solid ${settings.theme === 'minimal' ? '#ccc' : themeColors.front.border}`,
    borderRadius: '6px',
    color: settings.theme === 'minimal' ? '#333' : '#fff',
    width: '100%',
    fontFamily: 'monospace',
  };

  const buttonStyle = {
    padding: '8px 16px',
    fontSize: '14px',
    background: isGenerating ? 
      (settings.theme === 'minimal' ? 'rgba(150, 150, 150, 0.5)' : 'rgba(100, 100, 100, 0.3)') :
      (settings.theme === 'minimal' ? 'rgba(0, 123, 255, 0.8)' : `rgba(${themeColors.front.color}, 0.3)`),
    border: `1px solid ${isGenerating ? 
      (settings.theme === 'minimal' ? '#999' : 'rgba(100, 100, 100, 0.5)') : 
      themeColors.front.border}`,
    borderRadius: '6px',
    color: isGenerating ? 
      (settings.theme === 'minimal' ? '#666' : 'rgba(255, 255, 255, 0.5)') : 
      themeColors.front.color,
    cursor: isGenerating ? 'not-allowed' : 'pointer',
    fontFamily: 'monospace',
    transition: 'all 0.3s',
    whiteSpace: 'nowrap' as const,
  };

  const controlGroupStyle = {
    marginBottom: '15px',
  };

  const labelStyleControl = {
    display: 'block',
    marginBottom: '5px',
    fontSize: '12px',
    fontWeight: 'bold',
    color: settings.theme === 'minimal' ? '#555' : themeColors.front.color,
  };

  const sliderStyle = {
    width: '100%',
    marginBottom: '10px',
  };

  const toggleButtonStyle = {
    position: 'absolute' as const,
    top: '20px',
    left: '20px',
    padding: '10px 15px',
    background: settings.theme === 'minimal' ? 'rgba(0, 123, 255, 0.8)' : `rgba(${themeColors.front.color}, 0.3)`,
    border: `1px solid ${themeColors.front.border}`,
    borderRadius: '8px',
    color: themeColors.front.color,
    cursor: 'pointer',
    fontFamily: 'monospace',
    fontSize: '12px',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s',
  };

  const exportCode = () => {
    const codeFiles = generateCodeFiles();
    const combinedCode = codeFiles.join('\n\n=== FILE SEPARATOR ===\n\n');
    
    const blob = new Blob([combinedCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `z-code-${settings.codeType}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div style={containerStyle}>
      <style>{`
        @keyframes rotate {
          from {
            transform: rotateX(${settings.rotationX}deg) rotateY(${settings.rotationY}deg);
          }
          to {
            transform: rotateX(${settings.rotationX}deg) rotateY(${settings.rotationY + 360}deg);
          }
        }
        
        input::placeholder {
          color: ${settings.theme === 'minimal' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(255, 255, 255, 0.4)'};
        }
        
        button:hover:not(:disabled) {
          background: ${isGenerating ? 
            (settings.theme === 'minimal' ? 'rgba(150, 150, 150, 0.5)' : 'rgba(100, 100, 100, 0.3)') :
            (settings.theme === 'minimal' ? 'rgba(0, 123, 255, 1)' : `rgba(${themeColors.front.color}, 0.5)`)} !important;
          ${settings.glowEffect ? `box-shadow: 0 0 15px ${themeColors.front.border};` : ''}
        }
        
        .settings-panel {
          transform: ${isSettingsOpen ? 'translateX(0)' : 'translateX(340px)'};
        }
        
        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          background: ${settings.theme === 'minimal' ? '#ddd' : 'rgba(255, 255, 255, 0.2)'};
          border-radius: 3px;
          outline: none;
        }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          background: ${themeColors.front.color};
          border-radius: 50%;
          cursor: pointer;
          ${settings.glowEffect ? `box-shadow: 0 0 10px ${themeColors.front.border};` : ''}
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: ${themeColors.front.color};
          border-radius: 50%;
          cursor: pointer;
          border: none;
          ${settings.glowEffect ? `box-shadow: 0 0 10px ${themeColors.front.border};` : ''}
        }
        
        select, input[type="checkbox"] {
          cursor: pointer;
        }
        
        select {
          width: 100%;
          padding: 6px;
          background: ${settings.theme === 'minimal' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.1)'};
          border: 1px solid ${themeColors.front.border};
          border-radius: 4px;
          color: ${settings.theme === 'minimal' ? '#333' : '#fff'};
          font-family: monospace;
          font-size: 12px;
        }
        
        input[type="checkbox"] {
          margin-right: 8px;
        }
      `}</style>
      
      <button 
        style={toggleButtonStyle}
        onClick={() => setIsSettingsOpen(!isSettingsOpen)}
      >
        {isSettingsOpen ? '◀ Hide' : '▶ Show'} Settings
      </button>
      
      <div style={{ ...settingsPanelStyle, transform: isSettingsOpen ? 'translateX(0)' : 'translateX(340px)' }} className="settings-panel">
        <h3 style={{ margin: '0 0 15px 0', color: themeColors.front.color, fontSize: '16px' }}>
          🎛️ Z-3D Controls
        </h3>
        
        <div style={inputContainerStyle}>
          <input
            type="text"
            placeholder="Enter prompt..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
            style={inputStyle}
            disabled={isGenerating}
          />
          <button 
            onClick={handleGenerate}
            style={buttonStyle}
            disabled={isGenerating}
          >
            {isGenerating ? '⏳ Generating...' : '🚀 Generate'}
          </button>
        </div>
        
        <div style={controlGroupStyle}>
          <label style={labelStyleControl}>🎨 Theme</label>
          <select 
            value={settings.theme}
            onChange={(e) => setSettings({...settings, theme: e.target.value as any})}
            style={inputStyle}
          >
            <option value="cyberpunk">🌃 Cyberpunk</option>
            <option value="minimal">⚪ Minimal</option>
            <option value="neon">💫 Neon</option>
            <option value="matrix">💚 Matrix</option>
          </select>
        </div>
        
        <div style={controlGroupStyle}>
          <label style={labelStyleControl}>💻 Code Type</label>
          <select 
            value={settings.codeType}
            onChange={(e) => setSettings({...settings, codeType: e.target.value as any})}
            style={inputStyle}
          >
            <option value="web">🌐 Web Dev</option>
            <option value="python">🐍 Python</option>
            <option value="javascript">🟨 JavaScript</option>
            <option value="typescript">💎 TypeScript</option>
          </select>
        </div>
        
        <div style={controlGroupStyle}>
          <label style={labelStyleControl}>⚡ Animation Speed: {settings.animationSpeed.toFixed(1)}x</label>
          <input 
            type="range" 
            min="0.1" 
            max="3" 
            step="0.1" 
            value={settings.animationSpeed}
            onChange={(e) => setSettings({...settings, animationSpeed: parseFloat(e.target.value)})}
            style={sliderStyle}
          />
        </div>
        
        <div style={controlGroupStyle}>
          <label style={labelStyleControl}>📐 Font Size: {settings.fontSize}px</label>
          <input 
            type="range" 
            min="6" 
            max="14" 
            step="1" 
            value={settings.fontSize}
            onChange={(e) => setSettings({...settings, fontSize: parseInt(e.target.value)})}
            style={sliderStyle}
          />
        </div>
        
        <div style={controlGroupStyle}>
          <label style={labelStyleControl}>⚡ Streaming Speed: {settings.streamingSpeed}ms</label>
          <input 
            type="range" 
            min="5" 
            max="50" 
            step="5" 
            value={settings.streamingSpeed}
            onChange={(e) => setSettings({...settings, streamingSpeed: parseInt(e.target.value)})}
            style={sliderStyle}
          />
        </div>
        
        <div style={controlGroupStyle}>
          <label style={labelStyleControl}>🔄 X Rotation: {settings.rotationX}°</label>
          <input 
            type="range" 
            min="-90" 
            max="90" 
            step="5" 
            value={settings.rotationX}
            onChange={(e) => setSettings({...settings, rotationX: parseInt(e.target.value)})}
            style={sliderStyle}
          />
        </div>
        
        <div style={controlGroupStyle}>
          <label style={labelStyleControl}>🔄 Y Rotation: {settings.rotationY}°</label>
          <input 
            type="range" 
            min="-180" 
            max="180" 
            step="5" 
            value={settings.rotationY}
            onChange={(e) => setSettings({...settings, rotationY: parseInt(e.target.value)})}
            style={sliderStyle}
          />
        </div>
        
        <div style={controlGroupStyle}>
          <label style={{...labelStyleControl, marginBottom: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap'}}>
            <input 
              type="checkbox" 
              checked={settings.autoRotate}
              onChange={(e) => setSettings({...settings, autoRotate: e.target.checked})}
            />
            🔄 Auto Rotate
          </label>
          <label style={{...labelStyleControl, marginBottom: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap'}}>
            <input 
              type="checkbox" 
              checked={settings.showLabels}
              onChange={(e) => setSettings({...settings, showLabels: e.target.checked})}
            />
            🏷️ Show Labels
          </label>
          <label style={{...labelStyleControl, marginBottom: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap'}}>
            <input 
              type="checkbox" 
              checked={settings.glowEffect}
              onChange={(e) => setSettings({...settings, glowEffect: e.target.checked})}
            />
            ✨ Glow Effect
          </label>
        </div>
        
        <div style={controlGroupStyle}>
          <button 
            onClick={exportCode}
            style={{...buttonStyle, width: '100%', marginBottom: '10px'}}
          >
            💾 Export Code
          </button>
          <button 
            onClick={() => {
              setSettings({
                animationSpeed: 1,
                rotationX: -15,
                rotationY: 30,
                autoRotate: true,
                fontSize: 8,
                streamingSpeed: 15,
                theme: 'cyberpunk',
                showLabels: true,
                glowEffect: true,
                codeType: 'web',
              });
            }}
            style={{...buttonStyle, width: '100%'}}
          >
            🔄 Reset Settings
          </button>
        </div>
      </div>
      
      <div style={cubeStyle}>
        {Object.entries(faceStyles).map(([faceKey, faceConfig], index) => (
          <div
            key={faceKey}
            style={{
              ...faceBaseStyle,
              transform: faceConfig.transform,
              color: faceConfig.color,
              background: faceConfig.bgColor,
              borderColor: faceConfig.borderColor,
              clipPath: faceConfig.clipPath,
            }}
          >
            {settings.showLabels && (
              <div style={{...labelStyle, color: faceConfig.color}}>
                {faceLabels[index]}
              </div>
            )}
            <p style={{...codeStyle, color: faceConfig.color}}>
              {faceTexts[index]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextZ;