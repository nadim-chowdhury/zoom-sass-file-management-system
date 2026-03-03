"use client";

import { useGetAdminStatsQuery, useGetPackagesQuery } from "@/services/packageApi";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, Folder, File, ShieldCheck, Plus, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

export default function AdminDashboard() {
  const { data: stats, isLoading: isStatsLoading } = useGetAdminStatsQuery();
  const { data: pkgs, isLoading: isPkgsLoading } = useGetPackagesQuery();

  if (isStatsLoading || isPkgsLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  const statCards = [
    { label: "Total Users", value: stats?.data.users || 0, icon: Users, color: "text-blue-500" },
    { label: "Total Folders", value: stats?.data.folders || 0, icon: Folder, color: "text-green-500" },
    { label: "Total Files", value: stats?.data.files || 0, icon: File, color: "text-purple-500" },
    { label: "Subscription Tiers", value: pkgs?.data.length || 0, icon: Package, color: "text-orange-500" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
          <p className="text-gray-500">Global system statistics and package management.</p>
        </div>
        <Link href="/admin/packages">
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus size={18} /> Manage Packages
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Active Subscription Tiers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pkgs?.data.map((pkg: any) => (
                <div key={pkg.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="text-blue-500" />
                    <div>
                      <p className="font-semibold uppercase">{pkg.name}</p>
                      <p className="text-xs text-gray-500">Max folders: {pkg.maxFolders}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{pkg.totalFileLimit} files</p>
                    <p className="text-xs text-gray-400">{pkg.maxFileSizeMB} MB limit</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-600 text-white border-none shadow-xl">
          <CardHeader>
            <CardTitle>Welcome Admin</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-blue-50 text-sm">
              From this dashboard, you can monitor global storage usage and manage subscription tiers. 
              Changes to packages will apply to new user activities immediately.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-blue-500/50 p-4 rounded-lg">
                <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Status</p>
                <p className="text-lg font-bold">System Online</p>
              </div>
              <div className="bg-blue-500/50 p-4 rounded-lg">
                <p className="text-xs text-blue-100 uppercase tracking-wider mb-1">Maintenance</p>
                <p className="text-lg font-bold">None Planned</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
