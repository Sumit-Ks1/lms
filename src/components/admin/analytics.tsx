'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  BookOpen,
  Film,
  Package,
  Users,
  Trophy,
  MapPin,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  moduleCompletionRates,
  quizPassRates,
  timeSpentPerModule,
  topPerformingReels,
  productViewCounts,
  searchTrends,
  xpDistribution,
  regionalPerformance,
  leaderboardSnapshot,
} from './data';

const barConfig: ChartConfig = {
  rate: { label: 'Completion Rate (%)', color: '#5E9A64' },
  passRate: { label: 'Pass Rate (%)', color: '#6BA5C4' },
  avgMinutes: { label: 'Avg Minutes', color: '#C49A2A' },
  views: { label: 'Views', color: '#5E9A64' },
  count: { label: 'Count', color: '#5E9A64' },
  champions: { label: 'Champions', color: '#5E9A64' },
};

const lineConfig: ChartConfig = {
  likes: { label: 'Likes', color: '#C49A2A' },
  shares: { label: 'Shares', color: '#8B5FBF' },
};

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('learning');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Analytics</h2>
        <p className="text-sm text-[#7A8599] mt-1">Comprehensive analytics across learning, reels, catalog, and champions.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#FFF8ED] border border-[#E8E0D4] rounded-[10px]">
          <TabsTrigger value="learning" className="data-[state=active]:bg-[#5E9A64] data-[state=active]:text-white rounded-[8px]">
            <BookOpen className="w-4 h-4 mr-1.5" /> Learning
          </TabsTrigger>
          <TabsTrigger value="reels" className="data-[state=active]:bg-[#6BA5C4] data-[state=active]:text-white rounded-[8px]">
            <Film className="w-4 h-4 mr-1.5" /> Reels
          </TabsTrigger>
          <TabsTrigger value="catalog" className="data-[state=active]:bg-[#C49A2A] data-[state=active]:text-white rounded-[8px]">
            <Package className="w-4 h-4 mr-1.5" /> Catalog
          </TabsTrigger>
          <TabsTrigger value="champions" className="data-[state=active]:bg-[#8B5FBF] data-[state=active]:text-white rounded-[8px]">
            <Users className="w-4 h-4 mr-1.5" /> Champions
          </TabsTrigger>
        </TabsList>

        {/* Learning Tab */}
        <TabsContent value="learning" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Module Completion Rates</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[240px] w-full">
                  <BarChart data={moduleCompletionRates} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="module" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="rate" fill="var(--color-rate)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Quiz Pass Rates</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[240px] w-full">
                  <BarChart data={quizPassRates} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="assessment" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="passRate" fill="var(--color-passRate)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Time Spent Per Module</CardTitle>
                <p className="text-xs text-[#7A8599]">Average time in minutes</p>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[240px] w-full">
                  <BarChart data={timeSpentPerModule} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="module" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="avgMinutes" fill="var(--color-avgMinutes)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Learning Path Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 pt-2">
                  {moduleCompletionRates.map((m) => (
                    <div key={m.module} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#1A2744] font-medium">{m.module}</span>
                        <span className="text-[#5E9A64] font-semibold">{m.rate}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#E8E0D4] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#5E9A64] to-[#6BA5C4] transition-all duration-500"
                          style={{ width: `${m.rate}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reels Tab */}
        <TabsContent value="reels" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Top Performing Reels</CardTitle>
                <p className="text-xs text-[#7A8599]">Views, likes, and shares</p>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{ ...barConfig, ...lineConfig }} className="h-[260px] w-full">
                  <BarChart data={topPerformingReels} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="title" tick={{ fontSize: 9, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="views" fill="#5E9A64" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="likes" fill="#C49A2A" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="shares" fill="#8B5FBF" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Reel Engagement Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={lineConfig} className="h-[260px] w-full">
                  <LineChart data={topPerformingReels} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="title" tick={{ fontSize: 9, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="likes" stroke="var(--color-likes)" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="shares" stroke="var(--color-shares)" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Catalog Tab */}
        <TabsContent value="catalog" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Product View Counts</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[260px] w-full">
                  <BarChart data={productViewCounts} layout="vertical" margin={{ top: 5, right: 20, left: 60, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis type="number" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis dataKey="product" type="category" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="views" fill="#5E9A64" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Search Trends</CardTitle>
                <p className="text-xs text-[#7A8599]">Top search terms by frequency</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 pt-2">
                  {searchTrends.map((trend, index) => (
                    <div key={trend.term} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#F5EFE3] flex items-center justify-center text-[10px] font-bold text-[#7A8599] shrink-0">
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-[#1A2744]">{trend.term}</span>
                          <span className="text-[10px] text-[#7A8599]">{trend.count} searches</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E8E0D4] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#C49A2A]"
                            style={{ width: `${(trend.count / searchTrends[0].count) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm lg:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Pitch Effectiveness</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { product: 'Ortho Pro', effectiveness: 87, trend: '+12%' },
                    { product: 'DreamLite', effectiveness: 79, trend: '+8%' },
                    { product: 'Spine Guard', effectiveness: 72, trend: '+5%' },
                    { product: 'Latex Plus', effectiveness: 68, trend: '+3%' },
                    { product: 'Spring Comfort', effectiveness: 61, trend: '-2%' },
                    { product: 'Dignity', effectiveness: 54, trend: '+1%' },
                  ].map((item) => (
                    <div key={item.product} className="bg-[#F5EFE3] rounded-[10px] p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-[#1A2744]">{item.product}</span>
                        <span className={`text-[10px] font-semibold ${item.trend.startsWith('+') ? 'text-[#5E9A64]' : 'text-[#D45B5B]'}`}>
                          {item.trend}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#E8E0D4] overflow-hidden">
                        <div className="h-full rounded-full bg-[#5E9A64]" style={{ width: `${item.effectiveness}%` }} />
                      </div>
                      <p className="text-[10px] text-[#7A8599] mt-1">{item.effectiveness}% effectiveness</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Champions Tab */}
        <TabsContent value="champions" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* XP Distribution */}
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">XP Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={barConfig} className="h-[240px] w-full">
                  <BarChart data={xpDistribution} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E0D4" />
                    <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#7A8599' }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="champions" fill="var(--color-champions)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Regional Performance */}
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-[#1A2744]">Regional Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 pt-2">
                  {regionalPerformance.map((region) => (
                    <div key={region.region} className="bg-[#F5EFE3] rounded-[10px] p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#6BA5C4]" />
                          <span className="text-sm font-semibold text-[#1A2744]">{region.region}</span>
                        </div>
                        <span className="text-xs text-[#7A8599]">{region.activeChampions} champions</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-[10px] text-[#7A8599]">Avg XP</p>
                          <p className="text-sm font-bold text-[#C49A2A]">{region.avgXP.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[#7A8599]">Completion</p>
                          <p className="text-sm font-bold text-[#5E9A64]">{region.completionRate}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard */}
            <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm lg:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#C49A2A]" />
                  <CardTitle className="text-base font-semibold text-[#1A2744]">Leaderboard Snapshot</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#E8E0D4]">
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Rank</th>
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Champion</th>
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">XP</th>
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Region</th>
                        <th className="text-left py-3 px-4 text-[#7A8599] font-medium text-xs">Badges</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaderboardSnapshot.map((entry) => (
                        <tr key={entry.rank} className="border-b border-[#E8E0D4]/50 hover:bg-[#F5EFE3]/50">
                          <td className="py-3 px-4">
                            <span className={`w-7 h-7 rounded-full inline-flex items-center justify-center text-xs font-bold ${
                              entry.rank === 1 ? 'bg-[#FFF6DC] text-[#C49A2A]' :
                              entry.rank === 2 ? 'bg-[#E8E0D4] text-[#7A8599]' :
                              entry.rank === 3 ? 'bg-[#FDE8E8] text-[#D45B5B]' :
                              'bg-[#F5EFE3] text-[#7A8599]'
                            }`}>
                              {entry.rank}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <Avatar className="w-7 h-7">
                                <AvatarFallback className="bg-[#E6F2E8] text-[#5E9A64] text-[10px] font-semibold">
                                  {entry.name.split(' ').map((n) => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium text-[#1A2744]">{entry.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="flex items-center gap-1 text-[#C49A2A] font-semibold">
                              <Zap className="w-3.5 h-3.5" />{entry.xp.toLocaleString()}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-[#7A8599]">{entry.region}</td>
                          <td className="py-3 px-4 text-[#7A8599]">{entry.badges}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
