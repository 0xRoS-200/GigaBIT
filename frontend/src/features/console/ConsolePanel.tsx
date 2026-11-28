import { useState } from 'react';
import { Terminal } from 'lucide-react';
import type { EvalResult, Problem } from '../../types';
import { PanelShell } from '../../components/layout/PanelShell';
import { TestcaseTab } from './TestcaseTab';
import { ResultTab } from './ResultTab';
import { ComplexityTab } from './ComplexityTab';

type Tab = 'testcase' | 'result' | 'complexity';

interface Props {
  problem: Problem;
  loading: boolean;
  testResults: EvalResult | null;
  code: string;
  language: string;
  mountDelay?: number;
}

export function ConsolePanel({ problem, loading, testResults, code, language }: Props) {
  const [activeTab, setActiveTab]     = useState<Tab>('testcase');
  const [selectedCase, setSelectedCase] = useState(0);
  const [prevLoading, setPrevLoading] = useState(loading);

  if (loading && !prevLoading) {
    setPrevLoading(true);
    setActiveTab('result');
    setSelectedCase(0);
  } else if (!loading && prevLoading) {
    setPrevLoading(false);
    if (testResults) {
      setActiveTab('result');
      setSelectedCase(0);
    }
  }

  const allPassed = testResults && !testResults.error && testResults.pass_percentage === 100;

  const TABS = [
    { id: 'testcase' as Tab, label: 'Testcase', icon: Terminal },
    {
      id: 'result' as Tab,
      label: 'Result',
      icon: Terminal,
      dot: testResults && !testResults.error
        ? (allPassed ? 'green' as const : 'red' as const)
        : null,
    },
    { id: 'complexity' as Tab, label: 'Complexity', icon: Terminal },
  ];

  return (
    <div className="h-full">
      <PanelShell
        tabs={TABS}
        activeTab={activeTab}
        onTabChange={(id) => setActiveTab(id as Tab)}
        tabBarBg="var(--bg-toolbar)"
      >
        <div style={{ background: 'var(--bg-surface)', minHeight: '100%' }}>
          {activeTab === 'testcase' ? (
            <TestcaseTab problem={problem} />
          ) : activeTab === 'complexity' ? (
            <ComplexityTab problem={problem} code={code} language={language} />
          ) : (
            <ResultTab
              loading={loading}
              testResults={testResults}
              selectedCase={selectedCase}
              onSelectCase={setSelectedCase}
            />
          )}
        </div>
      </PanelShell>
    </div>
  );
}
