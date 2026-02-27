import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { FileText, Plus, Edit, Trash2 } from 'lucide-react';
import { UserRole } from './LoginPage';

interface ContentItem {
  id: string;
  title: string;
  category: string;
  content: string;
  author: string;
  status: 'draft' | 'published';
  createdAt: string;
}

interface ContentEditorProps {
  role: UserRole;
  username: string;
}

export function ContentEditor({ role, username }: ContentEditorProps) {
  const [contents, setContents] = useState<ContentItem[]>([
    {
      id: '1',
      title: 'Introduction to Fundamental Rights',
      category: 'Fundamental Rights',
      content: 'Fundamental Rights are the basic human rights enshrined in the Constitution...',
      author: username,
      status: 'published',
      createdAt: '2024-02-20'
    },
    {
      id: '2',
      title: 'Understanding the Preamble',
      category: 'Constitution Framework',
      content: 'The Preamble of the Indian Constitution is a brief introductory statement...',
      author: username,
      status: 'draft',
      createdAt: '2024-02-22'
    }
  ]);

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    content: ''
  });

  const categories = [
    'Fundamental Rights',
    'Fundamental Duties',
    'Constitution Framework',
    'Directive Principles',
    'Amendments',
    'Historical Context',
    'Judicial Interpretation'
  ];

  const handleCreate = () => {
    setIsCreating(true);
    setEditingId(null);
    setFormData({ title: '', category: '', content: '' });
  };

  const handleEdit = (item: ContentItem) => {
    setIsCreating(true);
    setEditingId(item.id);
    setFormData({
      title: item.title,
      category: item.category,
      content: item.content
    });
  };

  const handleSave = (status: 'draft' | 'published') => {
    if (!formData.title || !formData.category || !formData.content) return;

    if (editingId) {
      setContents(contents.map(item =>
        item.id === editingId
          ? { ...item, ...formData, status }
          : item
      ));
    } else {
      const newContent: ContentItem = {
        id: Date.now().toString(),
        ...formData,
        author: username,
        status,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setContents([newContent, ...contents]);
    }

    setIsCreating(false);
    setEditingId(null);
    setFormData({ title: '', category: '', content: '' });
  };

  const handleDelete = (id: string) => {
    setContents(contents.filter(item => item.id !== id));
  };

  const getTitle = () => {
    if (role === 'educator') return 'Create Educational Content';
    if (role === 'legal-expert') return 'Legal Content & Updates';
    return 'Content Management';
  };

  const getDescription = () => {
    if (role === 'educator') return 'Create engaging educational materials and lessons';
    if (role === 'legal-expert') return 'Provide legal insights and update constitutional content';
    return 'Manage all educational content on the platform';
  };

  if (isCreating) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2">{editingId ? 'Edit Content' : 'Create New Content'}</h1>
            <p className="text-muted-foreground">
              {editingId ? 'Update your content' : 'Share your knowledge with the community'}
            </p>
          </div>
          <Button variant="outline" onClick={() => setIsCreating(false)}>
            Cancel
          </Button>
        </div>

        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Enter content title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                placeholder="Write your content here..."
                rows={15}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={() => handleSave('draft')} variant="outline">
                Save as Draft
              </Button>
              <Button onClick={() => handleSave('published')}>
                Publish Content
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg">
            <FileText className="size-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl mb-2">{getTitle()}</h1>
            <p className="text-muted-foreground">{getDescription()}</p>
          </div>
        </div>

        <Button onClick={handleCreate}>
          <Plus className="size-4 mr-2" />
          New Content
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Content</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl">{contents.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Published</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl text-green-600">
              {contents.filter(c => c.status === 'published').length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Drafts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl text-orange-600">
              {contents.filter(c => c.status === 'draft').length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Content</CardTitle>
          <CardDescription>Manage your educational materials</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px] pr-4">
            <div className="space-y-3">
              {contents.map((item) => (
                <div key={item.id} className="p-4 border rounded-lg hover:bg-accent transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium">{item.title}</h3>
                        <Badge variant={item.status === 'published' ? 'default' : 'secondary'}>
                          {item.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {item.content}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <Badge variant="outline">{item.category}</Badge>
                        <span>Created: {item.createdAt}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(item)}>
                        <Edit className="size-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDelete(item.id)}>
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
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
