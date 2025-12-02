import { Badge } from "@/components/ui/badge";
import { Activity } from "lucide-react";

export const Header = () => {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Activity className="h-7 w-7 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">ACME</h1>
            </div>
          </div>
          <Badge variant="secondary" className="text-sm font-medium">
            Terapeuta
          </Badge>
        </div>
      </div>
    </header>
  );
};
