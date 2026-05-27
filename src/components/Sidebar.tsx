/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Terminal, BarChart2, ShieldAlert, Cpu, Layers, Disc, Globe, Settings,
  MessageSquare, Radio, Cloud, BookOpen, Key, Users, Sliders, Calendar,
  CreditCard, GitBranch, Inbox, FileCode, Layout, Compass, ShoppingCart
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  telemetry: {
    status: string;
    cpuUsage: number;
    memoryUsage: number;
  };
  zoomLevel: number;
  onZoomChange: (zoom: number) => void;
}

export default function Sidebar({ 
  currentView, 
  onViewChange, 
  telemetry,
  zoomLevel,
  onZoomChange
}: SidebarProps) {
  const sections = [
    {
      title: 'PUBLISHED',
      items: [
        { id: 'overview', label: 'Overview / Workspace', icon: Layers },
        { id: 'logs', label: 'Logs Stream', icon: Terminal },
        { id: 'analysis', label: 'Analysis & Metrics', icon: BarChart2 },
        { id: 'domain', label: 'Domain & Ingress', icon: Globe },
        { id: 'resources', label: 'Configure Resources', icon: Cpu },
      ]
    },
    {
      title: 'RKIX HUB & ECOSYSTEM',
      items: [
        { id: 'rkix-hub', label: 'RKix Hub (Central Core)', icon: Compass, badge: 'Hub' },
        { id: 'templates', label: 'Trang mẫu (Templates)', icon: Layout },
        { id: 'library-store', label: 'Cửa hàng thư viện', icon: ShoppingCart, badge: 'Pack' },
      ]
    },
    {
      title: 'SESSIONS & FLOWS',
      items: [
        { id: 'kanban', label: 'Tasks (Kanban)', icon: Disc, badge: 'D&D' },
        { id: 'chat', label: 'Ask RKix.ai', icon: MessageSquare, badge: 'Live' },
        { id: 'automations', label: 'Automations', icon: Radio },
        { id: 'wiki', label: 'DeepWiki', icon: BookOpen },
        { id: 'schedules', label: 'Schedules', icon: Calendar },
      ]
    },
    {
      title: 'ENVIRONMENT',
      items: [
        { id: 'repositories', label: 'Repositories', icon: GitBranch },
        { id: 'knowledge', label: 'Knowledge Base', icon: Inbox },
        { id: 'playbooks', label: 'Playbooks', icon: FileCode },
        { id: 'secrets', label: 'Secrets & Keys', icon: Key },
      ]
    },
    {
      title: 'PERSONAL',
      items: [
        { id: 'preferences', label: 'Preferences', icon: Sliders },
        { id: 'organization', label: 'Organization (AuRen_Thi)', icon: Users },
      ]
    },
    {
      title: 'BILLING & PROFILE',
      items: [
        { id: 'plans', label: 'Plans & Billing', icon: CreditCard },
        { id: 'usage', label: 'Usage & Limits', icon: Cpu },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-[#09090b] border-r border-zinc-800 flex flex-col h-full text-zinc-300 select-none">
      {/* Header Profile / Logo */}
      <div className="p-6 flex items-center gap-3 border-b border-zinc-800 bg-[#09090b]">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold text-lg italic text-black/99 shrink-0">R</div>
        <div>
          <span className="font-semibold text-base tracking-tight text-white block animate-pulse">RKix.ai</span>
          <span className="text-[11px] font-mono text-zinc-500 block animate-fade-in">auren_thi@workspace</span>
        </div>
      </div>

      {/* Navigation list */}
      <div className="flex-1 overflow-y-auto py-6 space-y-6 px-3 custom-scrollbar text-xs">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-2">
            <h3 className="px-3 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider mb-2">
              {section.title}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all text-left focus-ring cursor-pointer ${
                      isActive 
                        ? 'bg-zinc-800 text-white font-semibold shadow-xs border-l-2 border-accent' 
                        : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-accent' : 'text-zinc-500'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="text-[9px] font-mono tracking-tighter px-2 py-0.5 rounded-md bg-zinc-750 text-zinc-300 font-semibold uppercase">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Visual Workspace Zoom Level Controller */}
      <div className="px-4 py-3 border-t border-zinc-850 bg-[#070709] space-y-2">
        <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-wider text-zinc-500 font-mono select-none">
          <span className="flex items-center gap-1.5 matches-glow">
            <Sliders className="w-3.5 h-3.5 text-accent shrink-0" />
            UI Zoom Density
          </span>
          <span className="text-accent font-extrabold font-mono">{Math.round(zoomLevel * 100)}%</span>
        </div>
        
        <div className="grid grid-cols-4 gap-1 p-0.5 bg-zinc-950 border border-zinc-850 rounded-lg text-[9px] font-mono font-semibold">
          {[0.75, 0.85, 1.0, 1.15].map((level) => {
            const isActive = Math.abs(zoomLevel - level) < 0.02;
            const labelMap: Record<number, string> = {
              0.75: '75%',
              0.85: '85%',
              1.0: '100%',
              1.15: '115%',
            };
            return (
              <button
                key={level}
                type="button"
                onClick={() => onZoomChange(level)}
                className={`py-1.5 rounded-md text-center transition-all cursor-pointer font-bold ${
                  isActive
                    ? 'bg-accent text-zinc-950 font-black shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                {labelMap[level]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Telemetry Status Footer */}
      <div className="p-4 border-t border-zinc-800 bg-[#09090b] space-y-4">
        <div className="flex items-center gap-3 px-1">
          <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold font-mono text-zinc-300 border border-zinc-750">A</div>
          <div className="text-xs">
            <p className="font-semibold text-zinc-300 leading-tight">AuRen_Thi</p>
            <p className="text-[10px] text-zinc-500">Personal Account</p>
          </div>
        </div>

        <div className="pt-3 border-t border-zinc-800/80 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-zinc-500">Sandbox:</span>
            <span className="flex items-center gap-2 text-emerald-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {telemetry.status}
            </span>
          </div>
          <div className="space-y-1.5 text-[10px] font-mono text-zinc-500">
            <div className="flex justify-between">
              <span>CPU Core:</span>
              <span>{telemetry.cpuUsage}%</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-1 overflow-hidden">
              <div 
                className="bg-accent h-1 transition-all duration-500" 
                style={{ width: `${telemetry.cpuUsage}%` }} 
              />
            </div>
            <div className="flex justify-between pt-1">
              <span>Memory:</span>
              <span>{telemetry.memoryUsage}%</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-1 overflow-hidden">
              <div 
                className="bg-accent h-1 transition-all duration-500" 
                style={{ width: `${telemetry.memoryUsage}%` }} 
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
