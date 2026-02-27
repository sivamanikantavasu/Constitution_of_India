import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Scale, GraduationCap, Info } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';

export type UserRole = 'admin' | 'educator' | 'citizen' | 'legal-expert';

interface LoginPageProps {
  onLogin: (role: UserRole, username: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<UserRole>('citizen');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(role, username);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-green-50 p-4">
      <div className="absolute inset-0 opacity-10">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1704871306556-33b85cf76d3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjb25zdGl0dXRpb24lMjBib29rfGVufDF8fHx8MTc3MTg1NDE0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Constitution"
          className="w-full h-full object-cover"
        />
      </div>
      
      <Card className="w-full max-w-md relative z-10 shadow-xl">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center items-center gap-3 mb-2">
            <Scale className="size-10 text-orange-600" />
            <GraduationCap className="size-10 text-green-600" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <CardTitle className="text-3xl">Constitution of India</CardTitle>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="size-8 p-0">
                  <Info className="size-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Platform Overview</DialogTitle>
                  <DialogDescription className="text-base">
                    Explore the Indian Constitution through interactive learning
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Available Roles:</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="font-medium text-blue-900">👤 Citizen</p>
                        <p className="text-sm text-blue-700 mt-1">Explore content, take quizzes, and participate in discussions</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="font-medium text-green-900">📚 Educator</p>
                        <p className="text-sm text-green-700 mt-1">Create educational content and conduct interactive sessions</p>
                      </div>
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <p className="font-medium text-purple-900">⚖️ Legal Expert</p>
                        <p className="text-sm text-purple-700 mt-1">Provide legal insights and update constitutional content</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <p className="font-medium text-orange-900">🛡️ Admin</p>
                        <p className="text-sm text-orange-700 mt-1">Oversee platform content and manage user roles</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-3">Key Features:</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Constitution Explorer</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Fundamental Rights</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Fundamental Duties</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Interactive Quizzes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Discussion Forums</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">✓</Badge>
                        <span>Content Creation</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-orange-50 to-green-50 rounded-lg">
                    <p className="text-sm">
                      <strong>Prototype Note:</strong> This is a fully functional frontend demo with simulated data. 
                      Try different roles to explore all features!
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <CardDescription className="text-base">
            Learn, Explore, and Engage with the Indian Constitution
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="role">Select Role</Label>
              <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                <SelectTrigger id="role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="citizen">Citizen</SelectItem>
                  <SelectItem value="educator">Educator</SelectItem>
                  <SelectItem value="legal-expert">Legal Expert</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="text-sm text-muted-foreground mt-2 space-y-1">
                {role === 'citizen' && (
                  <p>• Explore content, participate in discussions, and engage with resources</p>
                )}
                {role === 'educator' && (
                  <p>• Create educational content and conduct interactive sessions</p>
                )}
                {role === 'legal-expert' && (
                  <p>• Provide legal insights and update constitutional content</p>
                )}
                {role === 'admin' && (
                  <p>• Oversee platform content and manage user roles</p>
                )}
              </div>
            </div>
            
            <Button type="submit" className="w-full" size="lg">
              Enter Platform
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}