import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface JsonRendererProps {
  data: any;
  level?: number;
  isLast?: boolean;
}

interface CollapsibleObjectProps {
  data: Record<string, any>;
  level: number;
  isLast: boolean;
}

interface CollapsibleArrayProps {
  data: any[];
  level: number;
  isLast: boolean;
}

function CollapsibleObject({ data, level, isLast }: CollapsibleObjectProps) {
  const [isCollapsed, setIsCollapsed] = useState(level > 2);
  const keys = Object.keys(data);
  const indent = "  ".repeat(level);

  if (keys.length === 0) {
    return (
      <span className="text-muted-foreground">
        {"{}"}{!isLast && ","}
      </span>
    );
  }

  return (
    <div>
      <span 
        className="inline-flex items-center cursor-pointer hover:bg-hover-bg rounded px-1 -mx-1"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? (
          <ChevronRight className="w-3 h-3 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-3 h-3 text-muted-foreground" />
        )}
        <span className="text-muted-foreground ml-1">
          {"{"}
          {isCollapsed && (
            <span className="text-xs text-muted-foreground ml-1">
              {keys.length} {keys.length === 1 ? "item" : "items"}
            </span>
          )}
          {isCollapsed && <span className="text-muted-foreground">{"}"}</span>}
        </span>
      </span>
      
      {!isCollapsed && (
        <>
          <div className="ml-4">
            {keys.map((key, index) => (
              <div key={key} className="flex">
                <span className="text-json-key font-mono">"{key}"</span>
                <span className="text-muted-foreground mr-2">:</span>
                <JsonRenderer 
                  data={data[key]} 
                  level={level + 1} 
                  isLast={index === keys.length - 1}
                />
              </div>
            ))}
          </div>
          <span className="text-muted-foreground">
            {"}"}{!isLast && ","}
          </span>
        </>
      )}
      {isCollapsed && !isLast && <span className="text-muted-foreground">,</span>}
    </div>
  );
}

function CollapsibleArray({ data, level, isLast }: CollapsibleArrayProps) {
  const [isCollapsed, setIsCollapsed] = useState(level > 2);

  if (data.length === 0) {
    return (
      <span className="text-muted-foreground">
        {"[]"}{!isLast && ","}
      </span>
    );
  }

  return (
    <div>
      <span 
        className="inline-flex items-center cursor-pointer hover:bg-hover-bg rounded px-1 -mx-1"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? (
          <ChevronRight className="w-3 h-3 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-3 h-3 text-muted-foreground" />
        )}
        <span className="text-muted-foreground ml-1">
          {"["}
          {isCollapsed && (
            <span className="text-xs text-muted-foreground ml-1">
              {data.length} {data.length === 1 ? "item" : "items"}
            </span>
          )}
          {isCollapsed && <span className="text-muted-foreground">{"]"}</span>}
        </span>
      </span>
      
      {!isCollapsed && (
        <>
          <div className="ml-4">
            {data.map((item, index) => (
              <div key={index} className="flex">
                <JsonRenderer 
                  data={item} 
                  level={level + 1} 
                  isLast={index === data.length - 1}
                />
              </div>
            ))}
          </div>
          <span className="text-muted-foreground">
            {"]"}{!isLast && ","}
          </span>
        </>
      )}
      {isCollapsed && !isLast && <span className="text-muted-foreground">,</span>}
    </div>
  );
}

export default function JsonRenderer({ data, level = 0, isLast = true }: JsonRendererProps) {

  if (data === null) {
    return <span className="json-null">null{!isLast && ","}</span>;
  }

  if (typeof data === "boolean") {
    return <span className="json-boolean">{data.toString()}{!isLast && ","}</span>;
  }

  if (typeof data === "number") {
    return <span className="json-number">{data}{!isLast && ","}</span>;
  }

  if (typeof data === "string") {
    // Regex to match URLs (http, https, www) and email addresses
    const urlRegex = /((https?:\/\/)[\w\-._~:/?#[\]@!$&'()*+,;=%]+|www\.[\w\-._~:/?#[\]@!$&'()*+,;=%]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi;
    const matches = [...data.matchAll(urlRegex)];
    if (matches.length > 0) {
      const elements = [];
      let lastIndex = 0;
      matches.forEach((match, i) => {
        const value = match[0];
        const start = match.index || 0;
        // Add text before the match
        if (start > lastIndex) {
          elements.push(<span key={`text-${i}`}>{data.slice(lastIndex, start)}</span>);
        }
        let href = value;
        if (value.match(/^www\./)) {
          href = `https://${value}`;
        } else if (value.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
          href = `mailto:${value}`;
        }
        elements.push(
          <a
            key={`url-${i}`}
            href={href}
            target={href.startsWith('mailto:') ? undefined : "_blank"}
            rel={href.startsWith('mailto:') ? undefined : "noopener noreferrer"}
            className="text-blue-600 underline break-all hover:text-blue-800"
          >
            {value}
          </a>
        );
        lastIndex = start + value.length;
      });
      // Add any remaining text after the last match
      if (lastIndex < data.length) {
        elements.push(<span key={`text-end`}>{data.slice(lastIndex)}</span>);
      }
      return (
        <span className="json-string">
          "
          {elements}
          "{!isLast && ","}
        </span>
      );
    }
    return <span className="json-string">"{data}"{!isLast && ","}</span>;
  }

  if (Array.isArray(data)) {
    return <CollapsibleArray data={data} level={level} isLast={isLast} />;
  }

  if (typeof data === "object") {
    return <CollapsibleObject data={data} level={level} isLast={isLast} />;
  }

  return <span className="text-muted-foreground">{String(data)}{!isLast && ","}</span>;
}