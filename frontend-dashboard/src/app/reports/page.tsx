import { MapPin, CircleDot } from 'lucide-react';
import MapWrapper from "@/components/MapWrapper";

async function getComplaints() {
  return [
    { id: "TN-992", title: "Severe Pothole on OMR", location: "OMR Road, Zone 15", priority: "High Priority", department: "Roads & Traffic", status: "AI Validated", lat: 12.967, lng: 80.25, image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=400&q=80' },
    { id: "TN-993", title: "Illegal Garbage Dumping", location: "T Nagar, Zone 10", priority: "High Priority", department: "Solid Waste Management", status: "Pending Review", lat: 13.04, lng: 80.23, image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=400&q=80' },
    { id: "TN-994", title: "Broken Streetlight", location: "Kanchipuram North", priority: "Standard", department: "Electricity", status: "Resolved", lat: 12.83, lng: 79.70, image: 'https://images.unsplash.com/photo-1517700687132-0268ec3bce22?auto=format&fit=crop&w=400&q=80' },
    { id: "TN-995", title: "Water Pipe Burst", location: "Velachery, Zone 13", priority: "High Priority", department: "Hydraulics", status: "AI Validated", lat: 12.98, lng: 80.22, image: 'https://images.unsplash.com/photo-1581699741517-50e50d0bbbc9?auto=format&fit=crop&w=400&q=80' },
  ];
}

export default async function ReportsPage() {
  const complaints = await getComplaints();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-text-main">Citizen Reports</h2>
        <p className="text-text-muted text-sm">Detailed view and interactive map of all community issues across Chennai & Kanchipuram.</p>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-4 bg-surface h-[400px]">
          <MapWrapper complaints={complaints} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {complaints.map((c, i) => (
          <div key={i} className="glass-card overflow-hidden rounded-xl border border-border bg-surface">
            <div className="h-40 w-full">
              <img src={c.image} alt="Report evidence" className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-text-main truncate">{c.title}</h4>
              <p className="text-xs text-text-muted mt-1">{c.location}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-primary">{c.status}</span>
                <span className="text-xs font-medium bg-background px-2 py-1 rounded-md border border-border">{c.id}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
