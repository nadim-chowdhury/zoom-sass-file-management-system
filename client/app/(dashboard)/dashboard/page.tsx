"use client";

import { useAppSelector } from "@/store";
import { useGetFoldersQuery } from "@/services/folderApi";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Folder, File, ShieldCheck, Zap } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const { user } = useAppSelector((state) => state.auth);
  const { data: rootFolders, isLoading } = useGetFoldersQuery();

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  const stats = [
    { label: "Total Folders", value: rootFolders?.data.length || 0, icon: Folder, color: "text-blue-500" },
    { label: "Active Plan", value: user?.subscriptions?.[0]?.package?.name || "None", icon: ShieldCheck, color: "text-green-500" },
    { label: "Storage Limit", value: `${user?.subscriptions?.[0]?.package?.totalFileLimit || 0} Files`, icon: Zap, color: "text-yellow-500" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-500">Overview of your storage and subscription.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">{stat.label}</CardTitle>
              <stat.icon className={stat.color} size={20} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Welcome to SaaS Drive</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            You are currently on the <span className="font-bold">{user?.subscriptions?.[0]?.package?.name}</span> plan. 
            You can create up to <span className="font-bold">{user?.subscriptions?.[0]?.package?.maxFolders}</span> folders 
            with a maximum nesting depth of <span className="font-bold">{user?.subscriptions?.[0]?.package?.maxNestingLevel}</span>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
