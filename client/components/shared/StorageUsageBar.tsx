"use client";

import { useAppSelector } from "@/store";
import { Progress } from "@/components/ui/progress";

export const StorageUsageBar = () => {
  const { user } = useAppSelector((state) => state.auth);
  
  if (!user || !user.subscriptions?.[0]) return null;
  
  const pkg = user.subscriptions[0].package;
  // This is a simplified usage bar based on what we have
  // In a real app, you'd fetch actual usage from an API
  const usage = 45; // Placeholder percentage

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-medium">
        <span>Storage Usage</span>
        <span>{usage}%</span>
      </div>
      <Progress value={usage} className="h-2" />
      <p className="text-[10px] text-gray-500">
        Active Plan: <span className="font-bold text-blue-600">{pkg.name}</span>
      </p>
    </div>
  );
};
