import { UserRole } from './LoginPage';
import { 
  LayoutDashboard, 
  BookOpen, 
  Scale, 
  Users, 
  MessageSquare, 
  FileText,
  Award,
  Settings,
  LogOut,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

interface SidebarProps {
  role: UserRole;
  username: string;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
}

export function Sidebar({ role, username, activeTab, onTabChange, onLogout }: SidebarProps) {
  const getRoleName = () => {
    switch (role) {
      case 'admin': return 'Administrator';
      case 'educator': return 'Educator';
      case 'legal-expert': return 'Legal Expert';
      case 'citizen': return 'Citizen';
    }
  };

  const getRoleIcon = () => {
    switch (role) {
      case 'admin': return <Settings className="size-5" />;
      case 'educator': return <GraduationCap className="size-5" />;
      case 'legal-expert': return <Scale className="size-5" />;
      case 'citizen': return <Users className="size-5" />;
    }
  };

  const getMenuItems = () => {
    const commonItems = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'constitution', label: 'Constitution', icon: BookOpen },
      { id: 'rights', label: 'Fundamental Rights', icon: ShieldCheck },
      { id: 'duties', label: 'Fundamental Duties', icon: Award },
      { id: 'discussions', label: 'Discussions', icon: MessageSquare },
    ];

    const roleItems = {
      admin: [
        ...commonItems,
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'content', label: 'Content Management', icon: FileText },
      ],
      educator: [
        ...commonItems,
        { id: 'create-content', label: 'Create Content', icon: FileText },
        { id: 'sessions', label: 'Interactive Sessions', icon: GraduationCap },
      ],
      'legal-expert': [
        ...commonItems,
        { id: 'legal-insights', label: 'Legal Insights', icon: Scale },
        { id: 'updates', label: 'Content Updates', icon: FileText },
      ],
      citizen: [
        ...commonItems,
        { id: 'quiz', label: 'Quiz', icon: Award },
      ],
    };

    return roleItems[role];
  };

  return (
    <div className="w-64 border-r bg-white h-screen flex flex-col">
      <div className="p-6 space-y-2">
        <div className="flex items-center gap-2 text-orange-600">
          <Scale className="size-6" />
          <span className="text-lg">Constitution Portal</span>
        </div>
      </div>
      
      <Separator />
      
      <div className="px-4 py-4">
        <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-50 to-green-50 rounded-lg">
          <div className="p-2 bg-white rounded-full">
            {getRoleIcon()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{username}</p>
            <p className="text-sm text-muted-foreground truncate">{getRoleName()}</p>
          </div>
        </div>
      </div>
      
      <Separator />
      
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-1">
          {getMenuItems().map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'secondary' : 'ghost'}
                className="w-full justify-start"
                onClick={() => onTabChange(item.id)}
              >
                <Icon className="size-4 mr-2" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </ScrollArea>
      
      <Separator />
      
      <div className="p-4">
        <Button
          variant="outline"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={onLogout}
        >
          <LogOut className="size-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}
