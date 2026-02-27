import { UserRole } from './LoginPage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Users, FileText, MessageSquare, TrendingUp, BookOpen, Award } from 'lucide-react';

interface DashboardProps {
  role: UserRole;
  username: string;
}

export function Dashboard({ role, username }: DashboardProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getStats = () => {
    switch (role) {
      case 'admin':
        return [
          { label: 'Total Users', value: '2,547', icon: Users, color: 'text-blue-600' },
          { label: 'Content Items', value: '156', icon: FileText, color: 'text-green-600' },
          { label: 'Active Discussions', value: '89', icon: MessageSquare, color: 'text-purple-600' },
          { label: 'Platform Growth', value: '+15%', icon: TrendingUp, color: 'text-orange-600' },
        ];
      case 'educator':
        return [
          { label: 'My Content', value: '24', icon: FileText, color: 'text-blue-600' },
          { label: 'Active Sessions', value: '3', icon: BookOpen, color: 'text-green-600' },
          { label: 'Total Students', value: '342', icon: Users, color: 'text-purple-600' },
          { label: 'Engagement Rate', value: '87%', icon: TrendingUp, color: 'text-orange-600' },
        ];
      case 'legal-expert':
        return [
          { label: 'Legal Articles', value: '18', icon: FileText, color: 'text-blue-600' },
          { label: 'Content Reviews', value: '45', icon: BookOpen, color: 'text-green-600' },
          { label: 'Consultations', value: '12', icon: MessageSquare, color: 'text-purple-600' },
          { label: 'Contributions', value: '+23%', icon: TrendingUp, color: 'text-orange-600' },
        ];
      case 'citizen':
        return [
          { label: 'Articles Read', value: '34', icon: BookOpen, color: 'text-blue-600' },
          { label: 'Quiz Score', value: '85%', icon: Award, color: 'text-green-600' },
          { label: 'Discussions', value: '12', icon: MessageSquare, color: 'text-purple-600' },
          { label: 'Learning Streak', value: '7 days', icon: TrendingUp, color: 'text-orange-600' },
        ];
    }
  };

  const getRecentActivity = () => {
    switch (role) {
      case 'admin':
        return [
          'New user "Priya Sharma" registered as Educator',
          'Content "Article 21 Deep Dive" approved',
          '5 new discussions moderated',
          'Platform maintenance scheduled for Sunday',
        ];
      case 'educator':
        return [
          'Session "Understanding Fundamental Rights" completed',
          'New quiz created on Directive Principles',
          '15 students completed your latest module',
          'Received 5-star rating on "Preamble Explained"',
        ];
      case 'legal-expert':
        return [
          'Published article on "Right to Privacy"',
          'Reviewed update to Article 370 content',
          'Consultation scheduled with education team',
          'New comment on your article about Directive Principles',
        ];
      case 'citizen':
        return [
          'Completed quiz on Fundamental Rights',
          'Participated in discussion about Article 19',
          'Started learning module on "State Policy"',
          'Earned "Constitution Scholar" badge',
        ];
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">
          {getGreeting()}, {username}!
        </h1>
        <p className="text-muted-foreground">
          Welcome to your Constitution Education dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {getStats().map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">{stat.label}</CardTitle>
                <Icon className={`size-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest actions and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {getRecentActivity().map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="mt-1 p-1 rounded-full bg-orange-100">
                  <div className="size-2 rounded-full bg-orange-600" />
                </div>
                <p className="text-sm flex-1">{activity}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
