import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { mockConnectRepo, Repository } from "@/api/mockApi";

interface RepoConnectCardProps {
  onConnect: (repo: Repository) => void;
}

const RepoConnectCard = ({ onConnect }: RepoConnectCardProps) => {
  const [repoUrl, setRepoUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    if (!repoUrl.trim()) {
      toast.error("Please enter a repository URL");
      return;
    }

    setLoading(true);
    try {
      const repo = await mockConnectRepo(repoUrl);
      toast.success("Repository connected successfully!");
      onConnect(repo);
    } catch (error) {
      toast.error("Failed to connect repository");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Github className="h-5 w-5" />
          Connect a GitHub Repository
        </CardTitle>
        <CardDescription>
          Enter your GitHub repository URL to get started
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            placeholder="https://github.com/username/repository"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            className="flex-1"
          />
          <Button variant="glow" onClick={handleConnect} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Connect
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RepoConnectCard;
