import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

interface HeaderProps {
  user?: {
    name: string;
    avatar: string;
  };
  onLogin?: () => void;
  onLogout?: () => void;
}

const Header = ({ user, onLogin, onLogout }: HeaderProps) => {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Github className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold">RepoX</h1>
        </div>
        
        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-8 h-8 rounded-full border-2 border-primary"
              />
              <span className="text-sm font-medium hidden sm:inline">{user.name}</span>
            </div>
            <Button variant="outline" size="sm" onClick={onLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <Button onClick={onLogin} size="sm">
            Login
          </Button>
        )}
      </div>
    </header>
  );
};

export default Header;
