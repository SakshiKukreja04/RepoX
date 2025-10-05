import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoginModal from "@/components/LoginModal";
import { Button } from "@/components/ui/button";
import { Github, FileText, GitBranch, Zap } from "lucide-react";
import { User } from "@/api/mockApi";

interface IndexProps {
  onLogin: (user: User) => void;
}

const Index = ({ onLogin }: IndexProps) => {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);

  const handleLoginSuccess = (user: User) => {
    // Store user in sessionStorage and update App state
    sessionStorage.setItem('user', JSON.stringify(user));
    onLogin(user);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onLogin={() => setShowLogin(true)} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-block">
              <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Zap className="h-4 w-4" />
                AI-Powered Documentation
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Automatically generate professional documentation for your{" "}
              <span className="text-primary">GitHub repositories</span> using AI
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect your repo → Generate README or Architecture Diagram → Export or View instantly
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" onClick={() => setShowLogin(true)} className="text-lg px-8">
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                <Github className="mr-2 h-5 w-5" />
                View on GitHub
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-muted/50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">
                How it works
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-background p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Github className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Connect Repository</h3>
                  <p className="text-muted-foreground">
                    Link your GitHub repository in seconds with our simple connection flow
                  </p>
                </div>

                <div className="bg-background p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">AI Generation</h3>
                  <p className="text-muted-foreground">
                    Our AI analyzes your code and generates professional documentation automatically
                  </p>
                </div>

                <div className="bg-background p-6 rounded-lg border border-border hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Export & Share</h3>
                  <p className="text-muted-foreground">
                    Download your README or architecture diagrams in multiple formats
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to improve your documentation?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join developers who are saving hours on documentation with RepoX
            </p>
            <Button size="lg" onClick={() => setShowLogin(true)} className="text-lg px-8">
              Get Started for Free
            </Button>
          </div>
        </section>
      </main>

      <Footer />
      
      <LoginModal 
        open={showLogin} 
        onClose={() => setShowLogin(false)}
        onSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default Index;
