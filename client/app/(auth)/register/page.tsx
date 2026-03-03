import { AuthForm } from "@/components/auth/AuthForm";
import { FolderGit2 } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen bg-muted/30">
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
        <AuthForm type="register" />
      </div>
      <div className="flex-1 hidden lg:flex flex-col justify-center items-center bg-zinc-900 text-white p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-zinc-800 to-black opacity-90" />
        
        <div className="relative z-10 max-w-lg text-center space-y-6">
           <div className="bg-white/10 p-4 rounded-full w-fit mx-auto backdrop-blur-md">
              <FolderGit2 className="h-12 w-12 text-white" />
           </div>
           <h1 className="text-4xl font-bold tracking-tight">Start for free today</h1>
           <ul className="text-left space-y-4 text-lg text-zinc-300 mx-auto w-fit">
              <li className="flex gap-2">✓ 5GB Free Storage</li>
              <li className="flex gap-2">✓ Basic File Management</li>
              <li className="flex gap-2">✓ Secure Encryption</li>
           </ul>
        </div>
      </div>
    </div>
  );
}
