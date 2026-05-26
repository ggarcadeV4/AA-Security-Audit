import { useEffect, useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, TrendingUp, Users, Clock, MousePointerClick } from "lucide-react";
import Navigation from "@/components/Navigation";

interface AnalyticsData {
  totalPageViews: number;
  uniqueVisitors: number;
  avgSessionDuration: number;
  bounceRate: number;
  topPages: Array<{ path: string; views: number }>;
  recentEvents: Array<{
    event_name: string;
    timestamp: string;
    properties: Record<string, any>;
  }>;
}

export default function Analytics() {
  const { user, loading } = useAuth();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('7d');

  useEffect(() => {
    // Fetch analytics data
    const fetchAnalytics = async () => {
      try {
        setDataLoading(true);
        
        // Mock data for now - replace with actual API call
        const mockData: AnalyticsData = {
          totalPageViews: 1247,
          uniqueVisitors: 342,
          avgSessionDuration: 182, // seconds
          bounceRate: 42.5,
          topPages: [
            { path: '/', views: 523 },
            { path: '/configure', views: 189 },
            { path: '/gallery', views: 156 },
            { path: '/services', views: 98 },
            { path: '/videos', views: 76 },
          ],
          recentEvents: [
            {
              event_name: 'cta_click',
              timestamp: new Date(Date.now() - 300000).toISOString(),
              properties: { button_name: 'Help Me Choose', location: 'homepage_hero' },
            },
            {
              event_name: 'configurator_interaction',
              timestamp: new Date(Date.now() - 600000).toISOString(),
              properties: { action: 'select', component: '4-player' },
            },
            {
              event_name: 'gallery_view',
              timestamp: new Date(Date.now() - 900000).toISOString(),
              properties: { image_name: 'Tekken Fighting Cabinet', image_index: 0 },
            },
          ],
        };
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        setAnalyticsData(mockData);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setDataLoading(false);
      }
    };

    if (user) {
      fetchAnalytics();
    }
  }, [user, timeRange]);

  // Format duration in minutes and seconds
  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  // Format timestamp
  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Access Restricted</h2>
          <p className="text-muted-foreground mb-6">
            You must be logged in as the owner to view analytics.
          </p>
          <Link href="/">
            <Button>Go to Homepage</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <section className="py-12">
        <div className="container max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2 text-primary">Analytics Dashboard</h1>
                <p className="text-muted-foreground">Monitor website engagement and user behavior</p>
              </div>
              
              {/* Time Range Selector */}
              <div className="flex gap-2">
                <Button
                  variant={timeRange === '24h' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTimeRange('24h')}
                >
                  24 Hours
                </Button>
                <Button
                  variant={timeRange === '7d' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTimeRange('7d')}
                >
                  7 Days
                </Button>
                <Button
                  variant={timeRange === '30d' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTimeRange('30d')}
                >
                  30 Days
                </Button>
              </div>
            </div>
          </div>

          {dataLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading analytics data...</p>
            </div>
          ) : analyticsData ? (
            <>
              {/* Key Metrics */}
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <Card className="p-6 bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <Users className="w-8 h-8 text-purple-400" />
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-3xl font-bold text-foreground">{analyticsData.uniqueVisitors}</p>
                  <p className="text-sm text-muted-foreground">Unique Visitors</p>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border-blue-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <MousePointerClick className="w-8 h-8 text-blue-400" />
                  </div>
                  <p className="text-3xl font-bold text-foreground">{analyticsData.totalPageViews}</p>
                  <p className="text-sm text-muted-foreground">Total Page Views</p>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-green-900/20 to-emerald-900/20 border-green-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <Clock className="w-8 h-8 text-green-400" />
                  </div>
                  <p className="text-3xl font-bold text-foreground">
                    {formatDuration(analyticsData.avgSessionDuration)}
                  </p>
                  <p className="text-sm text-muted-foreground">Avg. Session Duration</p>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-orange-900/20 to-red-900/20 border-orange-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <TrendingUp className="w-8 h-8 text-orange-400" />
                  </div>
                  <p className="text-3xl font-bold text-foreground">{analyticsData.bounceRate}%</p>
                  <p className="text-sm text-muted-foreground">Bounce Rate</p>
                </Card>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Top Pages */}
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-primary">Top Pages</h3>
                  <div className="space-y-4">
                    {analyticsData.topPages.map((page, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-muted-foreground">
                            {index + 1}
                          </span>
                          <span className="text-foreground">{page.path}</span>
                        </div>
                        <span className="text-purple-400 font-semibold">{page.views} views</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Recent Events */}
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-primary">Recent Events</h3>
                  <div className="space-y-4">
                    {analyticsData.recentEvents.map((event, index) => (
                      <div key={index} className="border-l-2 border-purple-500 pl-4 py-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-foreground">
                            {event.event_name.replace(/_/g, ' ')}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatTime(event.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {JSON.stringify(event.properties, null, 2)
                            .replace(/[{}"]/g, '')
                            .replace(/,/g, ' •')}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No analytics data available</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
