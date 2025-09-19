import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import JsonRenderer from "./JsonRenderer";

export interface ApiResponse {
  status: number;
  statusText: string;
  data: any;
  headers: Record<string, string>;
  responseTime: number;
  size: string;
}

interface ResponsePanelProps {
  response: ApiResponse | null;
  isLoading?: boolean;
}

export default function ResponsePanel({ response, isLoading }: ResponsePanelProps) {
  const [activeTab, setActiveTab] = useState("pretty");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 bg-panel-bg border border-border rounded">
        <div className="text-center space-y-2">
          <div className="animate-spin w-8 h-8 border-2 border-get-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-sm text-muted-foreground">Sending request...</p>
        </div>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="flex items-center justify-center h-64 bg-panel-bg border border-border rounded">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto opacity-20">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <p className="text-sm text-muted-foreground">
            Enter a request above and click Send to see the response
          </p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return "text-status-success";
    if (status >= 400 && status < 500) return "text-status-error";
    if (status >= 500) return "text-status-error";
    return "text-status-warning";
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="bg-panel-bg border border-border rounded">
      {/* Response Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Status:</span>
            <Badge 
              variant="outline" 
              className={cn("font-mono", getStatusColor(response.status))}
            >
              {response.status} {response.statusText}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Time:</span>
            <span className="text-sm font-mono text-foreground">{response.responseTime}ms</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Size:</span>
            <span className="text-sm font-mono text-foreground">{response.size}</span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => copyToClipboard(JSON.stringify(response.data, null, 2))}
          className="text-muted-foreground hover:text-foreground"
        >
          <Copy className="w-4 h-4 mr-1" />
          Copy
        </Button>
      </div>

      {/* Response Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none px-4">
          <TabsTrigger value="pretty" className="data-[state=active]:bg-muted">
            Pretty
          </TabsTrigger>
          <TabsTrigger value="raw" className="data-[state=active]:bg-muted">
            Raw
          </TabsTrigger>
          <TabsTrigger value="headers" className="data-[state=active]:bg-muted">
            Headers ({Object.keys(response.headers).length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pretty" className="p-4">
          <JsonRenderer data={response.data} />
        </TabsContent>

        <TabsContent value="raw" className="p-4">
          <pre className="bg-input border border-border rounded p-4 overflow-auto text-sm font-mono text-foreground whitespace-pre-wrap">
            {JSON.stringify(response.data, null, 2)}
          </pre>
        </TabsContent>

        <TabsContent value="headers" className="p-4">
          <div className="space-y-2">
            {Object.entries(response.headers).map(([key, value]) => (
              <div key={key} className="flex items-start gap-4 py-2 border-b border-border last:border-b-0">
                <span className="font-mono text-sm text-json-key min-w-[200px]">{key}:</span>
                <span className="font-mono text-sm text-foreground flex-1 break-all">{value}</span>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}