import { ProblemSet } from './components/ProblemSet';

export function SavedView() {
  return (
    <div className="w-full">
      <ProblemSet savedOnly />
    </div>
  );
}
