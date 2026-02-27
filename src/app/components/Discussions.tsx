import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { MessageSquare, ThumbsUp, MessageCircle, Plus, Search } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { UserRole } from './LoginPage';

interface Discussion {
  id: string;
  title: string;
  content: string;
  author: string;
  role: string;
  timestamp: string;
  replies: number;
  likes: number;
  category: string;
}

const mockDiscussions: Discussion[] = [
  {
    id: '1',
    title: 'Understanding Article 21 - Right to Life',
    content: 'Can someone explain the extent of Article 21 and its interpretation by the Supreme Court over the years?',
    author: 'Rajesh Kumar',
    role: 'Citizen',
    timestamp: '2 hours ago',
    replies: 12,
    likes: 24,
    category: 'Fundamental Rights'
  },
  {
    id: '2',
    title: 'Difference between Fundamental Rights and Directive Principles',
    content: 'What is the key difference in terms of enforceability and importance between these two?',
    author: 'Priya Sharma',
    role: 'Educator',
    timestamp: '5 hours ago',
    replies: 8,
    likes: 18,
    category: 'Constitution Framework'
  },
  {
    id: '3',
    title: 'Recent Amendments to the Constitution',
    content: 'Discussion on the impact of the 103rd Amendment regarding economically weaker sections.',
    author: 'Adv. Meera Singh',
    role: 'Legal Expert',
    timestamp: '1 day ago',
    replies: 15,
    likes: 32,
    category: 'Amendments'
  },
  {
    id: '4',
    title: 'How can we better teach the Preamble to students?',
    content: 'Looking for innovative ways to make the Preamble more engaging for school students.',
    author: 'Dr. Anil Verma',
    role: 'Educator',
    timestamp: '1 day ago',
    replies: 6,
    likes: 14,
    category: 'Education'
  },
  {
    id: '5',
    title: 'Article 370 - Historical Context',
    content: 'Seeking detailed information about the historical context and recent changes to Article 370.',
    author: 'Sneha Patel',
    role: 'Citizen',
    timestamp: '2 days ago',
    replies: 22,
    likes: 45,
    category: 'Historical Context'
  }
];

interface DiscussionsProps {
  role: UserRole;
  username: string;
}

export function Discussions({ role, username }: DiscussionsProps) {
  const [discussions, setDiscussions] = useState(mockDiscussions);
  const [searchTerm, setSearchTerm] = useState('');
  const [newDiscussion, setNewDiscussion] = useState({ title: '', content: '', category: '' });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredDiscussions = discussions.filter(d =>
    d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateDiscussion = () => {
    if (newDiscussion.title && newDiscussion.content && newDiscussion.category) {
      const discussion: Discussion = {
        id: Date.now().toString(),
        title: newDiscussion.title,
        content: newDiscussion.content,
        author: username,
        role: role === 'legal-expert' ? 'Legal Expert' : role.charAt(0).toUpperCase() + role.slice(1),
        timestamp: 'Just now',
        replies: 0,
        likes: 0,
        category: newDiscussion.category
      };
      setDiscussions([discussion, ...discussions]);
      setNewDiscussion({ title: '', content: '', category: '' });
      setIsDialogOpen(false);
    }
  };

  const getRoleColor = (userRole: string) => {
    switch (userRole.toLowerCase()) {
      case 'admin': return 'bg-purple-100 text-purple-700';
      case 'educator': return 'bg-blue-100 text-blue-700';
      case 'legal expert': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg">
            <MessageSquare className="size-8 text-purple-600" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl mb-2">Discussion Forum</h1>
            <p className="text-muted-foreground">
              Engage with the community, ask questions, and share insights about the Constitution
            </p>
          </div>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="size-4 mr-2" />
              New Discussion
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Start a New Discussion</DialogTitle>
              <DialogDescription>
                Share your thoughts, ask questions, or start a conversation about the Constitution
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Enter discussion title"
                  value={newDiscussion.title}
                  onChange={(e) => setNewDiscussion({ ...newDiscussion, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  placeholder="e.g., Fundamental Rights, Amendments, etc."
                  value={newDiscussion.category}
                  onChange={(e) => setNewDiscussion({ ...newDiscussion, category: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Description</Label>
                <Textarea
                  id="content"
                  placeholder="Describe your discussion topic"
                  rows={6}
                  value={newDiscussion.content}
                  onChange={(e) => setNewDiscussion({ ...newDiscussion, content: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateDiscussion}>Create Discussion</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search discussions..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary">{filteredDiscussions.length} discussions</Badge>
        </div>
      </div>

      <ScrollArea className="h-[calc(100vh-300px)]">
        <div className="space-y-3 pr-4">
          {filteredDiscussions.map((discussion) => (
            <Card key={discussion.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <Avatar>
                      <AvatarFallback>
                        {discussion.author.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg mb-1">{discussion.title}</CardTitle>
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span className="text-sm">{discussion.author}</span>
                        <Badge className={getRoleColor(discussion.role)} variant="secondary">
                          {discussion.role}
                        </Badge>
                        <span className="text-sm text-muted-foreground">• {discussion.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline">{discussion.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{discussion.content}</p>
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <ThumbsUp className="size-4" />
                    {discussion.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <MessageCircle className="size-4" />
                    {discussion.replies} replies
                  </Button>
                  <Button variant="ghost" size="sm" className="ml-auto">
                    View Discussion
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
