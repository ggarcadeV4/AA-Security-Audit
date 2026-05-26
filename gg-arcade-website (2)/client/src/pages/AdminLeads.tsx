import { useState } from "react";
import { trpc } from "@/lib/trpc";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Flame, Zap, Snowflake, Mail, Phone, Calendar, TrendingUp, Users, Activity } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminLeads() {
  const [tierFilter, setTierFilter] = useState<'hot' | 'warm' | 'cold' | 'all'>('all');
  
  const { data: stats, isLoading: statsLoading } = trpc.leads.getStats.useQuery();
  const { data: leads, isLoading: leadsLoading } = trpc.leads.getAll.useQuery({
    tier: tierFilter === 'all' ? undefined : tierFilter,
    limit: 100,
  });

  const getTierBadge = (tier: string, score: number) => {
    if (tier === 'hot') {
      return (
        <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
          <Flame className="w-3 h-3 mr-1" />
          Hot ({score} pts)
        </Badge>
      );
    } else if (tier === 'warm') {
      return (
        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
          <Zap className="w-3 h-3 mr-1" />
          Warm ({score} pts)
        </Badge>
      );
    } else {
      return (
        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
          <Snowflake className="w-3 h-3 mr-1" />
          Cold ({score} pts)
        </Badge>
      );
    }
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Lead Scoring Dashboard</h1>
          <p className="text-gray-400">
            Track and prioritize customer engagement based on their actions
          </p>
        </div>

        {/* Stats Cards */}
        {statsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <Card key={i} className="bg-gray-800/50 border-gray-700">
                <CardHeader className="pb-2">
                  <Skeleton className="h-4 w-20 bg-gray-700" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 bg-gray-700" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : stats ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader className="pb-2">
                <CardDescription className="text-gray-400 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Total Leads
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.totalLeads}</div>
              </CardContent>
            </Card>

            <Card className="bg-red-900/20 border-red-500/30">
              <CardHeader className="pb-2">
                <CardDescription className="text-red-400 flex items-center gap-2">
                  <Flame className="w-4 h-4" />
                  Hot Leads
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-400">{stats.hotLeads}</div>
                <p className="text-sm text-gray-400 mt-1">75+ points</p>
              </CardContent>
            </Card>

            <Card className="bg-orange-900/20 border-orange-500/30">
              <CardHeader className="pb-2">
                <CardDescription className="text-orange-400 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Warm Leads
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-400">{stats.warmLeads}</div>
                <p className="text-sm text-gray-400 mt-1">30-74 points</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader className="pb-2">
                <CardDescription className="text-gray-400 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Recent Activity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.recentActivities}</div>
                <p className="text-sm text-gray-400 mt-1">Last 24 hours</p>
              </CardContent>
            </Card>
          </div>
        ) : null}

        {/* Leads Table */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white">All Leads</CardTitle>
                <CardDescription className="text-gray-400">
                  Sorted by score (highest first)
                </CardDescription>
              </div>
              
              <Select value={tierFilter} onValueChange={(value: any) => setTierFilter(value)}>
                <SelectTrigger className="w-[180px] bg-gray-700 border-gray-600">
                  <SelectValue placeholder="Filter by tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tiers</SelectItem>
                  <SelectItem value="hot">🔥 Hot Leads</SelectItem>
                  <SelectItem value="warm">⚡ Warm Leads</SelectItem>
                  <SelectItem value="cold">💤 Cold Leads</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {leadsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <Skeleton key={i} className="h-12 w-full bg-gray-700" />
                ))}
              </div>
            ) : leads && leads.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-300">Name</TableHead>
                      <TableHead className="text-gray-300">Email</TableHead>
                      <TableHead className="text-gray-300">Score & Tier</TableHead>
                      <TableHead className="text-gray-300">Last Activity</TableHead>
                      <TableHead className="text-gray-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((lead) => (
                      <TableRow key={lead.id} className="border-gray-700">
                        <TableCell className="font-medium text-white">
                          {lead.name || 'Anonymous'}
                        </TableCell>
                        <TableCell className="text-gray-300">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-500" />
                            {lead.email}
                          </div>
                        </TableCell>
                        <TableCell>
                          {getTierBadge(lead.tier, lead.totalScore)}
                        </TableCell>
                        <TableCell className="text-gray-400">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {formatDate(lead.lastActivityAt)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="bg-gray-700 border-gray-600 hover:bg-gray-600"
                              onClick={() => window.location.href = `mailto:${lead.email}`}
                            >
                              <Mail className="w-4 h-4 mr-1" />
                              Email
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <TrendingUp className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No leads found</p>
                <p className="text-gray-500 text-sm mt-2">
                  Leads will appear here as customers interact with your site
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Point Values Reference */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Point Values</CardTitle>
            <CardDescription className="text-gray-400">
              How customers earn points
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <span className="text-gray-300">Quote Request</span>
                <Badge className="bg-purple-500/20 text-purple-400">+50 pts</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <span className="text-gray-300">Cart Addition</span>
                <Badge className="bg-purple-500/20 text-purple-400">+40 pts</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <span className="text-gray-300">Contact Form</span>
                <Badge className="bg-purple-500/20 text-purple-400">+15 pts</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <span className="text-gray-300">Guide Download</span>
                <Badge className="bg-purple-500/20 text-purple-400">+10 pts</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <span className="text-gray-300">Newsletter Signup</span>
                <Badge className="bg-purple-500/20 text-purple-400">+5 pts</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
