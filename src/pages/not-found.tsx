import { AlertCircle } from "lucide-react";
  export default function NotFound() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="max-w-md w-full mx-4 bg-card rounded-xl p-6 border border-white/10">
          <div className="flex gap-2 mb-4">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <h1 className="text-2xl font-bold">404 Page Not Found</h1>
          </div>
          <p className="text-sm text-muted-foreground">The page you are looking for does not exist.</p>
        </div>
      </div>
    );
  }