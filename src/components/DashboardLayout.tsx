import { ReactNode } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Palette, LogOut, Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface DashboardLayoutProps {
  user: User;
  onLogout: () => void;
  title: string;
  children: ReactNode;
}

export function DashboardLayout({ user, onLogout, title, children }: DashboardLayoutProps) {
  const roleColors: Record<string, string> = {
    admin: 'bg-red-500',
    artisan: 'bg-blue-500',
    buyer: 'bg-green-500',
    marketing: 'bg-purple-500',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Palette className="size-8 text-orange-600" />
              <div>
                <h1 className="text-xl">Handloom Fashion Marketplace</h1>
                <p className="text-sm text-muted-foreground">
                  FEDF-PS12: Promote handloom fashion products to global buyers
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted">
                <Avatar className="size-8">
                  <AvatarFallback className={roleColors[user.role]}>
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block text-left">
                  <div className="text-sm">{user.name}</div>
                  <div className="text-xs text-muted-foreground capitalize">{user.role}</div>
                </div>
              </div>
              <Button variant="destructive" onClick={onLogout} className="gap-2">
                <LogOut className="size-4" />
                <span className="hidden md:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-3xl mb-2">{title}</h2>
          <p className="text-muted-foreground">
            {user.role === 'admin' && 'Oversee platform operations, manage user roles, and ensure content accuracy.'}
            {user.role === 'artisan' && 'List handloom products, manage inventory, and interact with buyers.'}
            {user.role === 'buyer' && 'Browse and purchase handloom items, track orders, and provide feedback.'}
            {user.role === 'marketing' && 'Promote handloom products, manage campaigns, and engage with global audiences.'}
          </p>
        </div>
        {children}
      </main>
    </div>
  );
}