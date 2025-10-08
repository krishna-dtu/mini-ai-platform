import { ToolInfo } from '@/types/chat';
import { 
  Cloud, 
  Calculator, 
  Image, 
  Database, 
  FileText,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

interface ToolCallCardProps {
  tool: ToolInfo;
}

const toolIcons: Record<string, any> = {
  'weather': Cloud,
  'calculator': Calculator,
  'image_generator': Image,
  'database_query': Database,
  'file_operations': FileText,
};

const statusConfig = {
  pending: {
    icon: Clock,
    className: 'bg-warning/10 border-warning text-warning',
    iconClassName: 'text-warning',
  },
  running: {
    icon: Loader2,
    className: 'bg-info/10 border-info text-info animate-pulse-glow',
    iconClassName: 'text-info animate-spin',
  },
  completed: {
    icon: CheckCircle2,
    className: 'bg-success/10 border-success text-success',
    iconClassName: 'text-success',
  },
  failed: {
    icon: XCircle,
    className: 'bg-destructive/10 border-destructive text-destructive',
    iconClassName: 'text-destructive',
  },
};

export function ToolCallCard({ tool }: ToolCallCardProps) {
  const ToolIcon = toolIcons[tool.name] || FileText;
  const statusInfo = statusConfig[tool.status];
  const StatusIcon = statusInfo.icon;

  return (
    <div 
      className={`rounded-xl border-2 p-4 transition-all duration-300 ${statusInfo.className}`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <ToolIcon className="w-5 h-5" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-sm capitalize">
              {tool.name.replace('_', ' ')}
            </h4>
            <div className="flex items-center gap-1">
              <StatusIcon className={`w-4 h-4 ${statusInfo.iconClassName}`} />
              <span className="text-xs font-medium capitalize">{tool.status}</span>
            </div>
          </div>

          {tool.args && (
            <div className="text-xs opacity-75 mb-2">
              <pre className="font-mono bg-background/20 rounded px-2 py-1 overflow-x-auto">
                {JSON.stringify(tool.args, null, 2)}
              </pre>
            </div>
          )}

          {tool.result && tool.status === 'completed' && (
            <div className="mt-2 text-xs">
              <div className="bg-background/20 rounded px-2 py-1">
                {typeof tool.result === 'string' ? (
                  <p>{tool.result}</p>
                ) : (
                  <pre className="font-mono overflow-x-auto">
                    {JSON.stringify(tool.result, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
