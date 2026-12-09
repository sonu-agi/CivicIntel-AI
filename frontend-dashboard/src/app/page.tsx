"use client";

import { useState, useEffect } from "react";
import { FileText, HeartHandshake, AlertCircle, MapPin, CircleDot } from "lucide-react";
import MapWrapper from "@/components/MapWrapper";
import TrendChart from "@/components/TrendChart";
import HealthScore from "@/components/HealthScore";

export default function Home() {
  const [complaints, setComplaints] = useState<any[]>([]);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await fetch("http://localhost:8002/api/complaints");
        if (res.ok) {
          const data = await res.json();
          setComplaints(data);
        }
      } catch (e) {
        console.error("Failed to fetch complaints", e);
      }
    };

    fetchComplaints();
    const interval = setInterval(fetchComplaints, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-main">Welcome back, Sonal</h2>
        <p className="text-text-muted text-sm">Here is the latest community feedback and resolution status.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-medium text-text-muted">New Reports Today</h3>
            <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary"><FileText className="w-5 h-5" /></span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{Math.max(142, complaints.length)}</span>
            <span className="text-xs font-medium text-success">+12% from yesterday</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-medium text-text-muted">Community Satisfaction</h3>
            <span className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent"><HeartHandshake className="w-5 h-5" /></span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-accent">78%</span>
            <span className="text-xs font-medium text-success">Trending positively</span>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-medium text-text-muted">Urgent Attentions</h3>
            <span className="w-10 h-10 rounded-full bg-danger/10 flex items-center justify-center text-danger"><AlertCircle className="w-5 h-5" /></span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-danger">{complaints.filter((c: any) => c.priority === 'High Priority').length || 12}</span>
            <span className="text-xs font-medium text-danger">Safety hazards reported</span>
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-border bg-surface">
          <h3 className="text-lg font-semibold text-text-main">Civic Hotspots & Live Incidents</h3>
          <p className="text-sm text-text-muted mt-1">Geographic distribution of reported civic issues across the region.</p>
        </div>
        <div className="p-4 bg-surface">
          <MapWrapper complaints={complaints} />
        </div>
      </div>

      {/* Analytics Grid: Trend Chart & Health Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card overflow-hidden">
          <div className="p-6 border-b border-border bg-surface flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-text-main">Incident Resolution Trends</h3>
              <p className="text-sm text-text-muted mt-1">AI-tracked velocity of reported vs resolved civic issues.</p>
            </div>
            <select className="bg-background border border-border text-sm rounded-lg px-3 py-1.5 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="p-6 bg-surface">
            <TrendChart />
          </div>
        </div>

        <div className="lg:col-span-1 glass-card overflow-hidden">
          <div className="p-6 border-b border-border bg-surface">
            <h3 className="text-lg font-semibold text-text-main">Civic Health Index</h3>
            <p className="text-sm text-text-muted mt-1">Live ward-level risk assessments.</p>
          </div>
          <div className="p-6 bg-surface">
            <HealthScore />
          </div>
        </div>
      </div>

      {/* Recent Complaints Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center bg-surface">
          <h3 className="text-lg font-semibold text-text-main">Recent Citizen Reports</h3>
          <button className="text-sm px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors font-medium shadow-sm">
            View All Reports
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-text-muted uppercase bg-surface-hover">
              <tr>
                <th className="px-6 py-4 font-semibold">Evidence</th>
                <th className="px-6 py-4 font-semibold">Issue Description</th>
                <th className="px-6 py-4 font-semibold">Location</th>
                <th className="px-6 py-4 font-semibold">Priority</th>
                <th className="px-6 py-4 font-semibold">Assigned Dept</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {complaints.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-text-muted">No reports found.</td>
                </tr>
              )}
              {complaints.map((complaint: any, i: number) => (
                <tr key={complaint.id || i} className="hover:bg-surface-hover/50 transition-colors bg-surface">
                  <td className="px-6 py-4">
                    <div className="w-16 h-12 rounded-lg overflow-hidden border border-border shadow-sm">
                      <img src={complaint.image} alt="Reported issue" className="w-full h-full object-cover" />
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-text-main">{complaint.title}</td>
                  <td className="px-6 py-4 text-text-muted flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {complaint.location}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${complaint.priority === 'High Priority' ? 'bg-danger/10 text-danger border-danger/20' : 'bg-warning/10 text-warning border-warning/20'}`}>
                      {complaint.priority || 'Standard'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-text-muted font-medium">{complaint.department}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 font-medium">
                      <CircleDot className={`w-3 h-3 ${complaint.status === 'Pending Review' ? 'text-warning' : 'text-primary'}`} /> 
                      {complaint.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
