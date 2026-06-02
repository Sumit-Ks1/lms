'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  Upload,
  CheckCircle2,
  XCircle,
  Archive,
  Send,
  Film,
  Play,
  Eye as ViewIcon,
  ThumbsUp,
  Share2,
} from 'lucide-react';
import { reels, reelCategories, type Reel } from './data';

const statusBadgeClass: Record<string, string> = {
  Draft: 'badge-draft',
  Pending: 'badge-pending',
  Approved: 'badge-approved',
  Published: 'badge-published',
  Archived: 'badge-archived',
};

const statusFlow: Record<string, string[]> = {
  Draft: ['Pending'],
  Pending: ['Approved', 'Archived'],
  Approved: ['Published', 'Archived'],
  Published: ['Archived'],
  Archived: [],
};

export default function ReelManagement() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [data, setData] = useState<Reel[]>(reels);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Reel | null>(null);
  const [form, setForm] = useState({
    title: '', category: '', language: 'Hindi', tags: '',
    scheduledDate: '', status: 'Draft' as Reel['status'],
  });

  const statuses = ['All', 'Draft', 'Pending', 'Approved', 'Published', 'Archived'];

  const filtered = data.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCat = categoryFilter === 'All' || r.category === categoryFilter;
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const openDialog = (r: Reel | null) => {
    setEditing(r);
    if (r) {
      setForm({
        title: r.title, category: r.category, language: r.language,
        tags: r.tags.join(', '), scheduledDate: r.scheduledDate, status: r.status,
      });
    } else {
      setForm({ title: '', category: '', language: 'Hindi', tags: '', scheduledDate: '', status: 'Draft' });
    }
    setDialogOpen(true);
  };

  const save = () => {
    const parsedReel = {
      ...form,
      tags: form.tags.split(',').map((s) => s.trim()).filter(Boolean),
    };
    if (editing) {
      setData(data.map((r) => r.id === editing.id ? { ...r, ...parsedReel, views: r.views, thumbnail: r.thumbnail } : r));
      toast({ title: 'Reel updated', description: `${form.title} has been updated.` });
    } else {
      const newR: Reel = { id: Date.now(), ...parsedReel, views: 0, thumbnail: '' };
      setData([...data, newR]);
      toast({ title: 'Reel added', description: `${form.title} has been created.` });
    }
    setDialogOpen(false);
  };

  const changeStatus = (id: number, newStatus: Reel['status']) => {
    setData(data.map((r) => r.id === id ? { ...r, status: newStatus } : r));
    toast({ title: `Reel status changed to ${newStatus}` });
  };

  const deleteReel = (id: number) => {
    setData(data.filter((r) => r.id !== id));
    toast({ title: 'Reel deleted' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Reel Management</h2>
        <p className="text-sm text-[#7A8599] mt-1">Manage short-form video content lifecycle from creation to publishing.</p>
      </div>

      {/* Status Filter Bar */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              {statuses.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    statusFilter === s
                      ? 'bg-[#5E9A64] text-white'
                      : s === 'All'
                        ? 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                        : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                  }`}
                >
                  {s}
                  {s !== 'All' && (
                    <span className="ml-1 text-[10px] opacity-70">
                      ({data.filter((r) => r.status === s).length})
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                <Input
                  placeholder="Search reels..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                />
              </div>
              <Button onClick={() => openDialog(null)} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9">
                <Upload className="w-4 h-4 mr-1" /> Upload
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reels Table */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Thumbnail</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Title</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Category</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Language</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Tags</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Scheduled</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                  <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Views</th>
                  <th className="text-right py-3 px-4 text-[#7A8599] font-medium text-xs">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((reel) => (
                  <tr key={reel.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="w-14 h-10 rounded-[8px] bg-[#F5EFE3] flex items-center justify-center shrink-0">
                        <Play className="w-4 h-4 text-[#7A8599]" />
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-[#1A2744]">{reel.title}</td>
                    <td className="py-3 px-4 text-[#7A8599]">{reel.category}</td>
                    <td className="py-3 px-4 text-[#7A8599]">{reel.language}</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {reel.tags.slice(0, 2).map((tag, i) => (
                          <span key={i} className="px-1.5 py-0.5 bg-[#F5EFE3] rounded-full text-[10px] text-[#7A8599]">{tag}</span>
                        ))}
                        {reel.tags.length > 2 && (
                          <span className="px-1.5 py-0.5 bg-[#F5EFE3] rounded-full text-[10px] text-[#7A8599]">+{reel.tags.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#7A8599]">{reel.scheduledDate}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[reel.status]}`}>{reel.status}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-[#1A2744] font-medium">{reel.views.toLocaleString()}</span>
                        {reel.views > 0 && (
                          <div className="flex items-center gap-1 text-[10px] text-[#7A8599]">
                            <ThumbsUp className="w-3 h-3" />
                            <Share2 className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {statusFlow[reel.status]?.map((nextStatus) => (
                          <Button
                            key={nextStatus}
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            title={`Move to ${nextStatus}`}
                            onClick={() => changeStatus(reel.id, nextStatus as Reel['status'])}
                          >
                            {nextStatus === 'Pending' && <Send className="w-3.5 h-3.5 text-[#C49A2A]" />}
                            {nextStatus === 'Approved' && <CheckCircle2 className="w-3.5 h-3.5 text-[#5E9A64]" />}
                            {nextStatus === 'Published' && <Film className="w-3.5 h-3.5 text-[#6BA5C4]" />}
                            {nextStatus === 'Archived' && <Archive className="w-3.5 h-3.5 text-[#7A8599]" />}
                          </Button>
                        ))}
                        <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => openDialog(reel)}>
                          <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteReel(reel.id)}>
                          <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={9} className="py-8 text-center text-[#7A8599]">No reels found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Upload/Edit Reel Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Reel' : 'Upload Reel'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {reelCategories.filter((c) => c !== 'All').map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Language</Label>
                <Select value={form.language} onValueChange={(v) => setForm({ ...form, language: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Tamil">Tamil</SelectItem>
                    <SelectItem value="Telugu">Telugu</SelectItem>
                    <SelectItem value="Kannada">Kannada</SelectItem>
                    <SelectItem value="Bengali">Bengali</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Tags (comma-separated)</Label>
              <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="tag1, tag2, ..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Scheduled Date</Label>
                <Input type="date" value={form.scheduledDate} onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                <Select value={form.status} onValueChange={(v: Reel['status']) => setForm({ ...form, status: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="Published">Published</SelectItem>
                    <SelectItem value="Archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Video File</Label>
              <div className="border-2 border-dashed border-[#E8E0D4] rounded-[10px] p-6 text-center">
                <Upload className="w-8 h-8 text-[#7A8599] mx-auto mb-2" />
                <p className="text-xs text-[#7A8599]">Drag & drop or click to upload video</p>
                <p className="text-[10px] text-[#7A8599] mt-1">MP4, MOV up to 100MB</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
