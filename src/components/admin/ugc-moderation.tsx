'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Eye,
  MapPin,
  Calendar,
  AlertTriangle,
  Play,
  Globe,
  Tag,
  Plus,
  X,
  ChevronDown,
  Video,
} from 'lucide-react';
import { ugcSubmissions, ugcLanguages, ugcTagOptions, type UGCSubmission } from './data';

const statusBadgeClass: Record<string, string> = {
  Pending: 'badge-pending',
  Approved: 'badge-approved',
  Rejected: 'badge-rejected',
  'Under Review': 'badge-review',
};

const reviewParamDefs = [
  { key: 'brandCompliance', label: 'Brand Compliance' },
  { key: 'productAccuracy', label: 'Product Accuracy' },
  { key: 'videoQuality', label: 'Video Quality' },
  { key: 'languageAppropriateness', label: 'Language Appropriateness' },
  { key: 'competitiveClaims', label: 'Competitive Claims' },
  { key: 'legalCompliance', label: 'Legal Compliance' },
] as const;

type ReviewScores = Record<string, number>;

const defaultScores: ReviewScores = {
  brandCompliance: 5,
  productAccuracy: 5,
  videoQuality: 5,
  languageAppropriateness: 5,
  competitiveClaims: 5,
  legalCompliance: 5,
};

export default function UGCModeration() {
  const { toast } = useToast();
  const [data, setData] = useState<UGCSubmission[]>(ugcSubmissions);
  const [activeTab, setActiveTab] = useState('pending');
  const [search, setSearch] = useState('');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [reviewing, setReviewing] = useState<UGCSubmission | null>(null);
  const [scores, setScores] = useState<ReviewScores>(defaultScores);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejecting, setRejecting] = useState<UGCSubmission | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // Editable fields in review dialog
  const [editLanguage, setEditLanguage] = useState('');
  const [editTags, setEditTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [tagDropdownOpen, setTagDropdownOpen] = useState(false);

  const pendingSubs = data.filter((s) => s.status === 'Pending' || s.status === 'Under Review');
  const historySubs = data.filter((s) => s.status === 'Approved' || s.status === 'Rejected');

  const filteredPending = pendingSubs.filter((s) =>
    s.championName.toLowerCase().includes(search.toLowerCase()) ||
    s.videoTitle.toLowerCase().includes(search.toLowerCase())
  );

  const filteredHistory = historySubs.filter((s) =>
    s.championName.toLowerCase().includes(search.toLowerCase()) ||
    s.videoTitle.toLowerCase().includes(search.toLowerCase())
  );

  const openReview = (sub: UGCSubmission) => {
    setReviewing(sub);
    setScores(sub.reviewParams ? { ...sub.reviewParams } : { ...defaultScores });
    setEditLanguage(sub.language);
    setEditTags([...sub.tags]);
    setTagInput('');
    setTagDropdownOpen(false);
    setReviewDialogOpen(true);
  };

  const handleAddTag = (tag: string) => {
    if (!editTags.includes(tag)) {
      setEditTags([...editTags, tag]);
    }
    setTagDropdownOpen(false);
  };

  const handleRemoveTag = (tag: string) => {
    setEditTags(editTags.filter((t) => t !== tag));
  };

  const handleTagInputChange = (value: string) => {
    setTagInput(value);
    setTagDropdownOpen(value.length > 0);
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
      if (!editTags.includes(newTag)) {
        setEditTags([...editTags, newTag]);
      }
      setTagInput('');
      setTagDropdownOpen(false);
    }
  };

  const filteredTagOptions = ugcTagOptions.filter(
    (tag) =>
      !editTags.includes(tag) &&
      tag.includes(tagInput.toLowerCase())
  );

  const updateSubmissionFields = (id: number, updates: Partial<UGCSubmission>) => {
    setData(data.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const handleApprove = () => {
    if (!reviewing) return;
    setData(data.map((s) =>
      s.id === reviewing.id
        ? {
            ...s,
            status: 'Approved' as const,
            reviewParams: { ...scores } as UGCSubmission['reviewParams'],
            language: editLanguage,
            tags: [...editTags],
          }
        : s
    ));
    setReviewDialogOpen(false);
    toast({ title: 'UGC Approved', description: `${reviewing.videoTitle} has been approved.` });
  };

  const openReject = (sub: UGCSubmission) => {
    setRejecting(sub);
    setRejectReason('');
    setRejectDialogOpen(true);
  };

  const handleReject = () => {
    if (!rejecting) return;
    setData(data.map((s) =>
      s.id === rejecting.id
        ? { ...s, status: 'Rejected' as const, rejectReason }
        : s
    ));
    setRejectDialogOpen(false);
    setReviewDialogOpen(false);
    toast({ title: 'UGC Rejected', description: `${rejecting.videoTitle} has been rejected.` });
  };

  const handleSaveEdits = () => {
    if (!reviewing) return;
    updateSubmissionFields(reviewing.id, { language: editLanguage, tags: [...editTags] });
    toast({ title: 'Changes Saved', description: `Language and tags updated for "${reviewing.videoTitle}".` });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">UGC Moderation</h2>
        <p className="text-sm text-[#7A8599] mt-1">Review and moderate user-generated content submissions.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Pending Review', value: pendingSubs.length, color: '#C49A2A' },
          { label: 'Under Review', value: data.filter((s) => s.status === 'Under Review').length, color: '#6BA5C4' },
          { label: 'Approved', value: data.filter((s) => s.status === 'Approved').length, color: '#5E9A64' },
          { label: 'Rejected', value: data.filter((s) => s.status === 'Rejected').length, color: '#D45B5B' },
        ].map((stat) => (
          <Card key={stat.label} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
              <p className="text-[10px] text-[#7A8599] mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between gap-3">
          <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px]">
            <TabsTrigger value="pending" className="data-[state=active]:bg-[#C49A2A] data-[state=active]:text-white rounded-[8px]">
              <Clock className="w-4 h-4 mr-1.5" /> Pending Review
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px]">
              <ShieldCheck className="w-4 h-4 mr-1.5" /> History
            </TabsTrigger>
          </TabsList>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
            <Input
              placeholder="Search submissions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
            />
          </div>
        </div>

        <TabsContent value="pending" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredPending.map((sub) => (
              <Card key={sub.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-20 h-14 rounded-[10px] bg-[#F5EFE3] flex items-center justify-center shrink-0 relative overflow-hidden">
                      <Video className="w-6 h-6 text-[#7A8599]" />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                        <Play className="w-5 h-5 text-white fill-white" />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-[#1A2744] text-sm truncate">{sub.videoTitle}</h3>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold mt-1 ${statusBadgeClass[sub.status]}`}>
                        {sub.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <Avatar className="w-7 h-7">
                      <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] font-semibold">
                        {sub.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-xs font-medium text-[#1A2744]">{sub.championName}</p>
                      <div className="flex items-center gap-2 text-[10px] text-[#7A8599]">
                        <span className="flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5" />{sub.region}</span>
                        <span className="flex items-center gap-0.5"><Calendar className="w-2.5 h-2.5" />{sub.submissionDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Language & Tags info on card */}
                  <div className="flex items-center gap-2 mb-3 text-[10px]">
                    <span className="flex items-center gap-1 text-[#6BA5C4]">
                      <Globe className="w-3 h-3" /> {sub.language}
                    </span>
                    <span className="text-[#E8E0D4]">|</span>
                    <div className="flex items-center gap-1 flex-wrap">
                      <Tag className="w-3 h-3 text-[#7A8599]" />
                      {sub.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="bg-[#F5EFE3] text-[#7A8599] px-1.5 py-0.5 rounded-full text-[9px]">
                          {tag}
                        </span>
                      ))}
                      {sub.tags.length > 2 && (
                        <span className="text-[#7A8599]">+{sub.tags.length - 2}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => openReview(sub)}
                      className="flex-1 bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-8 text-xs"
                    >
                      <Eye className="w-3.5 h-3.5 mr-1" /> Review
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => openReject(sub)}
                      className="border-[#D45B5B] text-[#D45B5B] hover:bg-[#FDE8E8] rounded-[10px] h-8 text-xs"
                    >
                      <XCircle className="w-3.5 h-3.5 mr-1" /> Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredPending.length === 0 && (
              <div className="col-span-full py-12 text-center text-[#7A8599]">No pending submissions.</div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D4]">
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Champion</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Video Title</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Language</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Tags</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Region</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Date</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Status</th>
                      <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHistory.map((sub) => (
                      <tr key={sub.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[9px] font-semibold">{sub.avatar}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-[#1A2744] text-xs">{sub.championName}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#1A2744] text-xs">{sub.videoTitle}</td>
                        <td className="py-3 px-4">
                          <span className="flex items-center gap-1 text-[#6BA5C4] text-xs">
                            <Globe className="w-3 h-3" /> {sub.language}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1 flex-wrap">
                            {sub.tags.map((tag) => (
                              <span key={tag} className="bg-[#F5EFE3] text-[#7A8599] px-1.5 py-0.5 rounded-full text-[9px]">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#7A8599] text-xs">{sub.region}</td>
                        <td className="py-3 px-4 text-[#7A8599] text-xs">{sub.submissionDate}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[sub.status]}`}>{sub.status}</span>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#7A8599] max-w-[200px]">
                          {sub.status === 'Rejected' && sub.rejectReason ? (
                            <span className="flex items-start gap-1 text-[#D45B5B]">
                              <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
                              {sub.rejectReason}
                            </span>
                          ) : sub.reviewParams ? (
                            <span className="text-[#5E9A64]">
                              Avg: {Math.round(Object.values(sub.reviewParams).reduce((a, b) => a + b, 0) / Object.values(sub.reviewParams).length)}/10
                            </span>
                          ) : '-'}
                        </td>
                      </tr>
                    ))}
                    {filteredHistory.length === 0 && (
                      <tr><td colSpan={8} className="py-8 text-center text-[#7A8599]">No history found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Review Dialog */}
      <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744] text-lg">Review UGC Submission</DialogTitle>
          </DialogHeader>
          {reviewing && (
            <div className="space-y-5 py-2">
              {/* Video Player Section */}
              <div className="bg-black rounded-[10px] overflow-hidden">
                <video
                  key={reviewing.videoUrl}
                  className="w-full aspect-video object-contain"
                  controls
                  preload="metadata"
                  poster=""
                >
                  <source src={reviewing.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Video Info */}
              <div className="bg-[#F5EFE3] rounded-[10px] p-4">
                <p className="font-semibold text-[#1A2744] text-sm">{reviewing.videoTitle}</p>
                <p className="text-xs text-[#7A8599] mt-1">by {reviewing.championName} &bull; {reviewing.region} &bull; {reviewing.submissionDate}</p>
              </div>

              {/* Editable Language */}
              <div className="space-y-2">
                <Label className="text-[#1A2744] text-sm font-medium flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#6BA5C4]" /> Language
                </Label>
                <Select value={editLanguage} onValueChange={setEditLanguage}>
                  <SelectTrigger className="w-full bg-white border-[#E8E0D4] rounded-[10px] h-9 text-sm">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E8E0D4] rounded-[10px]">
                    {ugcLanguages.map((lang) => (
                      <SelectItem key={lang} value={lang} className="text-sm">
                        {lang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Editable Tags */}
              <div className="space-y-2">
                <Label className="text-[#1A2744] text-sm font-medium flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-[#7A8599]" /> Tags
                </Label>
                <div className="bg-white border border-[#E8E0D4] rounded-[10px] p-3 space-y-2">
                  {/* Current tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {editTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-[#E6F2E8] text-[#3D6B42] text-xs px-2.5 py-1 rounded-full gap-1 pr-1 cursor-default"
                      >
                        {tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-0.5 hover:bg-[#3D6B42] hover:text-white rounded-full p-0.5 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                    {editTags.length === 0 && (
                      <span className="text-xs text-[#7A8599] italic">No tags added yet</span>
                    )}
                  </div>

                  {/* Tag input with dropdown */}
                  <div className="relative">
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Input
                          placeholder="Search or type to add tag..."
                          value={tagInput}
                          onChange={(e) => handleTagInputChange(e.target.value)}
                          onKeyDown={handleTagInputKeyDown}
                          className="h-8 text-xs bg-[#F5EFE3] border-[#E8E0D4] rounded-[8px] pr-8"
                        />
                        <Plus className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7A8599]" />
                      </div>
                    </div>
                    {/* Tag dropdown suggestions */}
                    {tagDropdownOpen && filteredTagOptions.length > 0 && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#E8E0D4] rounded-[10px] shadow-lg z-50 max-h-32 overflow-y-auto">
                        {filteredTagOptions.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => handleAddTag(tag)}
                            className="w-full text-left px-3 py-1.5 text-xs text-[#1A2744] hover:bg-[#F5EFE3] transition-colors"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Separator */}
              <div className="border-t border-[#E8E0D4]" />

              {/* Review Scores */}
              <div>
                <h4 className="text-sm font-semibold text-[#1A2744] mb-3">Review Parameters</h4>
                <div className="space-y-4">
                  {reviewParamDefs.map((param) => (
                    <div key={param.key} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label className="text-[#1A2744] text-sm font-medium">{param.label}</Label>
                        <span className="text-sm font-bold text-[#5E9A64]">{scores[param.key] || 5}/10</span>
                      </div>
                      <Slider
                        value={[scores[param.key] || 5]}
                        onValueChange={(v) => setScores({ ...scores, [param.key]: v[0] })}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <Button onClick={handleApprove} className="flex-1 bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">
                  <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                </Button>
                <Button
                  variant="outline"
                  onClick={handleSaveEdits}
                  className="flex-1 border-[#6BA5C4] text-[#6BA5C4] hover:bg-[#E1EFF6] rounded-[10px]"
                >
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setReviewDialogOpen(false);
                    openReject(reviewing);
                  }}
                  className="flex-1 border-[#D45B5B] text-[#D45B5B] hover:bg-[#FDE8E8] rounded-[10px]"
                >
                  <XCircle className="w-4 h-4 mr-1" /> Reject
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">Reject UGC Submission</DialogTitle>
          </DialogHeader>
          {rejecting && (
            <div className="space-y-4 py-2">
              <div className="bg-[#FDE8E8] rounded-[10px] p-3">
                <p className="font-semibold text-[#D45B5B] text-sm">{rejecting.videoTitle}</p>
                <p className="text-xs text-[#7A8599] mt-1">by {rejecting.championName}</p>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Reason for Rejection</Label>
                <Textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Provide a clear reason for the rejection..."
                  className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[100px]"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={handleReject} className="bg-[#D45B5B] hover:bg-[#B54545] text-white rounded-[10px]">Reject</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
