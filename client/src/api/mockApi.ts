// Mock API for RepoX - simulates backend calls

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  token: string;
}

export interface Repository {
  id: string;
  name: string;
  description: string;
  language: string;
  lastCommit: string;
  url: string;
}

export interface ReadmeContent {
  title: string;
  content: string;
  markdown: string;
}

export interface DiagramContent {
  type: string;
  mermaidCode: string;
}

// Mock login
export const mockLogin = async (email: string, password: string): Promise<User> => {
  await delay(800);
  
  if (email && password) {
    return {
      id: '1',
      name: 'John Developer',
      email: email,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      token: 'mock-jwt-token-' + Date.now()
    };
  }
  
  throw new Error('Invalid credentials');
};

// Mock signup
export const mockSignup = async (name: string, email: string, password: string): Promise<User> => {
  await delay(1000);
  
  return {
    id: '1',
    name: name,
    email: email,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
    token: 'mock-jwt-token-' + Date.now()
  };
};

// Mock GitHub OAuth
export const mockGithubAuth = async (): Promise<User> => {
  await delay(1200);
  
  return {
    id: '1',
    name: 'John Developer',
    email: 'john@github.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=GitHub',
    token: 'mock-github-token-' + Date.now()
  };
};

// Mock connect repository
export const mockConnectRepo = async (repoUrl: string): Promise<Repository> => {
  await delay(2000);
  
  const repoName = repoUrl.split('/').pop() || 'sample-repo';
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    name: repoName,
    description: 'A powerful and efficient application built with modern technologies',
    language: 'TypeScript',
    lastCommit: new Date().toISOString().split('T')[0],
    url: repoUrl
  };
};

// Mock generate README
export const mockGenerateReadme = async (repoId: string): Promise<ReadmeContent> => {
  await delay(3000);
  
  const markdown = `# Project Name

## Overview
This is an AI-generated README for your project. It provides comprehensive documentation about the project structure, setup, and usage.

## Features
- 🚀 Modern architecture
- 💡 Easy to use
- 🔧 Highly configurable
- 📦 Well documented

## Installation

\`\`\`bash
npm install
npm run dev
\`\`\`

## Usage

\`\`\`javascript
import { MyComponent } from './components';

function App() {
  return <MyComponent />;
}
\`\`\`

## Configuration
Edit the \`config.json\` file to customize settings:

\`\`\`json
{
  "port": 3000,
  "environment": "development"
}
\`\`\`

## Contributing
Pull requests are welcome. For major changes, please open an issue first.

## License
MIT © 2025`;

  return {
    title: 'Generated README',
    content: 'AI-generated documentation for your repository',
    markdown: markdown
  };
};

// Mock generate architecture diagram
export const mockGenerateDiagram = async (repoId: string): Promise<DiagramContent> => {
  await delay(2500);
  
  const mermaidCode = `graph TD
    A[User Interface] --> B[API Layer]
    B --> C[Business Logic]
    C --> D[Database]
    B --> E[External Services]
    C --> F[Cache Layer]
    F --> D
    
    style A fill:#3B82F6,stroke:#2563EB,color:#fff
    style B fill:#10B981,stroke:#059669,color:#fff
    style C fill:#F59E0B,stroke:#D97706,color:#fff
    style D fill:#EF4444,stroke:#DC2626,color:#fff
    style E fill:#8B5CF6,stroke:#7C3AED,color:#fff
    style F fill:#EC4899,stroke:#DB2777,color:#fff`;

  return {
    type: 'mermaid',
    mermaidCode: mermaidCode
  };
};
