import { useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "./Navigation";
import RequestBuilder, { RequestConfig } from "./RequestBuilder";
import ResponsePanel, { ApiResponse } from "./ResponsePanel";
import { makeApiCall } from "@/utils/mockApi";

interface LayoutProps {
  children?: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selected, setSelected] = useState<{ url: string; method: "GET" | "POST" }>({ url: "", method: "GET" });
  const location = useLocation();

  // Determine initial request config based on current route
  const getInitialConfig = (): Partial<RequestConfig> => {
    const path = location.pathname;
    const method = path === "/contact" ? "POST" : "GET";
    let body = "";
    if (method === "POST" && path === "/contact") {
      body = JSON.stringify({
        name: "John Doe",
        email: "john@example.com",
        message: "Hi Jeet, I'd love to discuss a potential project with you."
      }, null, 2);
    }
    return {
      method: selected.method || method,
      url: selected.url || `https://portfolio.jeetmhatre.dev${path}`,
      body
    };
  };

  // Handler to update selected endpoint/method from Navigation
  const handleNavSelect = useCallback((url: string, method: "GET" | "POST") => {
    setSelected({ url, method });
  }, []);

  const handleSendRequest = async (config: RequestConfig) => {
    setIsLoading(true);
    setResponse(null);

    try {
      const result = await makeApiCall(
        config.method,
        config.url,
        config.headers,
        config.body
      );
      setResponse(result);
    } catch (error) {
      setResponse({
        status: 500,
        statusText: "Internal Server Error",
        data: { error: "Failed to process request" },
        headers: { "Content-Type": "application/json" },
        responseTime: 0,
        size: "0.1 KB"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
  <Navigation onSelect={handleNavSelect} />
      
      {/* Main content area */}
      <main className="flex-1 md:ml-64 flex flex-col">
        {/* Request Builder */}
        <div className="bg-card border-b border-border">
          <RequestBuilder
            initialConfig={getInitialConfig()}
            onSend={handleSendRequest}
            isLoading={isLoading}
            selected={selected}
            setSelected={setSelected}
            autoSendOnEnter={true}
            triggerSend={handleSendRequest}
          />
        </div>

        {/* Response Panel */}
        <div className="flex-1 p-2 md:p-4">
          <ResponsePanel response={response} isLoading={isLoading} />
        </div>

        {/* Custom content for specific routes */}
        {children}
      </main>
    </div>
  );
}