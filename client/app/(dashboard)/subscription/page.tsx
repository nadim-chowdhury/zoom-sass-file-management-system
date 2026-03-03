"use client";

import { useGetPackagesQuery, useUpdateSubscriptionMutation, useGetSubscriptionHistoryQuery } from "@/services/packageApi";
import { useAppSelector } from "@/store";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function SubscriptionPage() {
  const { user } = useAppSelector((state) => state.auth);
  const { data: packagesData, isLoading: isPkgsLoading } = useGetPackagesQuery();
  const { data: historyData } = useGetSubscriptionHistoryQuery();
  const [updateSubscription, { isLoading: isSubscribing }] = useUpdateSubscriptionMutation();

  const handleSubscribe = async (packageId: string) => {
    try {
      await updateSubscription({ packageId }).unwrap();
      toast.success("Subscription updated successfully");
      window.location.reload(); // Refresh to update user state
    } catch (err: any) {
      toast.error(err.data?.message || "Failed to update subscription");
    }
  };

  if (isPkgsLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  const activePkgName = user?.subscriptions?.[0]?.package?.name;

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Subscription Plans</h1>
        <p className="text-gray-500">Choose the plan that fits your storage needs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {packagesData?.data.map((pkg: any) => {
          const isCurrent = pkg.name === activePkgName;
          return (
            <Card key={pkg.id} className={isCurrent ? "border-blue-500 ring-1 ring-blue-500" : ""}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  {isCurrent && <Badge className="bg-blue-500">Active</Badge>}
                </div>
                <CardDescription>
                  {pkg.maxFolders} folders • {pkg.maxNestingLevel} levels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>{pkg.totalFileLimit} total files</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>{pkg.maxFileSizeMB} MB max file size</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-500" />
                    <span>{pkg.filesPerFolder} files per folder</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  variant={isCurrent ? "outline" : "default"}
                  disabled={isCurrent || isSubscribing}
                  onClick={() => handleSubscribe(pkg.id)}
                >
                  {isCurrent ? "Current Plan" : "Upgrade"}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Subscription History</h2>
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 font-semibold">Package</th>
                <th className="px-6 py-3 font-semibold">Start Date</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {historyData?.data.map((h: any) => (
                <tr key={h.id}>
                  <td className="px-6 py-4">{h.package.name}</td>
                  <td className="px-6 py-4">{new Date(h.startDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    {h.isActive ? (
                      <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200">Active</Badge>
                    ) : (
                      <Badge variant="outline" className="text-gray-500 bg-gray-50 border-gray-200">Expired</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
