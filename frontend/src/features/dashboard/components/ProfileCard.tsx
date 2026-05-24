import { MapPin, Globe as Linkedin, Globe as Github, Eye, Award, Pencil, TerminalSquare } from 'lucide-react';

export function ProfileCard() {
  return (
    <div className="bg-bg-panel border border-border-muted rounded-3xl overflow-hidden shadow-2xl w-full md:w-[320px] flex-shrink-0 flex flex-col relative group transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
      
      {}
      <div className="relative h-36 w-full overflow-hidden">
        {}
        <div 
          className="absolute inset-0"
          style={{ 
            background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
            opacity: 0.85
          }}
        />
        {}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 blur-2xl rounded-full mix-blend-overlay" />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-black/20 blur-xl rounded-full mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-panel to-transparent" />
        
        {}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3">
          <div className="relative">
            {}
            <div className="absolute inset-0 rounded-full blur-md opacity-50 scale-110 bg-gradient-to-br from-accent-primary to-accent-secondary" />
            <img
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80"
              alt="Ishaan Gupta"
              className="relative w-24 h-24 rounded-full border-[3px] border-bg-panel object-cover z-10 shadow-xl"
            />
            {}
            <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-[3px] border-bg-panel rounded-full z-20" />
          </div>
        </div>
      </div>

      <div className="pt-14 px-6 pb-6 flex flex-col flex-1 relative z-10">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-text-base tracking-tight mb-1">
            Ishaan Gupta
          </h2>
          <p className="text-text-muted text-sm font-medium">ishaangupta7817@gmail.com</p>
        </div>

        {}
        <div className="bg-bg-input/50 backdrop-blur-sm border border-border-subtle rounded-xl p-4 mb-6 relative group-hover:border-accent-primary/30 transition-colors">
          <TerminalSquare className="w-4 h-4 text-accent-primary absolute top-3 left-3 opacity-50" />
          <div className="text-[13px] text-text-muted italic text-center leading-relaxed px-4">
            "My code doesn't work.<br/>I have no idea why.<br/>My code works.<br/>I have no idea why."
          </div>
        </div>

        <button 
          className="w-full relative overflow-hidden group/btn bg-bg-input text-text-base py-2.5 rounded-xl flex items-center justify-center gap-2 mb-6 text-sm font-semibold border border-border-muted transition-all duration-300 hover:border-accent-primary hover:text-white hover:shadow-lg"
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-accent-primary to-accent-secondary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 z-0" />
          <Pencil className="w-4 h-4 relative z-10" /> 
          <span className="relative z-10">Edit Profile</span>
        </button>

        {}
        <div className="grid grid-cols-2 gap-3 mb-6 pb-6 border-b border-border-subtle">
          <div className="bg-bg-input/80 rounded-2xl p-3.5 flex flex-col items-center justify-center border border-border-subtle hover:border-accent-primary/40 hover:-translate-y-0.5 transition-all duration-300 cursor-default">
            <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center mb-2 text-blue-500">
              <Eye className="w-4 h-4" />
            </div>
            <div className="text-text-base font-black text-xl mb-0.5">146</div>
            <div className="text-text-dim text-[11px] font-semibold uppercase tracking-wider">Views</div>
          </div>
          <div className="bg-bg-input/80 rounded-2xl p-3.5 flex flex-col items-center justify-center border border-border-subtle hover:border-accent-secondary/40 hover:-translate-y-0.5 transition-all duration-300 cursor-default">
            <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center mb-2 text-purple-500">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-text-base font-black text-xl mb-0.5">4</div>
            <div className="text-text-dim text-[11px] font-semibold uppercase tracking-wider">Certificates</div>
          </div>
        </div>

        <div className="space-y-6">
          {}
          <div>
            <h3 className="text-[11px] font-bold text-text-dim tracking-widest mb-3 uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-primary" />
              Information
            </h3>
            <div className="space-y-3.5 text-[13px] font-medium">
              <div className="flex items-center gap-3 text-text-muted hover:text-text-base transition-colors cursor-pointer group/link">
                <div className="w-7 h-7 rounded-lg bg-bg-input flex items-center justify-center group-hover/link:bg-accent-primary/10 group-hover/link:text-accent-primary transition-colors">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                New Delhi, India
              </div>
              <div className="flex items-center gap-3 text-text-muted hover:text-text-base transition-colors cursor-pointer group/link">
                <div className="w-7 h-7 rounded-lg bg-bg-input flex items-center justify-center group-hover/link:bg-accent-primary/10 group-hover/link:text-accent-primary transition-colors">
                  <Linkedin className="w-3.5 h-3.5" />
                </div>
                linkedin.com/ishaangupta
              </div>
              <div className="flex items-center gap-3 text-text-muted hover:text-text-base transition-colors cursor-pointer group/link">
                <div className="w-7 h-7 rounded-lg bg-bg-input flex items-center justify-center group-hover/link:bg-accent-primary/10 group-hover/link:text-accent-primary transition-colors">
                  <Github className="w-3.5 h-3.5" />
                </div>
                github.com/ishaangupta
              </div>
            </div>
          </div>

          {}
          <div>
             <h3 className="text-[11px] font-bold text-text-dim tracking-widest mb-3 uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-secondary" />
              Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Java', 'Python', 'C++'].map(lang => (
                <span key={lang} className="px-3 py-1.5 bg-bg-input border border-border-subtle hover:border-accent-primary/50 text-text-muted hover:text-text-base rounded-lg text-xs font-semibold transition-all cursor-pointer hover:-translate-y-0.5">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {}
          <div>
             <h3 className="text-[11px] font-bold text-text-dim tracking-widest mb-3 uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Top Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Dynamic Programming', 'Hash Table', 'Array', 'String'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-lg text-xs font-semibold hover:bg-accent-primary hover:text-white transition-all cursor-pointer hover:-translate-y-0.5">
                  {skill}
                </span>
              ))}
              <span className="px-3 py-1.5 text-text-dim hover:text-accent-primary font-bold text-xs cursor-pointer transition-colors flex items-center">
                +2 More
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
