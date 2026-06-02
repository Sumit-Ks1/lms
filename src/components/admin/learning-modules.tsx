'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Archive,
  Send,
  CheckCircle2,
  BookOpen,
  Video,
  FileText,
  HelpCircle,
  Layers,
  Zap,
} from 'lucide-react';
import { learningModules, moduleCategories, type LearningModule } from './data';

const statusBadgeClass: Record<string, string> = {
  Draft: 'badge-draft',
  Review: 'badge-review',
  Published: 'badge-published',
  Archived: 'badge-archived',
};

const typeIcon: Record<string, React.ElementType> = {
  Video: Video,
  PDF: FileText,
  Quiz: HelpCircle,
  Mixed: Layers,
};

export default function LearningModules() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [data, setData] = useState<LearningModule[]>(learningModules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<LearningModule | null>(null);
  const [form, setForm] = useState({
    title: '', description: '', category: '', type: 'Video' as LearningModule['type'],
    xpReward: 50, status: 'Draft' as LearningModule['status'],
  });

  const filtered = data.filter((m) => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'All' || m.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const openDialog = (mod: LearningModule | null) => {
    setEditing(mod);
    if (mod) {
      setForm({
        title: mod.title, description: mod.description, category: mod.category,
        type: mod.type, xpReward: mod.xpReward, status: mod.status,
      });
    } else {
      setForm({ title: '', description: '', category: '', type: 'Video', xpReward: 50, status: 'Draft' });
    }
    setDialogOpen(true);
  };

  const save = () => {
    if (editing) {
      setData(data.map((m) => m.id === editing.id ? { ...m, ...form, completionRate: m.completionRate } : m));
      toast({ title: 'Module updated', description: `${form.title} has been updated.` });
    } else {
      const newMod: LearningModule = { id: Date.now(), ...form, completionRate: 0 };
      setData([...data, newMod]);
      toast({ title: 'Module created', description: `${form.title} has been created as Draft.` });
    }
    setDialogOpen(false);
  };

  const changeStatus = (id: number, newStatus: LearningModule['status']) => {
    setData(data.map((m) => m.id === id ? { ...m, status: newStatus } : m));
    toast({ title: `Status changed to ${newStatus}` });
  };

  const deleteModule = (id: number) => {
    setData(data.filter((m) => m.id !== id));
    toast({ title: 'Module deleted' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Learning Modules</h2>
        <p className="text-sm text-[#7A8599] mt-1">Create and manage learning content for champions.</p>
      </div>

      {/* Filters */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              {moduleCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[#5E9A64] text-white'
                      : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                <Input
                  placeholder="Search modules..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                />
              </div>
              <Button onClick={() => openDialog(null)} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9">
                <Plus className="w-4 h-4 mr-1" /> Add Module
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modules Table */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Title</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Category</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Type</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">XP</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Completion</th>
                  <th className="text-right py-3 px-4 text-[#7A8599] font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((mod) => {
                  const Icon = typeIcon[mod.type] || BookOpen;
                  return (
                    <tr key={mod.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-[8px] bg-[#E1EFF6] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4 text-[#6BA5C4]" />
                          </div>
                          <div>
                            <p className="font-medium text-[#1A2744]">{mod.title}</p>
                            <p className="text-[10px] text-[#7A8599] line-clamp-1 max-w-[200px]">{mod.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[#7A8599]">{mod.category}</td>
                      <td className="py-3 px-4 text-[#7A8599]">{mod.type}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-[#C49A2A] font-semibold text-xs">
                          <Zap className="w-3 h-3" />{mod.xpReward}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[mod.status]}`}>{mod.status}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden">
                            <div className="h-full rounded-full bg-[#5E9A64]" style={{ width: `${mod.completionRate}%` }} />
                          </div>
                          <span className="text-[10px] text-[#7A8599]">{mod.completionRate}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {mod.status === 'Draft' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" title="Send for Review" onClick={() => changeStatus(mod.id, 'Review')}>
                              <Send className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                          )}
                          {mod.status === 'Review' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E6F2E8]" title="Publish" onClick={() => changeStatus(mod.id, 'Published')}>
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#5E9A64]" />
                            </Button>
                          )}
                          {mod.status === 'Published' && (
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#F5EFE3]" title="Archive" onClick={() => changeStatus(mod.id, 'Archived')}>
                              <Archive className="w-3.5 h-3.5 text-[#7A8599]" />
                            </Button>
                          )}
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => openDialog(mod)}>
                            <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteModule(mod.id)}>
                            <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr><td colSpan={7} className="py-8 text-center text-[#7A8599]">No modules found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Module Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Module' : 'Add Learning Module'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[80px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {moduleCategories.filter((c) => c !== 'All').map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Type</Label>
                <Select value={form.type} onValueChange={(v: LearningModule['type']) => setForm({ ...form, type: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Video">Video</SelectItem>
                    <SelectItem value="PDF">PDF</SelectItem>
                    <SelectItem value="Quiz">Quiz</SelectItem>
                    <SelectItem value="Mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">XP Reward</Label>
                <Input type="number" value={form.xpReward} onChange={(e) => setForm({ ...form, xpReward: parseInt(e.target.value) || 0 })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                <Select value={form.status} onValueChange={(v: LearningModule['status']) => setForm({ ...form, status: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Review">Review</SelectItem>
                    <SelectItem value="Published">Published</SelectItem>
                    <SelectItem value="Archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Learning Video URL</Label>
              <Input placeholder="https://..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Study Material (PDF)</Label>
              <Input placeholder="Upload PDF or enter URL" className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Quiz Linkage</Label>
              <Input placeholder="Link to assessment..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Completion Criteria</Label>
              <Input placeholder="e.g. Watch 100% video + pass quiz" className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Module</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

