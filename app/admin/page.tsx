"use client";

import { useState, useEffect } from "react";
import { Users, Building2, Clock, CheckCircle2, TrendingUp, Map, Home, Key } from "lucide-react";
import { collection, getDocs, orderBy, query, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION } from "@/lib/firestore";
import Link from "next/link";

interface Stats {
  totalListings: number;
  active: number;
  pending: number;
  sold: number;
  byType: Record<string, number>;
  byCity: Record<string, number>;
  totalUsers: number;
}

export default function AdminOverview() {
  const [stats, setStats] = useState<Stats>({
    totalListings: 0, active: 0, pending: 0, sold: 0,
    byType: {}, byCity: {}, totalUsers: 0,
  });
  const [recentListings, setRecentListings] = useState<any[]>([]);
  const [recentUsers, setRecentUsers]       = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        // Properties
        const allProps = await getDocs(collection(db, PROPERTIES_COLLECTION));
        const byType: Record<string, number> = {};
        const byCity: Record<string, number> = {};
        let active = 0, pending = 0, sold = 0;

        allProps.forEach((d) => {
          const p = d.data();
          if (p.status === "active")  active++;
          if (p.status === "pending") pending++;
          if (p.status === "sold" || p.status === "rented") sold++;
          if (p.type)  byType[p.type]  = (byType[p.type]  ?? 0) + 1;
          if (p.city)  byCity[p.city]  = (byCity[p.city]  ?? 0) + 1;
        });

        // Recent listings
        const recentQ = query(collection(db, PROPERTIES_COLLECTION), orderBy("createdAt", "desc"), limit(5));
        const recentSnap = await getDocs(recentQ);
        setRecentListings(recentSnap.docs.map(d => ({ id: d.id, ...d.data() })));

        // Users
        const usersSnap = await getDocs(collection(db, "users"));
        const recentUsersQ = query(collection(db, "users"), orderBy("createdAt", "desc"), limit(5));
        const recentUsersSnap = await getDocs(recentUsersQ);
        setRecentUsers(recentUsersSnap.docs.map(d => ({ id: d.id, ...d.data() })));

        setStats({
          totalListings: allProps.size, active, pending, sold,
          byType, byCity, totalUsers: usersSnap.size,
        });
      } catch (e) {
        console.error("Admin overview fetch failed:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const typeIcon: Record<string, React.ReactNode> = {
    Plot: <Map className="w-4 h-4" />,
    Villa: <Home className="w-4 h-4" />,
    Flat: <Building2 className="w-4 h-4" />,
    Rental: <Key className="w-4 h-4" />,
  };

  const typeColor: Record<string, string> = {
    Plot: "bg-amber-100 text-amber-700",
    Villa: "bg-emerald-100 text-emerald-700",
    Flat: "bg-blue-100 text-blue-700",
    Rental: "bg-purple-100 text-purple-700",
  };

  const topCities = Object.entries(stats.byCity)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in slide-in-from-right fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-1">Admin Dashboard</h1>
        <p className="text-slate-500">Real-time platform overview.</p>
      </div>

      {/* ── Top stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: "Total Users",    value: stats.totalUsers,    icon: <Users className="w-6 h-6 text-blue-500" />,    bg: "bg-blue-50",    border: "border-blue-100" },
          { label: "Active Listings",value: stats.active,        icon: <CheckCircle2 className="w-6 h-6 text-emerald-500" />, bg: "bg-emerald-50", border: "border-emerald-100" },
          { label: "Pending Review", value: stats.pending,       icon: <Clock className="w-6 h-6 text-amber-500" />,   bg: "bg-amber-50",   border: "border-amber-100" },
          { label: "Total Listings", value: stats.totalListings, icon: <Building2 className="w-6 h-6 text-purple-500" />, bg: "bg-purple-50",  border: "border-purple-100" },
        ].map((s) => (
          <div key={s.label} className={`bg-white p-5 rounded-2xl border ${s.border} shadow-sm`}>
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${s.bg}`}>{s.icon}</div>
            <p className="text-3xl font-extrabold text-slate-900">{s.value.toLocaleString()}</p>
            <p className="text-slate-500 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── Listings by type ── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Listings by Type
          </h2>
          <div className="space-y-3">
            {Object.entries(stats.byType).map(([type, count]) => {
              const pct = stats.totalListings > 0 ? Math.round((count / stats.totalListings) * 100) : 0;
              return (
                <div key={type}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded-md ${typeColor[type] ?? "bg-slate-100 text-slate-600"}`}>
                      {typeIcon[type]} {type}
                    </span>
                    <span className="text-slate-600 font-semibold text-sm">{count} ({pct}%)</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
            {Object.keys(stats.byType).length === 0 && (
              <p className="text-slate-400 text-sm">No listing data yet.</p>
            )}
          </div>
        </div>

        {/* ── Top cities ── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h2 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Map className="w-5 h-5 text-primary" /> Top Cities
          </h2>
          <div className="space-y-2">
            {topCities.length > 0 ? topCities.map(([city, count]) => (
              <div key={city} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <span className="text-slate-700 font-medium text-sm">{city}</span>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full">
                  {count} listing{count !== 1 ? "s" : ""}
                </span>
              </div>
            )) : (
              <p className="text-slate-400 text-sm">No city data yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* ── Recent listings ── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">Recent Listings</h2>
          <Link href="/admin/listings" className="text-primary text-sm font-semibold hover:underline">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-3 font-semibold text-slate-500">Property</th>
                <th className="px-5 py-3 font-semibold text-slate-500">City</th>
                <th className="px-5 py-3 font-semibold text-slate-500">Status</th>
                <th className="px-5 py-3 font-semibold text-slate-500 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentListings.length > 0 ? recentListings.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                        {l.images?.[0] && <img src={l.images[0]} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 line-clamp-1 text-sm">{l.title}</p>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${typeColor[l.type] ?? "bg-slate-100 text-slate-600"}`}>{l.type}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-500 text-sm">{l.city ?? "—"}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                      l.status === "active" ? "bg-emerald-100 text-emerald-700"
                      : l.status === "pending" ? "bg-amber-100 text-amber-700"
                      : "bg-slate-100 text-slate-600"
                    }`}>{l.status}</span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link href={`/property/${l.id}`} target="_blank"
                      className="text-primary text-xs font-semibold hover:underline">View →</Link>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="px-5 py-10 text-center text-slate-400">No listings yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Recent users ── */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">Recent User Registrations</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-3 font-semibold text-slate-500">User</th>
                <th className="px-5 py-3 font-semibold text-slate-500">Email</th>
                <th className="px-5 py-3 font-semibold text-slate-500">Role</th>
                <th className="px-5 py-3 font-semibold text-slate-500">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentUsers.length > 0 ? recentUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm overflow-hidden">
                        {u.photoURL
                          ? <img src={u.photoURL} alt="" className="w-full h-full object-cover" />
                          : (u.name || u.email || "U").charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-slate-900 text-sm">{u.name ?? "Anonymous"}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-500 text-sm">{u.email ?? "—"}</td>
                  <td className="px-5 py-3">
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs font-semibold capitalize">{u.role ?? "user"}</span>
                  </td>
                  <td className="px-5 py-3 text-slate-400 text-sm">
                    {u.createdAt?.seconds ? new Date(u.createdAt.seconds * 1000).toLocaleDateString("en-IN") : "—"}
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="px-5 py-10 text-center text-slate-400">No users yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending approvals CTA */}
      {stats.pending > 0 && (
        <Link href="/admin/approvals"
          className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-2xl p-5 hover:bg-amber-100 transition-colors">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-amber-600" />
            <div>
              <p className="font-bold text-slate-900">{stats.pending} listing{stats.pending !== 1 ? "s" : ""} awaiting approval</p>
              <p className="text-slate-500 text-sm">Review and approve pending submissions</p>
            </div>
          </div>
          <span className="text-amber-600 font-bold text-sm">Review Now →</span>
        </Link>
      )}
    </div>
  );
}
