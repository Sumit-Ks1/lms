'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  Award,
  Zap,
  Star,
  HelpCircle,
  Brain,
  ListChecks,
  ClipboardList,
} from 'lucide-react';
import { assessments, xpRules, type Assessment, type XPRule } from './data';

const typeIcon: Record<string, React.ElementType> = {
  Quiz: HelpCircle,
  Flashcard: Brain,
  MCQ: ListChecks,
  Scenario: ClipboardList,
};

const statusBadgeClass: Record<string, string> = {
  Active: 'badge-approved',
  Draft: 'badge-draft',
  Archived: 'badge-archived',
};

export default function AssessmentsRewards() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('assessments');
  const [search, setSearch] = useState('');
  const [assessData, setAssessData] = useState<Assessment[]>(assessments);
  const [xpData, setXpData] = useState<XPRule[]>(xpRules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Assessment | null>(null);
  const [form, setForm] = useState({
    title: '', type: 'Quiz' as Assessment['type'], module: '',
    questionsCount: 10, passPercent: 70, xpReward: 50,
    status: 'Draft' as Assessment['status'],
  });

  const filteredAssess = assessData.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.module.toLowerCase().includes(search.toLowerCase())
  );

  const openDialog = (a: Assessment | null) => {
    setEditing(a);
    if (a) {
      setForm({
        title: a.title, type: a.type, module: a.module,
        questionsCount: a.questionsCount, passPercent: a.passPercent,
        xpReward: a.xpReward, status: a.status,
      });
    } else {
      setForm({ title: '', type: 'Quiz', module: '', questionsCount: 10, passPercent: 70, xpReward: 50, status: 'Draft' });
    }
    setDialogOpen(true);
  };

  const save = () => {
    if (editing) {
      setAssessData(assessData.map((a) => a.id === editing.id ? { ...a, ...form } : a));
      toast({ title: 'Assessment updated', description: `${form.title} has been updated.` });
    } else {
      const newA: Assessment = { id: Date.now(), ...form };
      setAssessData([...assessData, newA]);
      toast({ title: 'Assessment created', description: `${form.title} has been created.` });
    }
    setDialogOpen(false);
  };

  const deleteAssess = (id: number) => {
    setAssessData(assessData.filter((a) => a.id !== id));
    toast({ title: 'Assessment deleted' });
  };

  const toggleXPRule = (id: number) => {
    setXpData(xpData.map((r) => r.id === id ? { ...r, active: !r.active } : r));
    toast({ title: 'XP rule status updated' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Assessments & Rewards</h2>
        <p className="text-sm text-[#7A8599] mt-1">Manage assessments, quizzes, and XP reward rules.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px]">
          <TabsTrigger value="assessments" className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px]">
            <Award className="w-4 h-4 mr-1.5" /> Assessments
          </TabsTrigger>
          <TabsTrigger value="xp" className="data-[state=active]:bg-[#C49A2A] data-[state=active]:text-white rounded-[8px]">
            <Zap className="w-4 h-4 mr-1.5" /> XP & Rewards
          </TabsTrigger>
        </TabsList>

        <TabsContent value="assessments" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Assessments</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                    <Input
                      placeholder="Search assessments..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                    />
                  </div>
                  <Button onClick={() => openDialog(null)} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9">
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
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Type</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Module</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Questions</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Pass %</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">XP</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-right py-3 px-3 text-[#7A8599] font-medium text-xs">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAssess.map((a) => {
                      const Icon = typeIcon[a.type] || HelpCircle;
                      return (
                        <tr key={a.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-[8px] bg-[#F0E6F8] flex items-center justify-center shrink-0">
                                <Icon className="w-3.5 h-3.5 text-[#8B5FBF]" />
                              </div>
                              <span className="font-medium text-[#1A2744]">{a.title}</span>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-[#7A8599]">{a.type}</td>
                          <td className="py-3 px-3 text-[#7A8599] max-w-[180px] truncate">{a.module}</td>
                          <td className="py-3 px-3 text-[#7A8599]">{a.questionsCount}</td>
                          <td className="py-3 px-3 text-[#7A8599]">{a.passPercent}%</td>
                          <td className="py-3 px-3">
                            <span className="inline-flex items-center gap-1 text-[#C49A2A] font-semibold text-xs">
                              <Star className="w-3 h-3" />{a.xpReward}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[a.status]}`}>{a.status}</span>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#E1EFF6]" onClick={() => openDialog(a)}>
                                <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-[#FDE8E8]" onClick={() => deleteAssess(a.id)}>
                                <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredAssess.length === 0 && (
                      <tr><td colSpan={8} className="py-8 text-center text-[#7A8599]">No assessments found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="xp" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-[#1A2744]">XP & Reward Rules</CardTitle>
              <p className="text-xs text-[#7A8599]">Define XP points and reward points for champion actions.</p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Action</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">XP Points</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Reward Points</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Frequency</th>
                      <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Active</th>
                    </tr>
                  </thead>
                  <tbody>
                    {xpData.map((rule) => (
                      <tr key={rule.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-3 font-medium text-[#1A2744]">{rule.action}</td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 text-[#C49A2A] font-semibold">
                            <Zap className="w-3.5 h-3.5" />{rule.xpPoints}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 text-[#5E9A64] font-semibold">
                            <Star className="w-3.5 h-3.5" />{rule.rewardPoints}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-[#7A8599]">{rule.frequency}</td>
                        <td className="py-3 px-3">
                          <Switch
                            checked={rule.active}
                            onCheckedChange={() => toggleXPRule(rule.id)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Assessment Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Assessment' : 'Add Assessment'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Type</Label>
                <Select value={form.type} onValueChange={(v: Assessment['type']) => setForm({ ...form, type: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Quiz">Quiz</SelectItem>
                    <SelectItem value="Flashcard">Flashcard</SelectItem>
                    <SelectItem value="MCQ">MCQ</SelectItem>
                    <SelectItem value="Scenario">Scenario</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Module</Label>
                <Input value={form.module} onChange={(e) => setForm({ ...form, module: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Questions</Label>
                <Input type="number" value={form.questionsCount} onChange={(e) => setForm({ ...form, questionsCount: parseInt(e.target.value) || 0 })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Pass %</Label>
                <Input type="number" value={form.passPercent} onChange={(e) => setForm({ ...form, passPercent: parseInt(e.target.value) || 0 })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">XP Reward</Label>
                <Input type="number" value={form.xpReward} onChange={(e) => setForm({ ...form, xpReward: parseInt(e.target.value) || 0 })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
              <Select value={form.status} onValueChange={(v: Assessment['status']) => setForm({ ...form, status: v })}>
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Archived">Archived</SelectItem>
                </SelectContent>
              </Select>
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
