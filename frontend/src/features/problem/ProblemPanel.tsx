import { useState } from 'react';
import { BookOpen, Code2, BarChart2, Clock, Sparkles } from 'lucide-react';
import type { Problem, Submission } from '../../types';
import { PanelShell } from '../../components/layout/PanelShell';
import { AnimatedContent } from '../../components/ui/AnimatedContent';
import { Description } from './Description';
import { SubmissionsTab } from './SubmissionsTab';
import { SolutionsTab } from './SolutionsTab';

type Tab = 'description' | 'editorial' | 'solutions' | 'submissions';

const TABS = [
  { id: 'description' as Tab,  label: 'Description',  icon: BookOpen },
  { id: 'editorial'   as Tab,  label: 'Editorial',    icon: Code2 },
  { id: 'solutions'   as Tab,  label: 'Solutions',    icon: BarChart2 },
  { id: 'submissions' as Tab,  label: 'Submissions',  icon: Clock },
];

interface Props {
  problem: Problem;
  submissions: Submission[];
  mountDelay?: number;
}

export function ProblemPanel({ problem, submissions }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('description');

  return (
    <div className="h-full">
      <PanelShell
        tabs={TABS}
        activeTab={activeTab}
        onTabChange={(id) => setActiveTab(id as Tab)}
      >
        {activeTab === 'description' ? (
          <Description problem={problem} />
        ) : activeTab === 'submissions' ? (
          <SubmissionsTab submissions={submissions} />
        ) : activeTab === 'solutions' ? (
          <SolutionsTab problem={problem} submissions={submissions} />
        ) : (
          <AnimatedContent id={activeTab}>
            <div className="flex flex-col items-center justify-center h-48 gap-3 text-[var(--text-dim)] text-[12.5px]">
              <Sparkles size={28} className="text-[var(--border-muted)]" />
              <p className="m-0">Coming soon</p>
            </div>
          </AnimatedContent>
        )}
      </PanelShell>
    </div>
  );
}

