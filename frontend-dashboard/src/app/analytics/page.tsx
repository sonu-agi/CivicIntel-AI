import { BarChart3, TrendingUp } from 'lucide-react';
import TrendChart from "@/components/TrendChart";
import HealthScore from "@/components/HealthScore";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-main">Resolution Analytics</h2>
        <p className="text-text-muted text-sm">AI-driven insights on resolution times and department efficiency.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-border bg-surface">
             <h3 className="text-lg font-semibold text-text-main">30-Day Resolution Trends</h3>
          </div>
          <div className="p-6 bg-surface h-80">
            <TrendChart />
          </div>
        </div>
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-border bg-surface">
             <h3 className="text-lg font-semibold text-text-main">Ward Health Index</h3>
          </div>
          <div className="p-6 bg-surface">
            <HealthScore />
          </div>
        </div>
      </div>
    </div>
  );
}
