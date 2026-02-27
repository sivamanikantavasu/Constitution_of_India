import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Users, Search, UserPlus, Shield } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'educator' | 'citizen' | 'legal-expert';
  joinedDate: string;
  status: 'active' | 'inactive';
  contributions: number;
}

const mockUsers: User[] = [
  { id: '1', name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'citizen', joinedDate: '2024-01-15', status: 'active', contributions: 24 },
  { id: '2', name: 'Dr. Priya Sharma', email: 'priya@example.com', role: 'educator', joinedDate: '2024-01-10', status: 'active', contributions: 67 },
  { id: '3', name: 'Adv. Meera Singh', email: 'meera@example.com', role: 'legal-expert', joinedDate: '2024-01-08', status: 'active', contributions: 45 },
  { id: '4', name: 'Anil Verma', email: 'anil@example.com', role: 'educator', joinedDate: '2024-01-20', status: 'active', contributions: 32 },
  { id: '5', name: 'Sneha Patel', email: 'sneha@example.com', role: 'citizen', joinedDate: '2024-02-01', status: 'active', contributions: 18 },
  { id: '6', name: 'Vikram Singh', email: 'vikram@example.com', role: 'citizen', joinedDate: '2024-02-05', status: 'inactive', contributions: 5 },
  { id: '7', name: 'Dr. Kavita Rao', email: 'kavita@example.com', role: 'educator', joinedDate: '2024-01-25', status: 'active', contributions: 41 },
  { id: '8', name: 'Adv. Rohit Malhotra', email: 'rohit@example.com', role: 'legal-expert', joinedDate: '2024-01-12', status: 'active', contributions: 52 }
];

export function UserManagement() {
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-700';
      case 'educator': return 'bg-blue-100 text-blue-700';
      case 'legal-expert': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRoleLabel = (role: string) => {
    if (role === 'legal-expert') return 'Legal Expert';
    return role.charAt(0).toUpperCase() + role.slice(1);
  };

  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    educators: users.filter(u => u.role === 'educator').length,
    legalExperts: users.filter(u => u.role === 'legal-expert').length
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg">
          <Users className="size-8 text-purple-600" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl mb-2">User Management</h1>
          <p className="text-muted-foreground">
            Manage user accounts, roles, and permissions across the platform
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Users</CardTitle>
            <Users className="size-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Users</CardTitle>
            <Shield className="size-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{stats.active}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Educators</CardTitle>
            <UserPlus className="size-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.educators}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Legal Experts</CardTitle>
            <UserPlus className="size-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{stats.legalExperts}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>View and manage user accounts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="educator">Educator</SelectItem>
                <SelectItem value="legal-expert">Legal Expert</SelectItem>
                <SelectItem value="citizen">Citizen</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <ScrollArea className="h-[500px]">
            <div className="space-y-3 pr-4">
              {filteredUsers.map((user) => (
                <div key={user.id} className="p-4 border rounded-lg hover:bg-accent transition-colors">
                  <div className="flex items-center gap-4">
                    <Avatar className="size-12">
                      <AvatarFallback>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{user.name}</p>
                        <Badge className={getRoleBadgeColor(user.role)} variant="secondary">
                          {getRoleLabel(user.role)}
                        </Badge>
                        <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                          {user.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span>Joined: {user.joinedDate}</span>
                        <span>•</span>
                        <span>Contributions: {user.contributions}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Edit</Button>
                      <Button size="sm" variant="outline">View</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
