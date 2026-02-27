import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { BookOpen, Users, Scale, Settings, CheckCircle2 } from 'lucide-react';

export function PrototypeGuide() {
  const roles = [
    {
      name: 'Citizen',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      features: [
        'Explore Constitution content',
        'Learn about Rights & Duties',
        'Take interactive quizzes',
        'Participate in discussions',
        'Track learning progress'
      ]
    },
    {
      name: 'Educator',
      icon: BookOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      features: [
        'All Citizen features',
        'Create educational content',
        'Conduct interactive sessions',
        'Manage learning materials',
        'Track student engagement'
      ]
    },
    {
      name: 'Legal Expert',
      icon: Scale,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      features: [
        'All Citizen features',
        'Publish legal insights',
        'Update constitutional content',
        'Review legal articles',
        'Provide expert guidance'
      ]
    },
    {
      name: 'Admin',
      icon: Settings,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      features: [
        'All platform access',
        'Manage user accounts',
        'Oversee content quality',
        'Monitor platform activity',
        'Configure system settings'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <Badge className="mb-2" variant="outline">
            React Prototype
          </Badge>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
            Constitution of India
          </h1>
          <h2 className="text-3xl">Education Platform</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            An interactive learning platform to explore India's Constitution with role-based features
          </p>
        </div>

        <Card className="border-2 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Choose Your Role to Explore</CardTitle>
            <CardDescription className="text-base">
              Each role offers unique features and perspectives on constitutional education
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <Card key={role.name} className="hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${role.bgColor}`}>
                          <Icon className={`size-8 ${role.color}`} />
                        </div>
                        <div>
                          <CardTitle>{role.name}</CardTitle>
                          <CardDescription>
                            {role.name === 'Citizen' && 'Learn and explore'}
                            {role.name === 'Educator' && 'Teach and create'}
                            {role.name === 'Legal Expert' && 'Advise and update'}
                            {role.name === 'Admin' && 'Manage and oversee'}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {role.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className={`size-4 mt-0.5 flex-shrink-0 ${role.color}`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>📚 Content Modules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Constitution Framework</p>
              <p>• Fundamental Rights (6 categories)</p>
              <p>• Fundamental Duties (11 duties)</p>
              <p>• Preamble & Schedules</p>
              <p>• Historical Context</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🎯 Interactive Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Knowledge Quiz System</p>
              <p>• Discussion Forums</p>
              <p>• Content Creation Tools</p>
              <p>• User Management</p>
              <p>• Progress Tracking</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>🎨 Design Elements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• Tricolor-inspired theme</p>
              <p>• Responsive layout</p>
              <p>• Modern UI components</p>
              <p>• Accessible interface</p>
              <p>• Smooth animations</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-orange-200 bg-gradient-to-r from-orange-50 to-green-50">
          <CardHeader>
            <CardTitle>🚀 Quick Start Guide</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <Badge className="mt-1">1</Badge>
              <p>Enter any username and select a role on the login page</p>
            </div>
            <div className="flex items-start gap-3">
              <Badge className="mt-1">2</Badge>
              <p>Navigate using the sidebar to explore different sections</p>
            </div>
            <div className="flex items-start gap-3">
              <Badge className="mt-1">3</Badge>
              <p>Try the quiz, join discussions, or create content based on your role</p>
            </div>
            <div className="flex items-start gap-3">
              <Badge className="mt-1">4</Badge>
              <p>Logout and try different roles to experience all features</p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          <p>This is a fully functional React frontend prototype</p>
          <p className="mt-1">Built with React, TypeScript, Tailwind CSS, and shadcn/ui</p>
        </div>
      </div>
    </div>
  );
}
