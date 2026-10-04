export default function Home() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-main">Welcome back, Administrator</h2>
        <p className="text-text-muted text-sm">Here is the latest intelligence from the civic platform.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-medium text-text-muted">Total Complaints Today</h3>
            <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">📝</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">142</span>
            <span className="text-xs font-medium text-success">+12% from yesterday</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-medium text-text-muted">Avg Satisfaction Prediction</h3>
            <span className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent">🤖</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-accent">78%</span>
            <span className="text-xs font-medium text-success">Model confidence: High</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-medium text-text-muted">Critical Issues</h3>
            <span className="w-8 h-8 rounded-full bg-danger/20 flex items-center justify-center text-danger">⚠️</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-danger">12</span>
            <span className="text-xs font-medium text-danger">Needs immediate attention</span>
          </div>
        </div>
      </div>

      {/* Recent Complaints Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Incoming AI-Processed Complaints</h3>
          <button className="text-sm px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-text-muted uppercase bg-surface/50">
              <tr>
                <th className="px-6 py-4 font-medium">Issue</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium">Severity</th>
                <th className="px-6 py-4 font-medium">AI Confidence</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr className="hover:bg-surface-hover/50 transition-colors">
                <td className="px-6 py-4 font-medium">Pothole on Main St</td>
                <td className="px-6 py-4 text-text-muted">Ward A, Sector 4</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-danger/10 text-danger border border-danger/20">High</span>
                </td>
                <td className="px-6 py-4 text-accent font-medium">92% (Vision)</td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-warning"></span> Pending
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-surface-hover/50 transition-colors">
                <td className="px-6 py-4 font-medium">Streetlight Broken</td>
                <td className="px-6 py-4 text-text-muted">Ward B, 2nd Ave</td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-warning/10 text-warning border border-warning/20">Medium</span>
                </td>
                <td className="px-6 py-4 text-accent font-medium">85% (NLP)</td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span> Assigned
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
