"use client";

import { useState, useEffect } from "react";
import { Users, Building2, CheckSquare, TrendingUp } from "lucide-react";
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION } from "@/lib/firestore";
import { UserData } from "@/store/AuthContext";

export default function AdminOverview() {
  const [statsData, setStatsData] = useState({
    users: 0,
    active: 0,
    pending: 0,
    revenue: 0,
  });
  const [recentUsers, setRecentUsers] = useState<{ id: string } & UserData[] | any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        // Fetch properties
        const propsSnapshot = await getDocs(collection(db, PROPERTIES_COLLECTION));
        let activeCount = 0;
        let pendingCount = 0;
        let totalRevenue = 0; // Mock calculation or based on fees. For now we will sum price as mock revenue, OR just leave it as mock metric.
        
        propsSnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.status === "active") activeCount++;
          if (data.status === "pending") pendingCount++;
        });

        // Fetch Users count & recent users
        const usersSnapshot = await getDocs(query(collection(db, "users"), orderBy("createdAt", "desc"), limit(5)));
        const usersCountSnap = await getDocs(collection(db, "users")); // get all users count

        const usersList: any[] = [];
        usersSnapshot.forEach(doc => {
          usersList.push({ id: doc.id, ...doc.data() });
        });

        setStatsData({
          users: usersCountSnap.size,
          active: activeCount,
          pending: pendingCount,
          revenue: activeCount * 499, // mock metric: ₹499 per active listing platform fee
        });
        setRecentUsers(usersList);
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchDashboardData();
  }, []);

  const stats = [
    { label: "Total Users", value: statsData.users.toLocaleString(), change: "+12%", icon: <Users className="w-6 h-6 text-blue-500" />, bg: "bg-blue-100" },
    { label: "Active Listings", value: statsData.active.toLocaleString(), change: "+5%", icon: <Building2 className="w-6 h-6 text-emerald-500" />, bg: "bg-emerald-100" },
    { label: "Pending Approvals", value: statsData.pending.toLocaleString(), change: "-2%", icon: <CheckSquare className="w-6 h-6 text-amber-500" />, bg: "bg-amber-100" },
    { label: "Revenue (Platform Fees)", value: `₹${statsData.revenue.toLocaleString('en-IN')}`, change: "+24%", icon: <TrendingUp className="w-6 h-6 text-purple-500" />, bg: "bg-purple-100" },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-right fade-in">
      
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
        <p className="text-slate-500">Platform overview and key metrics.</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg}`}>
                    {stat.icon}
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
                  <p className="text-slate-500 text-sm font-medium mt-1">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Recent User Registrations</h2>
              <button className="text-primary text-sm font-semibold hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 hidden md:table-header-group">
                  <tr>
                    <th className="px-6 py-4 font-semibold">User</th>
                    <th className="px-6 py-4 font-semibold">Email</th>
                    <th className="px-6 py-4 font-semibold">Role</th>
                    <th className="px-6 py-4 font-semibold">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentUsers.length > 0 ? recentUsers.map((user) => (
                    <tr key={user.id} className="flex flex-col md:table-row p-4 md:p-0 hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden font-bold text-primary">
                            {user.photoURL ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
                            ) : (
                              (user.name || user.email || 'U').charAt(0).toUpperCase()
                            )}
                          </div>
                          <span className="font-semibold text-slate-900">{user.name || 'Anonymous User'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-2 md:py-4 text-slate-500">{user.email || 'N/A'}</td>
                      <td className="px-6 py-2 md:py-4">
                        <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-semibold capitalize">
                          {user.role || 'user'}
                        </span>
                      </td>
                      <td className="px-6 py-2 md:py-4 text-slate-400">
                        {user.createdAt?.seconds 
                          ? new Date(user.createdAt.seconds * 1000).toLocaleDateString()
                          : 'Recently'}
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                        No recent users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
