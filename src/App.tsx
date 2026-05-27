/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { 
  Layers, Disc, MessageSquare, Terminal, Key, BarChart2, ShieldAlert, CheckCircle2,
  RefreshCw, Info, HelpCircle, HardDrive, Cpu, Settings, Activity, ArrowRight, Plus,
  Menu
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import KanbanBoard from './components/KanbanBoard';
import TaskModal from './components/TaskModal';
import AgentChat from './components/AgentChat';
import LogsConsole from './components/LogsConsole';
import AnalysisDashboard from './components/AnalysisDashboard';
import SettingsPanel from './components/SettingsPanel';
import RepositoriesPanel from './components/RepositoriesPanel';
import TemplatesPage from './components/TemplatesPage';
import RkixHubPage from './components/RkixHubPage';
import LibraryStorePage from './components/LibraryStorePage';

import { Task, Project, ActivityLog, SecretItem, TaskStatus } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('kanban'); // Default to Tasks review first to showcase Kanban!
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [accentColor, setAccentColor] = useState<string>('blue');
  const [currentLanguage, setCurrentLanguage] = useState<'vi' | 'en' | 'jp'>('vi');
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [secrets, setSecrets] = useState<SecretItem[]>([]);
  const [telemetry, setTelemetry] = useState({
    cpuUsage: 12,
    memoryUsage: 41,
    uptime: 60,
    containerCount: 3,
    status: 'ACTIVE'
  });

  const [zoomLevel, setZoomLevel] = useState<number>(() => {
    const saved = localStorage.getItem('rkix-zoom-level');
    return saved ? parseFloat(saved) : 0.85; // 0.85 defaults to the requested compact zoomed density
  });

  useEffect(() => {
    localStorage.setItem('rkix-zoom-level', zoomLevel.toString());
  }, [zoomLevel]);

  // Global Keyboard shortcuts Alt + N (New Task), Alt + M (Toggle Sidebar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName);
      if (isTyping) return;

      if (e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        handleOpenTaskModal();
      }
      if (e.altKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        if (window.innerWidth < 768) {
          setIsMobileMenuOpen(prev => !prev);
        } else {
          setIsSidebarCollapsed(prev => !prev);
        }
        triggerToast('Chuyển đổi ẩn hiện thanh Sidebar thành công!');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>(undefined);
  const [showTaskModal, setShowTaskModal] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Fetch initial workspace parameters
  const fetchWorkspaceData = async () => {
    try {
      const response = await fetch('/api/workspace');
      if (response.ok) {
        const data = await response.json();
        setProjects(data.projects || []);
        setTasks(data.tasks || []);
        setLogs(data.logs || []);
        setSecrets(data.secrets || []);
      }
    } catch (err) {
      console.error('Failed to retrieve workspace parameters:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch telemetry occasionally
  const fetchTelemetryData = async () => {
    try {
      const response = await fetch('/api/telemetry');
      if (response.ok) {
        const data = await response.json();
        setTelemetry(data);
      }
    } catch (_) {
      // Graceful ignore metric fetching fail
    }
  };

  useEffect(() => {
    fetchWorkspaceData();
    fetchTelemetryData();

    // Recurrent telemetry update
    const interval = setInterval(() => {
      fetchTelemetryData();
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Drag and Drop update
  const handleTaskUpdateStatus = async (taskId: string, newStatus: TaskStatus) => {
    const originalTask = tasks.find(t => t.id === taskId);
    if (!originalTask) return;
    if (originalTask.status === newStatus) return;

    // Optimistic UI update
    const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, status: newStatus, updatedAt: new Date().toISOString() } : t);
    setTasks(updatedTasks);

    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks);
        setProjects(data.projects);
        setLogs(data.logs);
        
        const projName = projects.find(p => p.id === originalTask.projectId)?.name || 'Dự án';
        triggerToast(`Đã dịch chuyển "${originalTask.title}" sang cột [${newStatus.toUpperCase()}]. Đồng bộ tiến độ dự án thành công!`);
      } else {
        fetchWorkspaceData(); // Rollback on error
      }
    } catch (err) {
      console.error('Failed to coordinate task drop:', err);
      fetchWorkspaceData();
    }
  };

  const handleBulkUpdateTasks = async (taskIds: string[], updates: { status?: TaskStatus; assignee?: string }) => {
    try {
      const response = await fetch('/api/tasks/bulk-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: taskIds, ...updates })
      });
      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks);
        setProjects(data.projects);
        setLogs(data.logs);
        triggerToast(`Đã cập nhật hàng loạt thành công ${taskIds.length} công việc!`);
      }
    } catch (err) {
      console.error('Failed to execute bulk update:', err);
    }
  };

  const handleBulkDeleteTasks = async (taskIds: string[]) => {
    try {
      const response = await fetch('/api/tasks/bulk-delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: taskIds })
      });
      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks);
        setProjects(data.projects);
        setLogs(data.logs);
        triggerToast(`Đã xóa hàng loạt thành công ${taskIds.length} công việc.`);
      }
    } catch (err) {
      console.error('Failed to execute bulk delete:', err);
    }
  };

  const handleOpenTaskModal = (task?: Task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const handleCloseTaskModal = () => {
    setSelectedTask(undefined);
    setShowTaskModal(false);
  };

  // Saving Task (New or Edit)
  const handleSaveTask = async (taskData: Partial<Task>) => {
    const isEdit = !!taskData.id;
    try {
      let response;
      if (isEdit) {
        response = await fetch(`/api/tasks/${taskData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData)
        });
      } else {
        response = await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(taskData)
        });
      }

      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks);
        setProjects(data.projects);
        setLogs(data.logs);
        triggerToast(isEdit ? 'Cập nhật thông tin công việc thành công!' : 'Tạo mới công việc và tệp đính kèm thành công!');
      } else {
        const errData = await response.json();
        alert('Có lỗi xảy ra: ' + (errData.error || 'Thao tác thất bại'));
      }
    } catch (err) {
      console.error('Failed to compile saving action:', err);
    }
    handleCloseTaskModal();
  };

  // Deleting Task
  const handleDeleteTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks);
        setProjects(data.projects);
        setLogs(data.logs);
        triggerToast('Đã xóa công việc khỏi danh sách.');
      }
    } catch (err) {
      console.error('Failed to submit erasing query:', err);
    }
  };

  // Clear log console
  const handleClearLogs = async () => {
    try {
      const response = await fetch('/api/logs', { method: 'DELETE' });
      if (response.ok) {
        const data = await response.json();
        setLogs(data);
        triggerToast('Đã dọn dẹp logs terminal.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Trigger self heal simulation
  const handleHealSimulation = async (scenario: string) => {
    try {
      const response = await fetch('/api/agent/self-heal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: scenario })
      });
      if (response.ok) {
        const data = await response.json();
        // Sync logs back in a delay to simulate typing
        setTimeout(() => {
          fetchWorkspaceData();
        }, 1200);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Secrets saving helper
  const handleSaveSecret = async (key: string, value: string, desc: string) => {
    try {
      const response = await fetch('/api/secrets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value, description: desc })
      });
      if (response.ok) {
        const data = await response.json();
        setSecrets(data.secrets);
        triggerToast(`Đã lưu biến môi trường ${key} thành công!`);
      } else {
        const errData = await response.json();
        alert(errData.error || 'Failed to save secret');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Render proper workspace view
  const renderViewContent = () => {
    switch (currentView) {
      case 'kanban':
        return (
          <KanbanBoard 
            tasks={tasks} 
            projects={projects}
            onTaskUpdateStatus={handleTaskUpdateStatus}
            onOpenTaskModal={handleOpenTaskModal}
            onBulkUpdateStatus={handleBulkUpdateTasks}
            onBulkDelete={handleBulkDeleteTasks}
          />
        );
      case 'chat':
        return <AgentChat />;
      case 'logs':
        return (
          <LogsConsole 
            logs={logs}
            onClearLogs={handleClearLogs}
            onHealSimulation={handleHealSimulation}
            telemetry={telemetry}
          />
        );
      case 'analysis':
        return <AnalysisDashboard tasks={tasks} projects={projects} />;

      case 'templates':
        return <TemplatesPage />;
      
      case 'rkix-hub':
        return <RkixHubPage />;
      
      case 'library-store':
        return <LibraryStorePage triggerToast={triggerToast} />;
      
      case 'repositories':
        return (
          <RepositoriesPanel 
            onRefreshWorkspace={fetchWorkspaceData}
            onViewChange={(view) => setCurrentView(view)}
            triggerToast={triggerToast}
          />
        );
      
      case 'secrets':
        return (
          <SettingsPanel 
            secrets={secrets}
            onSaveSecret={handleSaveSecret}
            telemetry={telemetry}
            triggerToast={triggerToast}
            currentLanguage={currentLanguage}
            onLanguageChange={setCurrentLanguage}
            accentColor={accentColor}
            onAccentColorChange={(c) => setAccentColor(c)}
            zoomLevel={zoomLevel}
            onZoomChange={setZoomLevel}
          />
        );

      case 'overview':
      default:
        return (
          <div className="p-6 md:p-8 bg-[#0c0c0e] text-[#cbd5e1] min-h-full overflow-y-auto custom-scrollbar text-xs space-y-6 animate-fade-in">
            {/* Overview dashboard */}
            <div className="border-b border-zinc-800 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
              <div>
                <h2 className="text-sm font-bold text-white tracking-tight flex items-center gap-2 font-mono uppercase">
                  <Layers className="w-5 h-5 text-accent shrink-0" />
                  RKix Autonomous Factory Console
                </h2>
                <p className="text-xs text-zinc-400 mt-1.5">
                  Không gian điều hành liên kết trực tiếp giữa các pipelines logic và Container sandbox.
                </p>
              </div>

              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-accent font-bold">
                  ● ACTIVE CONTAINER
                </span>
              </div>
            </div>

            {/* Core Stats overview cards */}
            <div className="bg-zinc-900 border border-zinc-800/80 p-6 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 standard-shadow-sm">
              <div className="space-y-2">
                <span className="text-[9px] font-mono uppercase bg-accent-mute border border-accent/20 text-accent font-bold px-2.5 py-0.5 rounded-md">
                  Autonomous Build Mode
                </span>
                <h3 className="text-sm font-bold text-white tracking-tight mt-1">Hệ thống chuyển giao: Sẵn Sàng Vận Hành</h3>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed max-w-xl">
                  Mô hình liên chuỗi: **Human Intent** &rarr; **LLM Planner** &rarr; **Code Generator** &rarr; **Self-healing** đang được vận hành đồng bộ độc lập trên nền tảng Cloud Run container.
                </p>
              </div>
              <button 
                onClick={() => setCurrentView('kanban')}
                className="px-4 py-2 bg-accent hover:opacity-90 font-semibold text-black cursor-pointer rounded-lg transition-all flex items-center gap-2 focus-ring active:scale-95 duration-100 shrink-0"
              >
                Vào Bảng Kanban <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* List projects linked */}
            <div className="space-y-4 select-none">
              <h3 className="text-xs text-white font-bold font-mono uppercase tracking-wider">Danh sách Module liên kết phát triển:</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projects.map(p => (
                  <div key={p.id} className="p-5 bg-zinc-900 border border-zinc-850 hover:border-zinc-700/80 transition-all rounded-xl flex flex-col justify-between gap-4 standard-shadow-sm interactive-card">
                    <div className="space-y-2">
                      <span className="text-[9px] px-2 py-0.5 rounded bg-zinc-800 text-accent font-bold uppercase tracking-tight">{p.category}</span>
                      <h4 className="text-white font-bold text-xs mt-1">{p.name}</h4>
                      <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">{p.description}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span>Hoàn thành task:</span>
                        <span className="text-accent font-bold">{p.progress}%</span>
                      </div>
                      <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className="bg-accent h-full rounded-full transition-all duration-500" 
                          style={{ width: `${p.progress}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick telemetry widget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-zinc-900 border border-zinc-850 p-6 rounded-xl space-y-4 standard-shadow-sm">
                <span className="text-xs font-bold text-white font-mono uppercase block">Trạng thái bảo mật cô lập Sandbox</span>
                <p className="text-zinc-400 font-sans text-[11px] leading-relaxed">
                  Vùng cát cô lập an toàn, tất cả các tác vụ ghi file được chặn lọc tại thư mục <code className="text-accent text-[10px] font-mono px-1.5 py-0.5 bg-zinc-850 rounded">/uploads</code>.
                </p>
                <div className="flex gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-accent-mute text-accent border border-accent/20 text-[10px] font-mono">HTTPS SECURITY</span>
                  <span className="px-2.5 py-0.5 rounded-md bg-accent-mute text-accent border border-accent/20 text-[10px] font-mono">XSS/CSRF SHIELD</span>
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-850 p-6 rounded-xl space-y-4 standard-shadow-sm">
                <span className="text-xs font-bold text-white font-mono uppercase block">Nhật ký Telemetry khẩn cấp</span>
                <div className="space-y-2 font-mono text-[10px] text-zinc-400">
                  {logs.slice(0, 3).map((l, ind) => (
                    <div key={ind} className="truncate pb-2 border-b border-zinc-800/40 last:border-0 last:pb-0">
                      ⏳ {new Date(l.timestamp).toLocaleTimeString()}: {l.message}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div 
      style={{ 
        zoom: zoomLevel,
        width: `${100 / zoomLevel}%`,
        height: `${100 / zoomLevel}%`,
      } as React.CSSProperties}
      className="flex h-screen w-screen overflow-hidden bg-[#0c0c0e] text-zinc-100 font-sans transition-all duration-200"
    >
      
      {/* Dynamic Accent Color CSS Injector */}
      <style>{`
        :root {
          --accent-primary: ${
            accentColor === 'emerald' ? '#10b981' : 
            accentColor === 'amber' ? '#f59e0b' : 
            accentColor === 'purple' ? '#a855f7' : 
            accentColor === 'zinc' ? '#f4f4f5' : 
            '#3b82f6'
          };
          --accent-hover: ${
            accentColor === 'emerald' ? '#059669' : 
            accentColor === 'amber' ? '#d97706' : 
            accentColor === 'purple' ? '#9333ea' : 
            accentColor === 'zinc' ? '#e4e4e7' : 
            '#2563eb'
          };
          --accent-bg-mute: ${
            accentColor === 'emerald' ? 'rgba(16, 185, 129, 0.08)' : 
            accentColor === 'amber' ? 'rgba(245, 158, 11, 0.08)' : 
            accentColor === 'purple' ? 'rgba(168, 85, 247, 0.08)' : 
            accentColor === 'zinc' ? 'rgba(244, 244, 245, 0.08)' : 
            'rgba(59, 130, 246, 0.08)'
          };
        }
        .text-accent { color: var(--accent-primary) !important; }
        .bg-accent { background-color: var(--accent-primary) !important; }
        .border-accent { border-color: var(--accent-primary) !important; }
        .bg-accent-mute { background-color: var(--accent-bg-mute) !important; }
      `}</style>

      {/* MOBILE HEADER SIDEBAR DRAWER OVERLAY BACKDROP */}
      <div 
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div 
          className="absolute inset-0 bg-black/70 backdrop-blur-xs" 
          onClick={() => setIsMobileMenuOpen(false)} 
        />
        <div 
          className={`absolute top-0 bottom-0 left-0 w-64 bg-[#09090b] border-r border-zinc-800 transition-transform duration-300 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <Sidebar 
            currentView={currentView} 
            onViewChange={(v) => {
              setCurrentView(v);
              setIsMobileMenuOpen(false);
            }} 
            telemetry={telemetry}
            zoomLevel={zoomLevel}
            onZoomChange={setZoomLevel}
          />
        </div>
      </div>

      {/* Sidebar Section - Permanent Desktop View */}
      <div className={`hidden md:flex h-full transition-all duration-300 overflow-hidden shrink-0 ${isSidebarCollapsed ? 'w-0 border-r-0' : 'w-64 border-r border-zinc-800'}`}>
        <div className="w-64 h-full shrink-0">
          <Sidebar 
            currentView={currentView} 
            onViewChange={(v) => setCurrentView(v)} 
            telemetry={telemetry}
            zoomLevel={zoomLevel}
            onZoomChange={setZoomLevel}
          />
        </div>
      </div>

      {/* Main Container Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Animated Slide-in Toast Notification for complete tracking cues */}
        {toastMessage && (
          <div className="absolute top-4 right-4 bg-zinc-900 border border-zinc-800 text-zinc-100 p-4 rounded-xl shadow-xl z-50 flex items-center gap-3 text-xs max-w-sm animate-slide-up font-sans">
            <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
            <span className="leading-snug font-medium">{toastMessage}</span>
          </div>
        )}

        {/* Top Header navbar (Mobile responsive optimized) */}
        <header className="h-16 bg-[#09090b] border-b border-zinc-800 flex items-center justify-between px-4 md:px-8 shrink-0 select-none">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg md:hidden transition-all cursor-pointer"
              title="Mở thanh điều hướng"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-sm text-zinc-500 truncate max-w-[130px] sm:max-w-none">
              <span className="hidden sm:inline">Org / </span>
              <span className="text-zinc-200 font-medium">AuRen_Thi</span>
            </div>
            <span className="px-2.5 py-1 rounded bg-accent-mute text-accent text-[10px] font-bold uppercase tracking-wider shrink-0 select-none">
              Pipeline Live
            </span>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="h-4 w-[1px] bg-zinc-800 hidden xs:block"></div>
            <div className="items-center gap-3 hidden sm:flex">
              <span className="text-xs text-zinc-400">System Load</span>
              <div className="w-20 md:w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="bg-accent h-full transition-all duration-300" style={{ width: `${telemetry.cpuUsage}%` }}></div>
              </div>
            </div>
            
            <button 
              onClick={() => {
                triggerToast('Đang kết nối Sandbox container & Deploy các thay đổi... Thành công!');
              }}
              className="bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-[11px] md:text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-all cursor-pointer whitespace-nowrap active:scale-95 duration-100 focus-ring"
            >
              Deploy Changes
            </button>
          </div>
        </header>

        {/* Pipeline Status Bar - Responsive Horizontal Sliding Columns on Mobile */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-4 gap-px bg-zinc-800 border-b border-zinc-800 shrink-0 custom-scrollbar scroll-smooth">
          <div className="bg-[#0c0c0e] p-4 flex flex-col shrink-0 min-w-[130px] md:min-w-0">
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1.5">Intent Analysis</span>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Verified
            </div>
          </div>
          <div className="bg-[#0c0c0e] p-4 flex flex-col shrink-0 min-w-[130px] md:min-w-0">
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1.5">LLM Planner</span>
            <div className="flex items-center gap-2 text-accent text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span> Scheduling Tasks
            </div>
          </div>
          <div className="bg-[#0c0c0e] p-4 flex flex-col shrink-0 min-w-[130px] md:min-w-0">
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1.5">Code Generation</span>
            <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-zinc-600"></span> Processing
            </div>
          </div>
          <div className="bg-[#0c0c0e] p-4 flex flex-col shrink-0 min-w-[130px] md:min-w-0">
            <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1.5">Production Live</span>
            <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium italic">
              Live Stable
            </div>
          </div>
        </div>

        {/* Application Core Panel Body */}
        <main className="flex-1 overflow-hidden relative bg-[#0c0c0e]">
          {isLoading ? (
            <div className="h-full w-full flex flex-col items-center justify-center gap-2 font-mono text-xs text-zinc-500">
              <RefreshCw className="w-5 h-5 animate-spin text-accent" />
              RKix Orchestrator: Loading workspace state...
            </div>
          ) : (
            renderViewContent()
          )}
        </main>
      </div>

      {/* Task Creation & Upgrades Edit Overlay Menu */}
      {showTaskModal && (
        <TaskModal 
          task={selectedTask}
          projects={projects}
          onClose={handleCloseTaskModal}
          onSave={handleSaveTask}
          onDelete={selectedTask ? handleDeleteTask : undefined}
        />
      )}

    </div>
  );
}
