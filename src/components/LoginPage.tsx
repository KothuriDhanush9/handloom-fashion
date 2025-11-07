import { useState } from 'react';
import { User, UserRole } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Palette } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleQuickLogin = (role: UserRole) => {
    const users: Record<UserRole, User> = {
      admin: {
        id: '1',
        name: 'Admin User',
        email: 'admin@handloom.com',
        role: 'admin',
      },
      artisan: {
        id: '2',
        name: 'Artisan Kumar',
        email: 'artisan@handloom.com',
        role: 'artisan',
      },
      buyer: {
        id: '3',
        name: 'Buyer Johnson',
        email: 'buyer@handloom.com',
        role: 'buyer',
      },
      marketing: {
        id: '4',
        name: 'Marketing Specialist',
        email: 'marketing@handloom.com',
        role: 'marketing',
      },
    };
    onLogin(users[role]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Palette className="size-12 text-orange-600" />
            <h1 className="text-4xl text-orange-900">Handloom Fashion Marketplace</h1>
          </div>
          <p className="text-lg text-orange-700">
            FEDF-PS12: Promote handloom fashion products to global buyers
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Login to Your Account</CardTitle>
              <CardDescription>
                Enter your credentials to access the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  Sign In
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Access Demo</CardTitle>
              <CardDescription>
                Login as different user roles to explore the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="admin" className="w-full">
                <TabsList className="grid grid-cols-2 gap-2 h-auto p-1">
                  <TabsTrigger value="admin">Admin</TabsTrigger>
                  <TabsTrigger value="artisan">Artisan</TabsTrigger>
                  <TabsTrigger value="buyer">Buyer</TabsTrigger>
                  <TabsTrigger value="marketing">Marketing</TabsTrigger>
                </TabsList>
                <TabsContent value="admin" className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Oversee platform operations, manage user roles, and ensure content accuracy.
                  </p>
                  <Button onClick={() => handleQuickLogin('admin')} className="w-full">
                    Login as Admin
                  </Button>
                </TabsContent>
                <TabsContent value="artisan" className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    List handloom products, manage inventory, and interact with buyers.
                  </p>
                  <Button onClick={() => handleQuickLogin('artisan')} className="w-full">
                    Login as Artisan
                  </Button>
                </TabsContent>
                <TabsContent value="buyer" className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Browse and purchase handloom items, track orders, and provide feedback.
                  </p>
                  <Button onClick={() => handleQuickLogin('buyer')} className="w-full">
                    Login as Buyer
                  </Button>
                </TabsContent>
                <TabsContent value="marketing" className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Promote handloom products, manage campaigns, and engage with global audiences.
                  </p>
                  <Button onClick={() => handleQuickLogin('marketing')} className="w-full">
                    Login as Marketing Specialist
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
