import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Send, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RequestConfig {
  method: "GET" | "POST";
  url: string;
  headers: Record<string, string>;
  params: Record<string, string>;
  body?: string;
}

interface RequestBuilderProps {
  initialConfig?: Partial<RequestConfig>;
  onSend: (config: RequestConfig) => Promise<void>;
  isLoading?: boolean;
  selected?: { url: string; method: "GET" | "POST" };
  setSelected?: (sel: { url: string; method: "GET" | "POST" }) => void;
  autoSendOnEnter?: boolean;
  triggerSend?: (config: RequestConfig) => void;
}

export default function RequestBuilder({ 
  initialConfig = {}, 
  onSend,
  isLoading = false,
  selected,
  setSelected,
  autoSendOnEnter = false,
  triggerSend
}: RequestBuilderProps) {
  const [method, setMethod] = useState<"GET" | "POST">(initialConfig.method || "GET");
  const [url, setUrl] = useState(initialConfig.url || "");
  const urlInputRef = useRef<HTMLInputElement>(null);
  const [headers, setHeaders] = useState(initialConfig.headers || { "Content-Type": "application/json" });
  const [params, setParams] = useState(initialConfig.params || {});
  const [body, setBody] = useState(initialConfig.body || "");

  const handleSend = async () => {
    const config: RequestConfig = {
      method,
      url,
      headers,
      params,
      ...(method === "POST" && { body })
    };
    await onSend(config);
  };

  // Update input fields when selected changes (from nav)
  useEffect(() => {
    if (selected && (selected.url !== url || selected.method !== method)) {
      setUrl(selected.url);
      setMethod(selected.method);
      // Focus the input for better UX
      urlInputRef.current?.focus();
    }
  }, [selected]);

  // Auto-send on Enter
  const handleUrlKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (autoSendOnEnter && e.key === "Enter" && url) {
      handleSend();
    }
  };

  const addHeader = () => {
    setHeaders({ ...headers, "": "" });
  };

  const updateHeader = (oldKey: string, newKey: string, value: string) => {
    const newHeaders = { ...headers };
    if (oldKey !== newKey) {
      delete newHeaders[oldKey];
    }
    newHeaders[newKey] = value;
    setHeaders(newHeaders);
  };

  const removeHeader = (key: string) => {
    const newHeaders = { ...headers };
    delete newHeaders[key];
    setHeaders(newHeaders);
  };

  const addParam = () => {
    setParams({ ...params, "": "" });
  };

  const updateParam = (oldKey: string, newKey: string, value: string) => {
    const newParams = { ...params };
    if (oldKey !== newKey) {
      delete newParams[oldKey];
    }
    newParams[newKey] = value;
    setParams(newParams);
  };

  const removeParam = (key: string) => {
    const newParams = { ...params };
    delete newParams[key];
    setParams(newParams);
  };

  return (
    <div className="space-y-4">
      {/* Request Builder Header */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-4 bg-panel-bg border-b border-border">
        <div className="flex items-center gap-2 flex-1">
          <Select value={method} onValueChange={(value: "GET" | "POST") => setMethod(value)}>
            <SelectTrigger className={cn(
              "w-20 font-medium",
              method === "GET" ? "text-get-primary border-get-primary" : "text-post-primary border-post-primary"
            )}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="GET" className="text-get-primary font-medium">GET</SelectItem>
              <SelectItem value="POST" className="text-post-primary font-medium">POST</SelectItem>
            </SelectContent>
          </Select>

          <Input
            ref={urlInputRef}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleUrlKeyDown}
            placeholder="Enter request URL"
            className="flex-1 bg-input border-border text-foreground font-mono text-sm"
          />
        </div>

        <Button
          onClick={handleSend}
          disabled={!url || isLoading}
          variant={method === "GET" ? "get" : "post"}
          className="font-medium px-6 sm:ml-2"
        >
          {isLoading ? (
            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Send
            </>
          )}
        </Button>
      </div>

      {/* Request Configuration Tabs */}
      <Tabs defaultValue="params" className="px-4">
        <TabsList className="bg-muted border-b border-border">
          <TabsTrigger value="params">Params</TabsTrigger>
          <TabsTrigger value="headers">Headers</TabsTrigger>
          {method === "POST" && <TabsTrigger value="body">Body</TabsTrigger>}
        </TabsList>

        <TabsContent value="params" className="space-y-2 py-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium text-foreground">Query Parameters</h3>
            <Button variant="outline" size="sm" onClick={addParam}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
          
          <div className="space-y-2">
            {Object.entries(params).map(([key, value], index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  value={key}
                  onChange={(e) => updateParam(key, e.target.value, value)}
                  placeholder="Key"
                  className="flex-1 bg-input border-border"
                />
                <Input
                  value={value}
                  onChange={(e) => updateParam(key, key, e.target.value)}
                  placeholder="Value"
                  className="flex-1 bg-input border-border"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeParam(key)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="headers" className="space-y-2 py-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium text-foreground">Headers</h3>
            <Button variant="outline" size="sm" onClick={addHeader}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
          
          <div className="space-y-2">
            {Object.entries(headers).map(([key, value], index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  value={key}
                  onChange={(e) => updateHeader(key, e.target.value, value)}
                  placeholder="Header"
                  className="flex-1 bg-input border-border"
                />
                <Input
                  value={value}
                  onChange={(e) => updateHeader(key, key, e.target.value)}
                  placeholder="Value"
                  className="flex-1 bg-input border-border"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeHeader(key)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        {method === "POST" && (
          <TabsContent value="body" className="py-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-foreground">Request Body</h3>
              <Textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Thank you for reaching out! Please provide your message here."
                className="min-h-[200px] bg-input border-border font-mono text-sm"
              />
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}