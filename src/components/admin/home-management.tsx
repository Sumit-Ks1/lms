'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Pin,
  PinOff,
  Calendar,
  Target,
  AlertTriangle,
} from 'lucide-react';
import { recommendations, urgentVideos, type Recommendation, type UrgentVideo } from './data';

export default function HomeManagement() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('recommendations');
  const [searchRec, setSearchRec] = useState('');
  const [searchVid, setSearchVid] = useState('');
  const [recData, setRecData] = useState<Recommendation[]>(recommendations);
  const [vidData, setVidData] = useState<UrgentVideo[]>(urgentVideos);
  const [recDialogOpen, setRecDialogOpen] = useState(false);
  const [vidDialogOpen, setVidDialogOpen] = useState(false);
  const [editingRec, setEditingRec] = useState<Recommendation | null>(null);
  const [editingVid, setEditingVid] = useState<UrgentVideo | null>(null);

  // Form states for recommendation
  const [recForm, setRecForm] = useState({
    title: '', category: '', priority: 'Medium' as 'High' | 'Medium' | 'Low',
    targetGroup: '', scheduledDate: '', expiry: '', status: 'Draft' as Recommendation['status'],
  });

  // Form states for urgent video
  const [vidForm, setVidForm] = useState({
    title: '', urgencyLevel: 'Important' as UrgentVideo['urgencyLevel'],
    scheduledVisibility: '', status: 'Scheduled' as UrgentVideo['status'],
  });

  const filteredRecs = recData.filter((r) =>
    r.title.toLowerCase().includes(searchRec.toLowerCase()) ||
    r.category.toLowerCase().includes(searchRec.toLowerCase())
  );

  const filteredVids = vidData.filter((v) =>
    v.title.toLowerCase().includes(searchVid.toLowerCase())
  );

  const openRecDialog = (rec: Recommendation | null) => {
    setEditingRec(rec);
    if (rec) {
      setRecForm({
        title: rec.title, category: rec.category, priority: rec.priority,
        targetGroup: rec.targetGroup, scheduledDate: rec.scheduledDate,
        expiry: rec.expiry, status: rec.status,
      });
    } else {
      setRecForm({ title: '', category: '', priority: 'Medium', targetGroup: '', scheduledDate: '', expiry: '', status: 'Draft' });
    }
    setRecDialogOpen(true);
  };

  const openVidDialog = (vid: UrgentVideo | null) => {
    setEditingVid(vid);
    if (vid) {
      setRecForm({ title: vid.title, category: '', priority: 'Medium', targetGroup: '', scheduledDate: '', expiry: '', status: 'Draft' });
      setVidForm({
        title: vid.title, urgencyLevel: vid.urgencyLevel,
        scheduledVisibility: vid.scheduledVisibility, status: vid.status,
      });
    } else {
      setVidForm({ title: '', urgencyLevel: 'Important', scheduledVisibility: '', status: 'Scheduled' });
    }
    setVidDialogOpen(true);
  };

  const saveRec = () => {
    if (editingRec) {
      setRecData(recData.map((r) => r.id === editingRec.id ? { ...r, ...recForm } : r));
      toast({ title: 'Recommendation updated', description: `${recForm.title} has been updated.` });
    } else {
      const newRec: Recommendation = { id: Date.now(), ...recForm };
      setRecData([...recData, newRec]);
      toast({ title: 'Recommendation added', description: `${recForm.title} has been created.` });
    }
    setRecDialogOpen(false);
  };

  const saveVid = () => {
    if (editingVid) {
      setVidData(vidData.map((v) => v.id === editingVid.id ? { ...v, ...vidForm } : v));
      toast({ title: 'Urgent video updated', description: `${vidForm.title} has been updated.` });
    } else {
      const newVid: UrgentVideo = { id: Date.now(), pinStatus: false, ...vidForm };
      setVidData([...vidData, newVid]);
      toast({ title: 'Urgent video added', description: `${vidForm.title} has been created.` });
    }
    setVidDialogOpen(false);
  };

  const deleteRec = (id: number) => {
    setRecData(recData.filter((r) => r.id !== id));
    toast({ title: 'Recommendation deleted' });
  };

  const deleteVid = (id: number) => {
    setVidData(vidData.filter((v) => v.id !== id));
    toast({ title: 'Urgent video deleted' });
  };

  const togglePin = (id: number) => {
    setVidData(vidData.map((v) => v.id === id ? { ...v, pinStatus: !v.pinStatus } : v));
    toast({ title: 'Pin status updated' });
  };

  const getPriorityBadge = (priority: string) => {
    const cls: Record<string, string> = {
      High: 'badge-critical',
      Medium: 'badge-important',
      Low: 'badge-informational',
    };
    return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${cls[priority] || 'badge-draft'}`}>{priority}</span>;
  };

  const getStatusBadge = (status: string) => {
    const cls: Record<string, string> = {
      Active: 'badge-approved',
      Scheduled: 'badge-pending',
      Expired: 'badge-draft',
      Draft: 'badge-draft',
      Live: 'badge-published',
    };
    return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${cls[status] || 'badge-draft'}`}>{status}</span>;
  };

  const getUrgencyBadge = (level: string) => {
    const cls: Record<string, string> = {
      Critical: 'badge-critical',
      Important: 'badge-important',
      Informational: 'badge-informational',
    };
    return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${cls[level] || 'badge-draft'}`}>{level}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Home Management</h2>
        <p className="text-sm text-[#7A8599] mt-1">Manage recommendations and urgent videos for the home page.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px]">
          <TabsTrigger value="recommendations" className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px]">
            <Target className="w-4 h-4 mr-1.5" /> Recommendations
          </TabsTrigger>
          <TabsTrigger value="urgent" className="data-[state=active]:bg-[#D45B5B] data-[state=active]:text-white rounded-[8px]">
            <AlertTriangle className="w-4 h-4 mr-1.5" /> Urgent Videos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Today&apos;s Recommendations</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                    <Input
                      placeholder="Search recommendations..."
                      value={searchRec}
                      onChange={(e) => setSearchRec(e.target.value)}
                      className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                    />
                  </div>
                  <Button onClick={() => openRecDialog(null)} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9">
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Category</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Priority</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Target Group</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Scheduled</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Expiry</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecs.map((rec) => (
                      <tr key={rec.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-3 font-medium text-[#1A2744]">{rec.title}</td>
                        <td className="py-3 px-3 text-[#7A8599]">{rec.category}</td>
                        <td className="py-3 px-3">{getPriorityBadge(rec.priority)}</td>
                        <td className="py-3 px-3 text-[#7A8599]">{rec.targetGroup}</td>
                        <td className="py-3 px-3 text-[#7A8599]">{rec.scheduledDate}</td>
                        <td className="py-3 px-3 text-[#7A8599]">{rec.expiry}</td>
                        <td className="py-3 px-3">{getStatusBadge(rec.status)}</td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => openRecDialog(rec)}>
                              <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteRec(rec.id)}>
                              <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredRecs.length === 0 && (
                      <tr><td colSpan={8} className="py-8 text-center text-[#7A8599]">No recommendations found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="urgent" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Urgent Videos</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                    <Input
                      placeholder="Search videos..."
                      value={searchVid}
                      onChange={(e) => setSearchVid(e.target.value)}
                      className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                    />
                  </div>
                  <Button onClick={() => openVidDialog(null)} className="bg-[#D45B5B] hover:bg-[#B54545] text-white rounded-[10px] h-9">
                    <Plus className="w-4 h-4 mr-1" /> Add
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Title</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Urgency</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Pinned</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Visibility</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVids.map((vid) => (
                      <tr key={vid.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-3 font-medium text-[#1A2744] flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-[#D45B5B] shrink-0" />
                          {vid.title}
                        </td>
                        <td className="py-3 px-3">{getUrgencyBadge(vid.urgencyLevel)}</td>
                        <td className="py-3 px-3">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => togglePin(vid.id)}>
                            {vid.pinStatus ? <Pin className="w-4 h-4 text-[#C49A2A]" /> : <PinOff className="w-4 h-4 text-[#7A8599]" />}
                          </Button>
                        </td>
                        <td className="py-3 px-3 text-[#7A8599]">
                          <Calendar className="w-3.5 h-3.5 inline mr-1" />
                          {vid.scheduledVisibility}
                        </td>
                        <td className="py-3 px-3">{getStatusBadge(vid.status)}</td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => openVidDialog(vid)}>
                              <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteVid(vid.id)}>
                              <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredVids.length === 0 && (
                      <tr><td colSpan={6} className="py-8 text-center text-[#7A8599]">No urgent videos found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Recommendation Dialog */}
      <Dialog open={recDialogOpen} onOpenChange={setRecDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editingRec ? 'Edit Recommendation' : 'Add Recommendation'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Title</Label>
              <Input value={recForm.title} onChange={(e) => setRecForm({ ...recForm, title: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                <Input value={recForm.category} onChange={(e) => setRecForm({ ...recForm, category: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Priority</Label>
                <Select value={recForm.priority} onValueChange={(v: 'High' | 'Medium' | 'Low') => setRecForm({ ...recForm, priority: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Target Group</Label>
              <Input value={recForm.targetGroup} onChange={(e) => setRecForm({ ...recForm, targetGroup: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Scheduled Date</Label>
                <Input type="date" value={recForm.scheduledDate} onChange={(e) => setRecForm({ ...recForm, scheduledDate: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Expiry Date</Label>
                <Input type="date" value={recForm.expiry} onChange={(e) => setRecForm({ ...recForm, expiry: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
              <Select value={recForm.status} onValueChange={(v: Recommendation['status']) => setRecForm({ ...recForm, status: v })}>
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Scheduled">Scheduled</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRecDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={saveRec} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Urgent Video Dialog */}
      <Dialog open={vidDialogOpen} onOpenChange={setVidDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editingVid ? 'Edit Urgent Video' : 'Add Urgent Video'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Video Title</Label>
              <Input value={vidForm.title} onChange={(e) => setVidForm({ ...vidForm, title: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Urgency Level</Label>
                <Select value={vidForm.urgencyLevel} onValueChange={(v: UrgentVideo['urgencyLevel']) => setVidForm({ ...vidForm, urgencyLevel: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="Important">Important</SelectItem>
                    <SelectItem value="Informational">Informational</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
                <Select value={vidForm.status} onValueChange={(v: UrgentVideo['status']) => setVidForm({ ...vidForm, status: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                    <SelectItem value="Live">Live</SelectItem>
                    <SelectItem value="Expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Scheduled Visibility</Label>
              <Input value={vidForm.scheduledVisibility} onChange={(e) => setVidForm({ ...vidForm, scheduledVisibility: e.target.value })} placeholder="e.g. 2026-06-05 to 2026-06-20" className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setVidDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={saveVid} className="bg-[#D45B5B] hover:bg-[#B54545] text-white rounded-[10px]">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
