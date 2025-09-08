import BadgesCard from '@/components/gamification/badges-card';
import ProgressCard from '@/components/gamification/progress-card';
import LessonView from '@/components/learning/lesson-view';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <ProgressCard />
        </div>
        <div className="lg:col-span-1">
            <BadgesCard />
        </div>
      </div>
      <LessonView />
    </div>
  );
}
