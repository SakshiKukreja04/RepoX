import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Eye } from "lucide-react";
import { toast } from "sonner";
import mermaid from "mermaid";

interface DiagramPreviewProps {
  mermaidCode: string;
  onClose: () => void;
}

const DiagramPreview = ({ mermaidCode, onClose }: DiagramPreviewProps) => {
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({ 
      startOnLoad: true,
      theme: 'default',
      securityLevel: 'loose',
    });

    if (diagramRef.current) {
      diagramRef.current.innerHTML = mermaidCode;
      mermaid.contentLoaded();
    }
  }, [mermaidCode]);

  const handleDownload = async () => {
    try {
      // For a real implementation, you'd convert the SVG to PNG/PDF
      // For now, we'll just copy the mermaid code
      const blob = new Blob([mermaidCode], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'architecture-diagram.mmd';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("Diagram code downloaded!");
    } catch (error) {
      toast.error("Failed to download diagram");
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Architecture Diagram</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" size="sm" onClick={onClose}>
              <Eye className="h-4 w-4 mr-2" />
              Close
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-background border border-border rounded-lg p-8 overflow-auto flex items-center justify-center min-h-[400px]">
          <div ref={diagramRef} className="mermaid" />
        </div>
      </CardContent>
    </Card>
  );
};

export default DiagramPreview;
