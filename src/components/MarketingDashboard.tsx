import { useState } from 'react';
import { User, Campaign } from '../App';
import { DashboardLayout } from './DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { TrendingUp, Users, DollarSign, Target, Plus, Play, Pause, BarChart } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { Progress } from './ui/progress';

interface MarketingDashboardProps {
  user: User;
  onLogout: () => void;
}

const mockCampaigns: Campaign[] = [
  {
    id: 'C1',
    name: 'Global Handloom Awareness',
    description: 'Promote handloom products to international buyers',
    status: 'active',
    budget: 5000,
    spent: 3200,
    reach: 45000,
    conversions: 320,
    startDate: '2024-01-01',
    endDate: '2024-03-31',
  },
  {
    id: 'C2',
    name: 'Artisan Stories Campaign',
    description: 'Showcase artisan craftsmanship and heritage',
    status: 'active',
    budget: 3000,
    spent: 1800,
    reach: 28000,
    conversions: 180,
    startDate: '2024-02-01',
    endDate: '2024-04-30',
  },
  {
    id: 'C3',
    name: 'Festival Season Sale',
    description: 'Special promotions for festive handloom collection',
    status: 'completed',
    budget: 2000,
    spent: 2000,
    reach: 35000,
    conversions: 420,
    startDate: '2023-11-01',
    endDate: '2023-12-31',
  },
];

export function MarketingDashboard({ user, onLogout }: MarketingDashboardProps) {
  const [campaigns, setCampaigns] = useState(mockCampaigns);
  const [isAddCampaignOpen, setIsAddCampaignOpen] = useState(false);
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    description: '',
    budget: '',
    startDate: '',
    endDate: '',
  });

  const totalReach = campaigns.reduce((sum, c) => sum + c.reach, 0);
  const totalConversions = campaigns.reduce((sum, c) => sum + c.conversions, 0);
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
  const activeCampaigns = campaigns.filter(c => c.status === 'active').length;

  const handleAddCampaign = () => {
    if (!newCampaign.name || !newCampaign.budget) {
      toast.error('Please fill in required fields');
      return;
    }

    const campaign: Campaign = {
      id: `C${Date.now()}`,
      name: newCampaign.name,
      description: newCampaign.description,
      status: 'active',
      budget: parseFloat(newCampaign.budget),
      spent: 0,
      reach: 0,
      conversions: 0,
      startDate: newCampaign.startDate || new Date().toISOString(),
      endDate: newCampaign.endDate || new Date().toISOString(),
    };

    setCampaigns([...campaigns, campaign]);
    setIsAddCampaignOpen(false);
    setNewCampaign({
      name: '',
      description: '',
      budget: '',
      startDate: '',
      endDate: '',
    });
    toast.success('Campaign created successfully!');
  };

  const toggleCampaignStatus = (campaignId: string) => {
    setCampaigns(campaigns.map(c =>
      c.id === campaignId
        ? { ...c, status: c.status === 'active' ? 'paused' : 'active' as any }
        : c
    ));
    toast.success('Campaign status updated');
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} title="Marketing Dashboard">
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Total Reach</CardTitle>
              <Users className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{totalReach.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Global audience</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Conversions</CardTitle>
              <Target className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{totalConversions}</div>
              <p className="text-xs text-muted-foreground">Total sales</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Budget Spent</CardTitle>
              <DollarSign className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">${totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">of ${totalBudget.toLocaleString()}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Active Campaigns</CardTitle>
              <TrendingUp className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{activeCampaigns}</div>
              <p className="text-xs text-muted-foreground">Running now</p>
            </CardContent>
          </Card>
        </div>

        {/* Campaign Management */}
        <Tabs defaultValue="campaigns" className="space-y-4">
          <TabsList>
            <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="content">Content Library</TabsTrigger>
          </TabsList>

          <TabsContent value="campaigns" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Campaign Management</CardTitle>
                  <CardDescription>
                    Create and manage marketing campaigns for handloom products
                  </CardDescription>
                </div>
                <Dialog open={isAddCampaignOpen} onOpenChange={setIsAddCampaignOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="size-4 mr-2" />
                      New Campaign
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New Campaign</DialogTitle>
                      <DialogDescription>
                        Launch a new marketing campaign to promote handloom products
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="campaign-name">Campaign Name *</Label>
                        <Input
                          id="campaign-name"
                          value={newCampaign.name}
                          onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                          placeholder="e.g., Summer Collection 2024"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="campaign-description">Description</Label>
                        <Textarea
                          id="campaign-description"
                          value={newCampaign.description}
                          onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                          placeholder="Describe your campaign..."
                          rows={3}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="campaign-budget">Budget (USD) *</Label>
                        <Input
                          id="campaign-budget"
                          type="number"
                          value={newCampaign.budget}
                          onChange={(e) => setNewCampaign({ ...newCampaign, budget: e.target.value })}
                          placeholder="0.00"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="start-date">Start Date</Label>
                          <Input
                            id="start-date"
                            type="date"
                            value={newCampaign.startDate}
                            onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="end-date">End Date</Label>
                          <Input
                            id="end-date"
                            type="date"
                            value={newCampaign.endDate}
                            onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsAddCampaignOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddCampaign}>Create Campaign</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {campaigns.map(campaign => (
                    <Card key={campaign.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-base">{campaign.name}</CardTitle>
                            <CardDescription>{campaign.description}</CardDescription>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={
                                campaign.status === 'active'
                                  ? 'default'
                                  : campaign.status === 'paused'
                                  ? 'secondary'
                                  : 'outline'
                              }
                            >
                              {campaign.status}
                            </Badge>
                            {campaign.status !== 'completed' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleCampaignStatus(campaign.id)}
                              >
                                {campaign.status === 'active' ? (
                                  <Pause className="size-4" />
                                ) : (
                                  <Play className="size-4" />
                                )}
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Budget</span>
                              <span>${campaign.spent.toLocaleString()} / ${campaign.budget.toLocaleString()}</span>
                            </div>
                            <Progress value={(campaign.spent / campaign.budget) * 100} />
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-muted-foreground">Reach</div>
                              <div className="text-xl">{campaign.reach.toLocaleString()}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Conversions</div>
                              <div className="text-xl">{campaign.conversions}</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-4 text-sm text-muted-foreground mt-4 pt-4 border-t">
                          <div>
                            Start: {new Date(campaign.startDate).toLocaleDateString()}
                          </div>
                          <div>
                            End: {new Date(campaign.endDate).toLocaleDateString()}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Campaign Performance</CardTitle>
                  <CardDescription>Overview of all campaigns</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Campaign</TableHead>
                        <TableHead>ROI</TableHead>
                        <TableHead>CVR</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {campaigns.map(campaign => {
                        const roi = campaign.spent > 0
                          ? (((campaign.conversions * 100) - campaign.spent) / campaign.spent * 100).toFixed(1)
                          : '0';
                        const cvr = campaign.reach > 0
                          ? ((campaign.conversions / campaign.reach) * 100).toFixed(2)
                          : '0';
                        
                        return (
                          <TableRow key={campaign.id}>
                            <TableCell>{campaign.name}</TableCell>
                            <TableCell>
                              <Badge variant={parseFloat(roi) > 0 ? 'default' : 'secondary'}>
                                {roi}%
                              </Badge>
                            </TableCell>
                            <TableCell>{cvr}%</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Engagement Metrics</CardTitle>
                  <CardDescription>Global audience engagement</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Social Media Reach</span>
                        <span>85,000</span>
                      </div>
                      <Progress value={85} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Email Open Rate</span>
                        <span>42%</span>
                      </div>
                      <Progress value={42} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Click-Through Rate</span>
                        <span>8.5%</span>
                      </div>
                      <Progress value={8.5} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Website Traffic</span>
                        <span>65,000 visits</span>
                      </div>
                      <Progress value={65} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Content Library</CardTitle>
                    <CardDescription>
                      Marketing assets and promotional materials
                    </CardDescription>
                  </div>
                  <Button>
                    <Plus className="size-4 mr-2" />
                    Upload Content
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { type: 'Image', count: 45 },
                    { type: 'Video', count: 12 },
                    { type: 'Banner', count: 28 },
                    { type: 'Social Post', count: 67 },
                  ].map((item) => (
                    <Card key={item.type}>
                      <CardContent className="pt-6 text-center">
                        <BarChart className="size-8 mx-auto mb-2 text-muted-foreground" />
                        <div className="text-2xl">{item.count}</div>
                        <div className="text-sm text-muted-foreground">{item.type}s</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
