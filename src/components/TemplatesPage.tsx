import React, { useState } from 'react';
import { 
  Layers, Search, Copy, Check, Eye, Code, Sparkles, 
  Compass, Layout, Server, Database, ShoppingCart, Globe, Heart, Share2, HelpCircle
} from 'lucide-react';

interface Template {
  id: string;
  title: string;
  description: string;
  category: 'frontend' | 'fullstack' | 'api' | 'utility';
  difficulty: 'Beginner' | 'Intermediate' | 'Enterprise';
  stars: number;
  components: number;
  tags: string[];
  htmlSnippet: string;
  imageUrl?: string;
}

const SAMPLE_TEMPLATES: Template[] = [
  {
    id: 'google-integration',
    title: 'Google Workspace & Gemini Sheets Sync',
    description: 'Kết nối đám mây thông qua Google Workspace, cho phép đồng bộ tự động dữ liệu bảng tính Google Sheets bằng trí tuệ nhân tạo Gemini API đầu cuối bảo mật.',
    category: 'api',
    difficulty: 'Enterprise',
    stars: 582,
    components: 5,
    tags: ['Google Cloud', 'Gemini AI', 'Google Sheets Proxy'],
    htmlSnippet: `<div class="p-4 bg-zinc-950/80 border border-zinc-850 rounded-xl space-y-3">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
      <span class="text-xs font-mono font-bold text-white">Google Cloud Link</span>
    </div>
    <span class="text-[9px] text-[#38bdf8] bg-blue-500/10 border border-blue-500/30 px-2 py-0.5 rounded uppercase font-mono">Active</span>
  </div>
  <div class="text-[10px] text-zinc-400 font-mono space-y-1 bg-black/40 p-2.5 rounded border border-zinc-900">
    <p>🎯 Connection ID: google-gcp-92</p>
    <p>🔑 API Status: Connected Securely</p>
    <p>📊 Cloud Sync: Successful (1.2k rows syncd)</p>
  </div>
</div>`,
    imageUrl: '/src/assets/images/google_dev_mockup_1779892705787.png'
  },
  {
    id: 'vscode-editor',
    title: 'VSCode Editor Workspace Simulator',
    description: 'Trình chơi hộp cát mô phỏng giao diện IDE VSCode với bảng lệnh điều hướng, cấu trúc thư mục thực thi lồng nhau và trình phân tích cú pháp mã nguồn.',
    category: 'frontend',
    difficulty: 'Intermediate',
    stars: 494,
    components: 12,
    tags: ['VSCode Workspace', 'Code Editor Simulator', 'Monokai Theme'],
    htmlSnippet: `<div class="p-3 bg-zinc-900 border border-zinc-800 rounded-lg font-mono text-[10px] space-y-2">
  <div class="flex items-center justify-between border-b border-zinc-800/85 pb-1.5 mb-1.5">
    <div class="flex items-center gap-1.5">
      <span class="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
    </div>
    <span class="text-[9px] text-zinc-500">server.ts — RKix IDE</span>
  </div>
  <div class="text-zinc-350 space-y-1 pl-1 border-l border-zinc-700/60">
    <p><span class="text-purple-400">import</span> express <span class="text-purple-400">from</span> <span class="text-emerald-400">'express'</span>;</p>
    <p><span class="text-blue-400">const</span> app = <span class="text-yellow-400">express()</span>;</p>
    <p>app.use(express.<span class="text-yellow-400">json()</span>);</p>
  </div>
</div>`,
    imageUrl: '/src/assets/images/vscode_editor_mockup_1779892726243.png'
  },
  {
    id: 'github-automation',
    title: 'GitHub Operations Webhook & Sync',
    description: 'Bảng điều phối liên thông tự động lắng nghe Webhooks từ GitHub, xử lý tác vụ đồng bộ kho lưu trữ mã nguồn và kích hoạt kiểm thử nhanh chóng.',
    category: 'fullstack',
    difficulty: 'Enterprise',
    stars: 622,
    components: 8,
    tags: ['GitHub API', 'Webhooks Listeners', 'Auto Deploy'],
    htmlSnippet: `<div class="p-4 bg-zinc-950/90 border border-zinc-850 rounded-xl space-y-3">
  <div class="flex items-center justify-between">
    <span class="text-xs text-zinc-300 font-bold font-mono">github_deployment_hook</span>
    <span class="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 border border-emerald-500/30 rounded font-mono">PROD SUCCESS</span>
  </div>
  <div class="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
    <span>Branch: <code>main</code></span>
    <span>•</span>
    <span>Hash: <code>a7f8e32</code></span>
  </div>
  <div class="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
    <div class="bg-gradient-to-r from-emerald-500 to-teal-400 h-full w-[100%] rounded-full"></div>
  </div>
</div>`,
    imageUrl: '/src/assets/images/github_dev_mockup_1779892747034.png'
  },
  {
    id: 'gitlab-pipeline',
    title: 'GitLab CI/CD Automated Pipelines',
    description: 'Giao diện giám sát trực diện vòng đời triển khai liên tục của GitLab CI/CD, theo dõi tác vụ xây dựng đa luồng (multi-runner status) trực quan hóa.',
    category: 'fullstack',
    difficulty: 'Enterprise',
    stars: 351,
    components: 7,
    tags: ['GitLab CI/CD', 'Automations', 'Pipelines Engine'],
    htmlSnippet: `<div class="p-4 bg-[#09090c] border border-zinc-850 rounded-xl space-y-3">
  <div class="flex justify-between items-center">
    <span class="text-xs font-mono font-bold text-white">GitLab CI/CD Pipeline #482</span>
    <span class="text-[9px] font-mono text-amber-400 bg-amber-500/10 px-1.5 border border-amber-500/30 rounded">RUNNING</span>
  </div>
  <div class="grid grid-cols-3 gap-2 text-center text-[10px] font-mono pt-1">
    <div class="p-2 border border-emerald-500/20 bg-emerald-500/5 rounded text-emerald-400">Build: OK</div>
    <div class="p-2 border border-blue-500/30 bg-blue-500/5 rounded text-blue-400 animate-pulse font-bold">Test: RUN</div>
    <div class="p-2 border border-zinc-800 bg-zinc-950 text-zinc-500 rounded">Deploy: WAIT</div>
  </div>
</div>`,
    imageUrl: '/src/assets/images/gitlab_p_mockup_1779892765528.png'
  },
  {
    id: 'npm-audit',
    title: 'npm Security Audit & Package Metrics',
    description: 'Hỗ trợ quét tải bảo mật lỗ hồng các phụ thuộc của npm Registry, đo lường biểu đồ xu hướng lượt tải xuống tuần và dung lượng các gói gọn nhẹ.',
    category: 'utility',
    difficulty: 'Beginner',
    stars: 289,
    components: 4,
    tags: ['npm Audit', 'Registry Stats', 'Vulnerability Scan'],
    htmlSnippet: `<div class="p-4 bg-zinc-950 border border-zinc-850 rounded-xl space-y-3">
  <div class="flex items-center justify-between">
    <span class="text-xs text-zinc-100 font-bold font-mono">npm-security-inspector</span>
    <span class="text-[9px] font-mono font-semibold text-red-400 bg-red-400/10 px-1.5 border border-red-400/25 rounded">ALERT</span>
  </div>
  <p class="text-[9px] font-mono text-zinc-400 mt-1">Vulnerabilities: 3 Critical, 1 Low intensity found in core deps.</p>
  <div class="bg-zinc-900 rounded p-2 text-zinc-500 font-mono text-[9px] border border-zinc-850">
    $ npx audit --json-report
  </div>
</div>`,
    imageUrl: '/src/assets/images/npm_pkg_mockup_1779892781825.png'
  },
  {
    id: 'git-branch',
    title: 'Git Graph & Version Branching Visualizer',
    description: 'Hộp phân rã các nhanh cam kết Git, hiển thị lịch sử thay đổi sơ đồ nhánh lồng nhau và tự động đề xuất phương án giải quyết xung đột mã nguồn.',
    category: 'utility',
    difficulty: 'Intermediate',
    stars: 412,
    components: 6,
    tags: ['Git Version Control', 'Branch Tree Map', 'Conflict Fixer'],
    htmlSnippet: `<div class="p-4 bg-zinc-950 border border-zinc-850 rounded-xl space-y-2 font-mono text-[10px]">
  <div class="flex items-center gap-1.5 text-zinc-300">
    <span>Branch Tree View:</span>
  </div>
  <div class="pl-2 space-y-1 pt-1.5 border-l-2 border-dashed border-zinc-850 text-zinc-400">
    <div class="flex items-center gap-1.5 text-orange-400 font-bold">
      <span>●</span><span>feat/kanban-bulk-ops (HEAD)</span>
    </div>
    <div class="flex items-center gap-1.5 text-emerald-400 pl-4 border-l border-zinc-850/80">
      <span>○</span><span>[Merge Pull Request #14]</span>
    </div>
    <div class="flex items-center gap-1.5 text-zinc-500 pl-4 border-l border-zinc-850/80">
      <span>○</span><span>db-firebase-integration: init</span>
    </div>
  </div>
</div>`,
    imageUrl: '/src/assets/images/git_branch_mockup_1779892799455.png'
  }
];

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'fullstack' | 'api' | 'utility'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>('analytics-dashboard');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [importedTemplates, setImportedTemplates] = useState<string[]>([]);

  // Filtering templates
  const filteredTemplates = SAMPLE_TEMPLATES.filter(t => {
    const matchesCat = activeCategory === 'all' || t.category === activeCategory;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleCopyCode = (id: string, snippet: string) => {
    navigator.clipboard.writeText(snippet);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleImportWorkspace = (id: string, name: string) => {
    if (importedTemplates.includes(id)) return;
    setImportedTemplates(prev => [...prev, id]);
    // Simulates triggers
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Beginner': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Intermediate': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Enterprise': return 'text-accent bg-accent/10 border-accent/20';
      default: return 'text-zinc-400 bg-zinc-400/10 border-zinc-500/20';
    }
  };

  return (
    <div className="p-6 md:p-8 bg-[#0c0c0e] text-zinc-100 min-h-screen overflow-y-auto custom-scrollbar select-none animate-fade-in space-y-6">
      
      {/* Banner Header with Premium Dark style */}
      <div className="border-b border-zinc-800 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
            <Compass className="w-5 h-5 text-accent animate-spin-slow shrink-0" />
            Trang mẫu thiết kế & Code Skeletons (Templates)
          </h2>
          <p className="text-xs text-zinc-400 mt-1.5 font-sans leading-relaxed">
            Kho tàng mã nguồn mẫu, bento components và kiến trúc kết nối API Gemini tối ưu sẵn để nhập liên thông trực tiếp vào hộp cát sandbox.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-purple-400 font-mono font-semibold rounded-lg">
            ⚡ {SAMPLE_TEMPLATES.length} TEMPLATE SẴN CÓ
          </span>
        </div>
      </div>

      {/* Main filter sidebar & list layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Filter and Library List */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Quick Search and Tabs Panel */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-[#09090b] border border-zinc-850 p-3 rounded-lg">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Tìm kiếm mẫu thiết kế, thẻ tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-zinc-950 border border-zinc-800 focus:border-accent transition-colors rounded-lg text-xs font-mono text-zinc-200 placeholder-zinc-500 focus:outline-hidden"
              />
            </div>

            <div className="flex flex-wrap gap-1 bg-zinc-950 p-0.5 border border-zinc-800 rounded-lg text-[10px] font-mono">
              {[
                { id: 'all', label: 'TẤT CẢ' },
                { id: 'frontend', label: 'BẢNG UI' },
                { id: 'fullstack', label: 'FULLSTACK' },
                { id: 'api', label: 'APIs PROXY' },
                { id: 'utility', label: 'TIỆN ÍCH' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id as any)}
                  className={`px-2.5 py-1 rounded-md transition-all font-bold cursor-pointer ${
                    activeCategory === tab.id 
                      ? 'bg-accent text-zinc-950 font-black' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* List of Templates Grid */}
          {filteredTemplates.length === 0 ? (
            <div className="p-12 text-center bg-zinc-900/40 border border-dashed border-zinc-800 rounded-xl space-y-3 font-mono">
              <HelpCircle className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-zinc-500 text-xs text-center">Không tìm thấy mã nguồn mẫu phù hợp từ khóa.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTemplates.map((tpl) => {
                const isImported = importedTemplates.includes(tpl.id);
                const isPreviewActive = previewTemplateId === tpl.id;
                
                return (
                  <div 
                    key={tpl.id} 
                    className={`bg-zinc-900/75 border rounded-xl p-5 space-y-4 hover:border-zinc-750 transition-all flex flex-col justify-between ${
                      isPreviewActive ? 'ring-1 ring-accent/30 border-accent/40' : 'border-zinc-850'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] px-2 py-0.5 rounded-sm border font-mono font-bold ${getDifficultyColor(tpl.difficulty)}`}>
                          {tpl.difficulty}
                        </span>
                        <div className="flex items-center gap-1.5 text-[9px] font-mono text-zinc-500">
                          <span>⭐ {tpl.stars}</span>
                          <span>|</span>
                          <span>{tpl.components} Layers</span>
                        </div>
                      </div>

                      {tpl.imageUrl && (
                        <div className="w-full h-32 rounded-lg overflow-hidden border border-zinc-850 bg-black/60 relative group my-2">
                          <img 
                            src={tpl.imageUrl} 
                            alt={tpl.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                        </div>
                      )}

                      <h3 className="text-white font-bold text-xs font-mono group-hover:text-accent transition-colors flex items-center gap-1.5">
                        {tpl.title}
                        {tpl.id.includes('gemini') && <Sparkles className="w-3.5 h-3.5 text-accent shrink-0" />}
                      </h3>

                      <p className="text-zinc-400 text-[11px] leading-relaxed font-sans line-clamp-3">
                        {tpl.description}
                      </p>
                    </div>

                    <div className="space-y-3.5 pt-2">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {tpl.tags.map((tag, i) => (
                          <span key={i} className="text-[9px] px-2 py-0.5 bg-zinc-950/80 text-zinc-500 font-mono border border-zinc-850 rounded-sm">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Action buttons */}
                      <div className="grid grid-cols-3 gap-1.5 border-t border-zinc-850/60 pt-3 text-[10px] font-mono">
                        <button
                          onClick={() => setPreviewTemplateId(tpl.id)}
                          className={`py-1.5 text-center transition-all rounded-md flex items-center justify-center gap-1 cursor-pointer font-bold ${
                            isPreviewActive 
                              ? 'bg-accent/15 border border-accent/25 text-accent' 
                              : 'bg-zinc-950 text-zinc-400 border border-zinc-850 hover:bg-zinc-900 hover:text-white'
                          }`}
                        >
                          <Eye className="w-3 h-3" />
                          Xem Thử
                        </button>
                        <button
                          onClick={() => handleCopyCode(tpl.id, tpl.htmlSnippet)}
                          className="py-1.5 text-center bg-zinc-950 text-zinc-400 border border-zinc-850 hover:bg-zinc-900 hover:text-white transition-all rounded-md flex items-center justify-center gap-1 cursor-pointer font-bold"
                        >
                          {copiedId === tpl.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Mã nguồn
                            </>
                          )}
                        </button>
                        <button
                          disabled={isImported}
                          onClick={() => handleImportWorkspace(tpl.id, tpl.title)}
                          className={`py-1.5 text-center transition-all rounded-md flex items-center justify-center gap-1 cursor-pointer font-extrabold ${
                            isImported 
                              ? 'bg-emerald-950 border border-emerald-900 text-emerald-400 cursor-not-allowed' 
                              : 'bg-[#a855f7] border border-[#be123c]/0 hover:opacity-95 text-white shadow-xs'
                          }`}
                        >
                          {isImported ? 'Đã Nhập ✔' : 'Nhập Code'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Side: Advanced Sandbox Interactive Live Preview Controller */}
        <div className="lg:col-span-4 bg-zinc-950 border border-zinc-850 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div>
            <div className="px-4 py-3 border-b border-zinc-850 bg-[#0a0a0d] flex items-center justify-between">
              <span className="text-[10px] font-bold font-mono tracking-wider text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                LIVE PREVIEW CONSTRUCT
              </span>
              <span className="text-[9px] text-zinc-500 font-mono uppercase">Sandboxed Environment</span>
            </div>

            <div className="p-4 space-y-4">
              {previewTemplateId ? (
                <>
                  {/* Find template target details */}
                  {(() => {
                    const activeTpl = SAMPLE_TEMPLATES.find(t => t.id === previewTemplateId);
                    if (!activeTpl) return null;
                    return (
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs text-white font-bold font-mono uppercase tracking-tight">{activeTpl.title}</h4>
                          <p className="text-[10px] text-zinc-400 font-sans mt-0.5">Render layout mô phỏng cho người dùng:</p>
                        </div>

                        {/* Layout Renderer Box container */}
                        <div className="p-4 bg-black border border-zinc-850 rounded-xl min-h-[160px] flex items-center justify-center relative overflow-hidden">
                          <div className="w-full" dangerouslySetInnerHTML={{ __html: activeTpl.htmlSnippet }} />
                          <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-500 font-mono text-[8.5px] font-bold uppercase tracking-widest leading-none pointer-events-none rounded">
                            Interactive View
                          </div>
                        </div>

                        {/* Code Inspector */}
                        <div className="space-y-1.5">
                          <label className="text-[8.5px] uppercase font-bold tracking-widest text-zinc-500 font-mono flex items-center gap-1">
                            <Code className="w-3 h-3 text-accent" />
                            Cấu trúc chi tiết (HTML/Snippet):
                          </label>
                          <div className="relative">
                            <pre className="p-3 bg-zinc-900 text-zinc-400 font-mono text-[9px] leading-relaxed rounded-lg overflow-x-auto max-h-[140px] custom-scrollbar border border-zinc-850">
                              {activeTpl.htmlSnippet}
                            </pre>
                            <button
                              onClick={() => handleCopyCode(activeTpl.id, activeTpl.htmlSnippet)}
                              className="absolute top-1.5 right-1.5 p-1 bg-zinc-950 border border-zinc-850 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white cursor-pointer"
                              title="Copy code"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </>
              ) : (
                <div className="py-12 text-center text-zinc-500 font-mono text-[10px] space-y-2">
                  <Layout className="w-8 h-8 text-zinc-700 mx-auto" />
                  <p>Chọn một template bên trái để xem trực tuyến mô phỏng giao diện.</p>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 bg-zinc-900/40 border-t border-zinc-850 space-y-3">
            <div className="text-[10px] font-mono text-zinc-500 leading-relaxed">
              💡 <b>Mẫu full-stack</b> sẽ tự cấu hình sẵn file <code className="text-zinc-300">server.ts</code> của bạn để an toàn triển khai sang cụm dự án Cloud Run.
            </div>

            <button 
              onClick={() => {
                if (previewTemplateId) {
                  const activeTpl = SAMPLE_TEMPLATES.find(t => t.id === previewTemplateId);
                  if (activeTpl) {
                    handleImportWorkspace(activeTpl.id, activeTpl.title);
                  }
                }
              }}
              className="w-full py-2 bg-accent text-[#0c0c0e] hover:bg-opacity-90 font-bold font-mono text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            >
              Tải mẫu này vào dự án <Check className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
