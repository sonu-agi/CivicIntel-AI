import { Activity, ShieldCheck, AlertTriangle } from "lucide-react";

export default function HealthScore() {
  const wards = [
    { name: "Zone 13 (Adyar)", score: "A", status: "Healthy", color: "text-success", bg: "bg-success/10", icon: ShieldCheck },
    { name: "Zone 10 (T Nagar)", score: "B", status: "Stable", color: "text-primary", bg: "bg-primary/10", icon: Activity },
    { name: "Kanchipuram District", score: "D", status: "At Risk", color: "text-danger", bg: "bg-danger/10", icon: AlertTriangle },
  ];

  return (
    <div className="flex flex-col gap-4">
      {wards.map((ward, i) => {
        const Icon = ward.icon;
        return (
          <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-border bg-surface-hover/50 hover:bg-surface-hover transition-colors">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${ward.bg} ${ward.color}`}>
                {ward.score}
              </div>
              <div>
                <h4 className="font-semibold text-text-main">{ward.name}</h4>
                <div className="flex items-center gap-1.5 mt-1 text-sm text-text-muted">
                  <Icon className={`w-4 h-4 ${ward.color}`} />
                  <span>{ward.status}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-text-main">AI Predicted Risk</div>
              <div className="w-24 h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
                <div 
                  className={`h-full rounded-full ${ward.score === 'A' ? 'bg-success w-1/4' : ward.score === 'B' ? 'bg-primary w-2/4' : 'bg-danger w-3/4'}`}
                ></div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  );
}
