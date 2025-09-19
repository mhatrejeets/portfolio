import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <h1 className="text-6xl font-heading text-get-primary">404</h1>
          <h2 className="text-2xl font-heading text-foreground">Endpoint Not Found</h2>
        </div>
        
        <div className="bg-panel-bg border border-border rounded-lg p-6 max-w-md">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-post-primary font-mono">GET</span>
              <span className="text-muted-foreground font-mono">{location.pathname}</span>
            </div>
            
            <div className="text-left space-y-1">
              <p className="text-sm text-muted-foreground">Response:</p>
              <pre className="bg-input border border-border rounded p-3 text-xs font-mono text-foreground overflow-auto">
{JSON.stringify({
  error: "Endpoint not found",
  status: 404,
  message: "The requested API endpoint does not exist"
}, null, 2)}
              </pre>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <p className="text-muted-foreground">Try one of these endpoints instead:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <a href="/" className="text-get-primary hover:text-get-secondary text-sm font-mono">GET /</a>
            <a href="/about" className="text-get-primary hover:text-get-secondary text-sm font-mono">GET /about</a>
            <a href="/projects" className="text-get-primary hover:text-get-secondary text-sm font-mono">GET /projects</a>
            <a href="/help" className="text-get-primary hover:text-get-secondary text-sm font-mono">GET /help</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
