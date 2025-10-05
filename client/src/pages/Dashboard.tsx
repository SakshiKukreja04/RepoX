import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RepoConnectCard from "@/components/RepoConnectCard";
import ActionCard from "@/components/ActionCard";
import ReadmePreview from "@/components/ReadmePreview";
import DiagramPreview from "@/components/DiagramPreview";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, GitBranch, Calendar, Code } from "lucide-react";
import { toast } from "sonner";
import { Repository, mockGenerateReadme, mockGenerateDiagram } from "@/api/mockApi";

interface DashboardProps {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  onLogout: () => void;
}

const Dashboard = ({ user, onLogout }: DashboardProps) => {
  const navigate = useNavigate();
  const [repository, setRepository] = useState<Repository | null>(null);
  const [readmeContent, setReadmeContent] = useState<string | null>(null);
  const [diagramCode, setDiagramCode] = useState<string | null>(null);
  const [loadingReadme, setLoadingReadme] = useState(false);
  const [loadingDiagram, setLoadingDiagram] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const handleRepoConnect = (repo: Repository) => {
    setRepository(repo);
    setReadmeContent(null);
    setDiagramCode(null);
  };

  const handleGenerateReadme = async () => {
    if (!repository) return;
    
    setLoadingReadme(true);
    try {
      const result = await mockGenerateReadme(repository.id);
      setReadmeContent(result.markdown);
      toast.success("README generated successfully!");
    } catch (error) {
      toast.error("Failed to generate README");
    } finally {
      setLoadingReadme(false);
    }
  };

  const handleGenerateDiagram = async () => {
    if (!repository) return;
    
    setLoadingDiagram(true);
    try {
      const result = await mockGenerateDiagram(repository.id);
      setDiagramCode(result.mermaidCode);
      toast.success("Diagram generated successfully!");
    } catch (error) {
      toast.error("Failed to generate diagram");
    } finally {
      setLoadingDiagram(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header user={user} onLogout={handleLogout} />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
          <p className="text-muted-foreground">
            Connect your repository to generate documentation
          </p>
        </div>

        {!repository ? (
          <div className="max-w-2xl mx-auto">
            <RepoConnectCard onConnect={handleRepoConnect} />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Repository Info */}
            <Card>
              <CardHeader>
                <CardTitle>Connected Repository</CardTitle>
                <CardDescription>Your repository details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{repository.name}</p>
                      <p className="text-xs text-muted-foreground">Repository</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{repository.description}</p>
                      <p className="text-xs text-muted-foreground">Description</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Code className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{repository.language}</p>
                      <p className="text-xs text-muted-foreground">Primary Language</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{repository.lastCommit}</p>
                      <p className="text-xs text-muted-foreground">Last Commit</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Cards */}
            {!readmeContent && !diagramCode && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Generate Documentation</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ActionCard
                    title="Generate README"
                    description="Create a comprehensive README file with AI"
                    icon={FileText}
                    onGenerate={handleGenerateReadme}
                    loading={loadingReadme}
                  />
                  <ActionCard
                    title="Generate Architecture Diagram"
                    description="Visualize your project structure"
                    icon={GitBranch}
                    onGenerate={handleGenerateDiagram}
                    loading={loadingDiagram}
                  />
                </div>
              </div>
            )}

            {/* Preview Sections */}
            {readmeContent && (
              <ReadmePreview 
                content={readmeContent} 
                onClose={() => setReadmeContent(null)} 
              />
            )}

            {diagramCode && (
              <DiagramPreview 
                mermaidCode={diagramCode} 
                onClose={() => setDiagramCode(null)} 
              />
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
