'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import {
  Search,
  Shield,
  ScrollText,
  FileText,
  Users,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { roles, governanceRules, auditLog, type AuditLogEntry } from './data';

export default function Settings() {
  const { toast } = useToast();
  const [auditSearch, setAuditSearch] = useState('');
  const [governanceData, setGovernanceData] = useState(governanceRules);

  const filteredAudit = auditLog.filter((entry) =>
    entry.user.toLowerCase().includes(auditSearch.toLowerCase()) ||
    entry.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
    entry.target.toLowerCase().includes(auditSearch.toLowerCase()) ||
    entry.details.toLowerCase().includes(auditSearch.toLowerCase())
  );

  const toggleGovernance = (id: number) => {
    setGovernanceData(governanceData.map((r) => r.id === id ? { ...r, active: !r.active } : r));
    toast({ title: 'Governance rule updated' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Settings</h2>
        <p className="text-sm text-[#7A8599] mt-1">Manage roles, governance rules, and view audit trail.</p>
      </div>

      {/* Role Management */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#5E9A64]" />
            <CardTitle className="text-base font-semibold text-[#1A2744]">Role Management</CardTitle>
          </div>
          <p className="text-xs text-[#7A8599]">Define access levels and permissions for admin users.</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {roles.map((role) => (
              <div key={role.id} className="bg-[#F5EFE3] rounded-2xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-[#1A2744] text-sm">{role.name}</h3>
                    <p className="text-[10px] text-[#7A8599] mt-0.5">{role.description}</p>
                  </div>
                  <Badge className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] rounded-full">
                    <Users className="w-3 h-3 mr-1" />{role.userCount}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-1">
                  {role.permissions.map((perm) => (
                    <span
                      key={perm}
                      className="px-2 py-0.5 bg-white rounded-full text-[10px] text-[#7A8599] border border-[#E8E0D4]"
                    >
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Governance Rules */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <ScrollText className="w-5 h-5 text-[#C49A2A]" />
            <CardTitle className="text-base font-semibold text-[#1A2744]">Governance Rules</CardTitle>
          </div>
          <p className="text-xs text-[#7A8599]">Platform rules and compliance requirements.</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {governanceData.map((rule) => (
              <div
                key={rule.id}
                className={`flex items-center gap-3 p-3 rounded-[10px] transition-colors ${
                  rule.active ? 'bg-[#F5EFE3]' : 'bg-[#F5EFE3]/50 opacity-60'
                }`}
              >
                <div className="shrink-0">
                  {rule.active ? (
                    <CheckCircle2 className="w-5 h-5 text-[#5E9A64]" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#7A8599]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1A2744]">{rule.rule}</p>
                  <span className="px-1.5 py-0.5 bg-white rounded text-[10px] text-[#7A8599] border border-[#E8E0D4]">
                    {rule.category}
                  </span>
                </div>
                <Switch
                  checked={rule.active}
                  onCheckedChange={() => toggleGovernance(rule.id)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Audit Trail */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#6BA5C4]" />
              <CardTitle className="text-base font-semibold text-[#1A2744]">Audit Trail</CardTitle>
            </div>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
              <Input
                placeholder="Search audit log..."
                value={auditSearch}
                onChange={(e) => setAuditSearch(e.target.value)}
                className="pl-8 h-9 w-64 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D4]">
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Timestamp</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">User</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Action</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Target</th>
                  <th className="text-left py-3 px-3 text-[#7A8599] font-medium text-xs">Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredAudit.map((entry) => (
                  <tr key={entry.id} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50 transition-colors">
                    <td className="py-3 px-3 text-[#7A8599] text-xs whitespace-nowrap">{entry.timestamp}</td>
                    <td className="py-3 px-3 font-medium text-[#1A2744] text-xs">{entry.user}</td>
                    <td className="py-3 px-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        entry.action === 'Rejected' ? 'badge-rejected' :
                        entry.action === 'Published' ? 'badge-published' :
                        entry.action === 'Approved' ? 'badge-approved' :
                        entry.action === 'Created' ? 'badge-pending' :
                        'badge-review'
                      }`}>
                        {entry.action}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-[#1A2744] text-xs max-w-[200px] truncate">{entry.target}</td>
                    <td className="py-3 px-3 text-[#7A8599] text-xs max-w-[250px] truncate">{entry.details}</td>
                  </tr>
                ))}
                {filteredAudit.length === 0 && (
                  <tr><td colSpan={5} className="py-8 text-center text-[#7A8599]">No audit entries found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
