import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoginModal from "@/components/LoginModal";
import { Button } from "@/components/ui/button";
import { Github, FileText, GitBranch, Zap, Sparkles, Download } from "lucide-react";
import { User } from "@/api/mockApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import mermaid from "mermaid";

interface IndexProps {
  onLogin: (user: User) => void;
}

const Index = ({ onLogin }: IndexProps) => {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'default',
      securityLevel: 'loose',
    });
    // Trigger processing of any .mermaid nodes present on the page
    mermaid.contentLoaded();
  }, []);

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
        <section className="relative overflow-hidden">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_-10%_-20%,#2774AE33_0%,transparent_50%),linear-gradient(135deg,#0B2B57_0%,#002E5D_40%,#001C36_100%)]" />
          {/* Animated orbs */}
          <div className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl animate-float" />
          <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-float [animation-delay:2s]" />

          <div className="container mx-auto px-4 py-20 md:py-28 relative">
            <div className="max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Automated Documentation,
              <br />
              <span className="bg-gradient-to-r from-primary to-fuchsia-500 bg-clip-text text-transparent">
                Built for Developers
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Create comprehensive READMEs and diagrams with AI. Export instantly in the formats you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" variant="glow" onClick={() => setShowLogin(true)} className="text-lg px-8">
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                <Github className="mr-2 h-5 w-5" />
                View on GitHub
              </Button>
            </div>
            </div>
          </div>
        </section>

        {/* Features Section - 2x2 Cards */}
        <section className="bg-muted/30 py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
              {/* AI-Powered Generation */}
              <Card className="bg-background border border-border/60 transition-transform hover:-translate-y-0.5 hover:shadow-lg/10">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/15 rounded-xl flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>AI-Powered Generation</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Automatically creates comprehensive READMEs, code summaries, and changelogs using advanced AI.
                  </p>
                </CardContent>
              </Card>

              {/* Mermaid Diagrams */}
              <Card className="bg-background border border-border/60 transition-transform hover:-translate-y-0.5 hover:shadow-lg/10">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/15 rounded-xl flex items-center justify-center">
                      <GitBranch className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Mermaid Diagrams</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Generate beautiful, exportable diagrams using Mermaid.js — a feature rare in current tools.
                  </p>
                </CardContent>
              </Card>

              {/* Real-Time Updates */}
              <Card className="bg-background border border-border/60 transition-transform hover:-translate-y-0.5 hover:shadow-lg/10">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/15 rounded-xl flex items-center justify-center">
                      <Zap className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Real-Time Updates</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Documentation updates automatically with every repository change, ensuring consistency.
                  </p>
                </CardContent>
              </Card>

              {/* Multiple Export Formats */}
              <Card className="bg-background border border-border/60 transition-transform hover:-translate-y-0.5 hover:shadow-lg/10">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/15 rounded-xl flex items-center justify-center">
                      <Download className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>Multiple Export Formats</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Export documentation in PDF and Markdown formats for maximum flexibility.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Removed previous What it does section in favor of the 2x2 features */}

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
