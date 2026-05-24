import { Code2, PanelLeft, Trophy, BarChart3, Bookmark, Settings, FileCode } from 'lucide-react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { PROBLEMS } from '../../../constants/problems';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  const navItems = [
    { icon: Code2, label: 'Solve Problems', path: '/problems' },
    { icon: Trophy, label: 'Hackathon', path: '/hackathon' },
    { icon: BarChart3, label: 'Stats', path: '/stats' },
  ];

  const bottomItems = [
    { icon: Bookmark, label: 'Saved', path: '/saved' },
    { icon: Settings, label: 'Setting', path: '/settings' },
  ];

  const initialProblems = PROBLEMS.slice(0, 10);

  return (
    <>
      {}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={onClose}
        />
      )}
      <div className={`
        fixed md:static inset-y-0 left-0 z-50
        w-64 h-screen bg-bg-panel border-r border-border-muted 
        flex flex-col text-text-muted font-sans flex-shrink-0 hide-scrollbar overflow-y-auto
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
      <div className="p-6 flex items-center gap-3 shrink-0">
        <PanelLeft className="text-text-base w-5 h-5 cursor-pointer" />
        <Link to="/" className="flex items-center gap-2 cursor-pointer no-underline hover:opacity-80 transition-opacity">
          <img src="/bitlogo.png" alt="GigaBIT Logo" className="w-6 h-auto object-contain" />
          <span className="text-text-base font-bold text-xl tracking-tight">GigaBIT</span>
        </Link>
      </div>

      <div className="flex-1 py-2 shrink-0">
        <div className="space-y-1">
          {navItems.map((item, idx) => (
            <div key={idx}>
              <NavLink
                to={item.path}
                className={() => {
                  const isActive = location.pathname === item.path;
                  return `flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors hover:text-text-base ${isActive ? 'text-accent-primary bg-bg-hover border-l-2 border-accent-primary' : ''}`;
                }}
              >
                <item.icon className={`w-5 h-5 ${location.pathname === item.path ? 'text-accent-primary' : ''}`} />
                {item.label}
              </NavLink>
            </div>
          ))}
        </div>
        
        <div className="mt-8 px-6 mb-2">
          <h3 className="text-xs font-semibold text-text-dim uppercase tracking-wider">Problems</h3>
        </div>
        <div className="space-y-1 pb-4">
          {initialProblems.map((prob) => (
            <NavLink
              key={prob.id}
              to={`/problem/${prob.id}`}
              className="flex items-center gap-3 px-6 py-2 text-[13px] text-text-muted hover:text-text-base hover:bg-bg-hover transition-colors truncate"
            >
              <FileCode className="w-4 h-4 shrink-0 text-text-dim" />
              <span className="truncate">{prob.title}</span>
            </NavLink>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-1 border-t border-border-muted shrink-0 mt-auto">
        {bottomItems.map((item, idx) => (
          <a key={idx} href="#" className="flex items-center gap-3 px-2 py-3 text-sm font-medium transition-colors hover:text-text-base" onClick={e => e.preventDefault()}>
            <item.icon className="w-5 h-5" />
            {item.label}
          </a>
        ))}
      </div>
    </div>
    </>
  );
}
