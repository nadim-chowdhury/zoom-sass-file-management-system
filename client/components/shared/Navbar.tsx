"use client";

import { useAppSelector } from "@/store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export const Navbar = () => {
  const { user } = useAppSelector((state) => state.auth);

  if (!user) return null;

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-gray-800">Welcome, {user.name}</h2>
        <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200 uppercase">
          {user.role}
        </Badge>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-gray-900">{user.email}</p>
        </div>
        <Avatar>
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};
