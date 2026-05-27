import React, { useState } from 'react';
import { 
  ShoppingCart, Search, DownloadCloud, Check, HelpCircle, 
  Sparkles, Grid, ArrowRight, LayoutDashboard, Bookmark, Filter, ShieldCheck
} from 'lucide-react';

interface PackItem {
  name: string;
  version: string;
  creator: string;
  downloads: string;
  size: string;
  category: 'ui' | 'charting' | 'sdk' | 'analytics';
  description: string;
  isInstalled: boolean;
  imageUrl?: string;
}

const SAMPLE_PACKAGES: PackItem[] = [
  {
    name: 'framer-motion',
    version: '^11.3.2',
    creator: 'Framer Consortium',
    downloads: '4.8M / week',
    size: '124 KB',
    category: 'ui',
    description: 'Thư viện dựng hình chuyển động mượt mà và trực quan hóa hoạt ảnh cho React.',
    isInstalled: true,
  },
  {
    name: '@google/genai',
    version: '^0.1.1',
    creator: 'Google Engineering',
    downloads: '850K / week',
    size: '210 KB',
    category: 'sdk',
    description: 'SDK chính thức thế hệ mới để tương tác trực diện với các dòng mô hình Gemini.',
    isInstalled: false,
    imageUrl: '/src/assets/images/google_dev_mockup_1779892705787.png'
  },
  {
    name: 'vscode-extension-sync',
    version: '^2.1.0',
    creator: 'Microsoft DevTools',
    downloads: '410K / week',
    size: '180 KB',
    category: 'ui',
    description: 'Ứng dụng đồng bộ trực tiếp cấu hình phím tắt và môi trường Sandbox với trình soạn thảo VSCode của bạn.',
    isInstalled: false,
    imageUrl: '/src/assets/images/vscode_editor_mockup_1779892726243.png'
  },
  {
    name: 'github-actions-trigger',
    version: '^1.5.0',
    creator: 'GitHub Community',
    downloads: '1.2M / week',
    size: '95 KB',
    category: 'sdk',
    description: 'Nhanh chóng kết nối và kích hoạt các quy trình tích hợp liên tục tự động (GitHub CI Actions Workflow).',
    isInstalled: false,
    imageUrl: '/src/assets/images/github_dev_mockup_1779892747034.png'
  },
  {
    name: 'gitlab-runner-agent',
    version: '^3.2.1',
    creator: 'GitLab Corp',
    downloads: '880K / week',
    size: '320 KB',
    category: 'sdk',
    description: 'Hỗ trợ kiểm soát và lấy log lịch trình thực thi của các cụm máy chủ phân tán chạy bộ xây dựng GitLab CI Pipielines.',
    isInstalled: false,
    imageUrl: '/src/assets/images/gitlab_p_mockup_1779892765528.png'
  },
  {
    name: 'npm-security-scanner',
    version: '^1.0.4',
    creator: 'npm Sec Team',
    downloads: '650K / week',
    size: '64 KB',
    category: 'analytics',
    description: 'Rà soát lỗ hổng bảo mật trực tuyến, cảnh báo dependencies lỗi thời trực diện từ npm Registry.',
    isInstalled: false,
    imageUrl: '/src/assets/images/npm_pkg_mockup_1779892781825.png'
  },
  {
    name: 'git-history-mapper',
    version: '^1.1.2',
    creator: 'Git Integration',
    downloads: '530K / week',
    size: '115 KB',
    category: 'charting',
    description: 'Vẽ sơ đồ mạng lưới cam kết lồng nhau, đồ họa phân nhánh hoạt họa trực quan hỗ trợ xử lý conflicts mã nguồn.',
    isInstalled: false,
    imageUrl: '/src/assets/images/git_branch_mockup_1779892799455.png'
  },
  {
    name: 'recharts',
    version: '^2.12.7',
    creator: 'Recharts Org',
    downloads: '1.2M / week',
    size: '84 KB',
    category: 'charting',
    description: 'Bộ công cụ vẽ biểu đồ phân tích bento, biểu đồ vùng và báo cáo hiệu suất.',
    isInstalled: true,
  },
  {
    name: 'lucide-react',
    version: '^0.415.0',
    creator: 'Lucide Core',
    downloads: '10M / week',
    size: '95 KB',
    category: 'ui',
    description: 'Kho chứa biểu tượng đồ họa vector tối giản, sắc nét và nhẹ nhàng.',
    isInstalled: true,
  }
];

interface LibraryStorePageProps {
  triggerToast?: (msg: string) => void;
}

export default function LibraryStorePage({ triggerToast }: LibraryStorePageProps) {
  const [packages, setPackages] = useState<PackItem[]>(SAMPLE_PACKAGES);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'ui' | 'charting' | 'sdk' | 'analytics'>('all');
  const [installingName, setInstallingName] = useState<string | null>(null);

  // Filters logic
  const filteredPackages = packages.filter(p => {
    const matchesCat = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.creator.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleInstall = (pkgName: string) => {
    setInstallingName(pkgName);
    
    // Simulates quick loader installation process
    setTimeout(() => {
      setPackages(prev => 
        prev.map(p => p.name === pkgName ? { ...p, isInstalled: true } : p)
      );
      setInstallingName(null);
      if (triggerToast) {
        triggerToast(`Đã cài đặt thành công thư viện ${pkgName} vào Package.json!`);
      }
    }, 1500);
  };

  return (
    <div className="p-6 md:p-8 bg-[#0c0c0e] text-zinc-100 min-h-screen overflow-y-auto custom-scrollbar select-none animate-fade-in space-y-6">
      
      {/* Upper header section */}
      <div className="border-b border-zinc-800 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-accent shrink-0" />
            Cửa hàng thư viện & Extension Store (Marketplace)
          </h2>
          <p className="text-xs text-zinc-400 mt-1.5 font-sans leading-relaxed">
            Kho cung cấp cấu phần tiện ích chính thức được hỗ trợ đầy đủ trên máy chủ sandbox của chúng tôi để gia tăng sức mạnh hệ thống.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
          <span>Tự động rà soát API Keys:</span>
          <span className="flex items-center gap-1.5 text-emerald-400 font-extrabold px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
            <ShieldCheck className="w-3.5 h-3.5" />
            BẢO MẬT TUYỆT ĐỐI
          </span>
        </div>
      </div>

      {/* Grid containing store lists and categories sidebar descriptor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column sidebar for Quick Filters to look neat and clean */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-zinc-950 border border-zinc-850 p-4 rounded-xl space-y-4">
            <h3 className="text-white text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-2 pb-2.5 border-b border-zinc-850">
              <Filter className="w-3.5 h-3.5 text-accent" />
              CHỦ ĐỀ THƯ VIỆN
            </h3>
            
            <div className="flex flex-col gap-1.5 text-xs font-mono">
              {[
                { id: 'all', label: 'Tất cả thư viện' },
                { id: 'ui', label: 'Thiết kế UI (Tailwind/Atom)' },
                { id: 'charting', label: 'Biểu đồ D3/Recharts' },
                { id: 'sdk', label: 'Phần mềm phát triển SDK' },
                { id: 'analytics', label: 'Phân tích & Tối ưu hóa' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all cursor-pointer flex items-center justify-between ${
                    activeCategory === cat.id 
                      ? 'bg-accent/10 border-l-2 border-accent text-accent font-bold' 
                      : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="text-[9px] bg-zinc-900 border border-zinc-800 text-zinc-500 px-1.5 py-0.5 rounded leading-none font-bold">
                    {cat.id === 'all' 
                      ? packages.length 
                      : packages.filter(p => p.category === cat.id).length
                    }
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-850 p-4 rounded-xl text-[10px] font-mono text-zinc-500 space-y-2">
            <p className="text-zinc-400 font-bold uppercase text-[9px]">💡 CÀI ĐẶT PACKAGE Ở CHỖ NÀO?</p>
            <p className="leading-relaxed font-sans">
              Khi bạn nhấn <b>Cài đặt</b>, hệ thống của chúng tôi sẽ chạy lệnh nhầm cập nhật trực tiếp vào file cấu hình môi trường <code>package.json</code> hiện hành.
            </p>
          </div>
        </div>

        {/* Right column for Store products list */}
        <div className="lg:col-span-9 space-y-4">
          
          {/* Internal search inside products container */}
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Tìm kiếm thư viện (ví dụ: Google GenAI, Framer Motion)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-zinc-850 hover:border-zinc-800 focus:border-accent transition-colors rounded-xl text-xs font-mono text-zinc-200 placeholder-zinc-500 focus:outline-hidden"
            />
          </div>

          {/* Library Cards list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPackages.map((pkg, idx) => {
              const isInstalling = installingName === pkg.name;
              
              return (
                <div 
                  key={idx} 
                  className={`bg-zinc-900/75 border rounded-xl p-5 space-y-4 hover:border-zinc-750 transition-all flex flex-col justify-between ${
                    pkg.isInstalled ? 'border-zinc-850' : 'border-zinc-850 border-dashed'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-white font-mono">{pkg.name}</span>
                        <span className="text-[9px] px-1.5 py-0.5 bg-zinc-950 text-zinc-500 rounded font-mono border border-zinc-850">
                          {pkg.version}
                        </span>
                      </div>
                      
                      {pkg.isInstalled ? (
                        <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono font-extrabold px-2 py-0.5 rounded-sm">
                          INSTALLED ✔
                        </span>
                      ) : (
                        <span className="text-[9px] bg-zinc-950 border border-zinc-850 text-zinc-500 font-mono font-bold px-2 py-0.5 rounded-sm">
                          AVAILABLE
                        </span>
                      )}
                    </div>

                    {pkg.imageUrl && (
                      <div className="w-full h-28 rounded-lg overflow-hidden border border-zinc-850 bg-black/60 relative group my-1.5">
                        <img 
                          src={pkg.imageUrl} 
                          alt={pkg.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                      </div>
                    )}

                    <p className="text-zinc-400 text-[11px] leading-relaxed font-sans line-clamp-2">
                      {pkg.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-zinc-500 pt-2 border-t border-zinc-850/40">
                      <div>Tác giả: <span className="text-zinc-400 font-semibold">{pkg.creator}</span></div>
                      <div>Dung lượng: <span className="text-[#a855f7] font-semibold">{pkg.size}</span></div>
                      <div className="col-span-2">Tuần tải xuống: <span className="text-zinc-400 font-semibold">{pkg.downloads}</span></div>
                    </div>
                  </div>

                  <div className="pt-2">
                    {pkg.isInstalled ? (
                      <button 
                        disabled 
                        className="w-full py-1.5 bg-zinc-950/80 border border-zinc-850/60 text-zinc-600 font-mono font-bold text-[10px] rounded-lg tracking-wider cursor-not-allowed uppercase flex items-center justify-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Đã sẵn sàng hoạt động
                      </button>
                    ) : (
                      <button
                        onClick={() => handleInstall(pkg.name)}
                        disabled={isInstalling}
                        className={`w-full py-2 bg-accent hover:opacity-90 text-zinc-950 font-mono font-black text-[10px] rounded-lg tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs uppercase`}
                      >
                        {isInstalling ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-zinc-950 border-t-transparent animate-spin rounded-full inline-block"></span>
                            <span>Đang kết nối tải xuống...</span>
                          </>
                        ) : (
                          <>
                            <DownloadCloud className="w-3.5 h-3.5" />
                            Cài đặt thư viện
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
}
