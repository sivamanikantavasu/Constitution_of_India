import { useState } from 'react';
import { LoginPage, UserRole } from './components/LoginPage';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ConstitutionViewer } from './components/ConstitutionViewer';
import { FundamentalRights } from './components/FundamentalRights';
import { FundamentalDuties } from './components/FundamentalDuties';
import { Discussions } from './components/Discussions';
import { Quiz } from './components/Quiz';
import { ContentEditor } from './components/ContentEditor';
import { UserManagement } from './components/UserManagement';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('citizen');
  const [username, setUsername] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (role: UserRole, name: string) => {
    setUserRole(role);
    setUsername(name);
    setIsLoggedIn(true);
    setActiveTab('dashboard');
    
    // Welcome toast
    const roleLabel = role === 'legal-expert' ? 'Legal Expert' : role.charAt(0).toUpperCase() + role.slice(1);
    toast.success(`Welcome, ${name}!`, {
      description: `You are logged in as ${roleLabel}. Explore the platform features.`
    });
  };

  const handleLogout = () => {
    toast.info('Logged out successfully', {
      description: 'Thank you for using the Constitution Education Platform!'
    });
    
    setIsLoggedIn(false);
    setUserRole('citizen');
    setUsername('');
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard role={userRole} username={username} />;
      case 'constitution':
        return <ConstitutionViewer />;
      case 'rights':
        return <FundamentalRights />;
      case 'duties':
        return <FundamentalDuties />;
      case 'discussions':
        return <Discussions role={userRole} username={username} />;
      case 'quiz':
        return <Quiz />;
      case 'users':
        return <UserManagement />;
      case 'content':
      case 'create-content':
      case 'updates':
      case 'legal-insights':
        return <ContentEditor role={userRole} username={username} />;
      case 'sessions':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl">Interactive Sessions</h1>
            <p className="text-muted-foreground">Conduct live educational sessions with students</p>
          </div>
        );
      default:
        return <Dashboard role={userRole} username={username} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        role={userRole}
        username={username}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
      <Toaster />
    </div>
  );
}