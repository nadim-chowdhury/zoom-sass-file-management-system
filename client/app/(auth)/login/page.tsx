import { AuthForm } from "@/components/auth/AuthForm";
import { Cloud } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-muted/30">
      <div className="flex-1 hidden lg:flex flex-col justify-center items-center bg-primary text-primary-foreground p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 opacity-90" />
        <div className="absolute inset-0 bg-[url('/file.svg')] opacity-10 bg-repeat space-x-4" />
        
        <div className="relative z-10 max-w-lg text-center space-y-6">
           <div className="bg-white/10 p-4 rounded-2xl w-fit mx-auto backdrop-blur-md">
              <Cloud className="h-12 w-12 text-white" />
           </div>
           <h1 className="text-4xl font-bold tracking-tight">Manage your files with confidence</h1>
           <p className="text-lg text-blue-100">
             Join thousands of users who rely on SaaS Drive for secure, scalable, and efficient file management.
           </p>
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
        <AuthForm type="login" />
      </div>
    </div>
  );
}
