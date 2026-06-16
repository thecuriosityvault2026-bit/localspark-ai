'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const [userRes, projRes] = await Promise.all([
        fetch('/api/user', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/projects', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      if (!userRes.ok || !projRes.ok) {
        localStorage.removeItem('token');
        router.push('/login');
        return;
      }

      const userData = await userRes.json();
      const projData = await projRes.json();
      setUser(userData);
      setProjects(projData.projects || []);
    } catch {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  const remainingGenerations = 3 - (user?.generations_used || 0);
  const isPro = user?.tier === 'pro' || user?.tier === 'lifetime';

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, {user?.name || 'User'}</p>
        </div>
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <div className="text-sm">
            {isPro ? (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">{user.tier === 'lifetime' ? 'Lifetime' : 'Pro'} Plan</span>
            ) : (
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-medium">{remainingGenerations} free generations left</span>
            )}
          </div>
          <button
            onClick={() => router.push('/generator')}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition"
          >
            New Generation
          </button>
          <button onClick={handleLogout} className="text-gray-500 hover:text-gray-700 text-sm">Logout</button>
        </div>
      </div>

      {/* Projects */}
      {projects.length === 0 ? (
        <div className="bg-gray-50 rounded-xl p-12 text-center">
          <h2 className="text-xl font-semibold text-gray-900">No projects yet</h2>
          <p className="text-gray-600 mt-2">Create your first content generation to get started.</p>
          <button
            onClick={() => router.push('/generator')}
            className="mt-4 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition"
          >
            Generate Content
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition cursor-pointer"
              onClick={() => router.push(`/project/${project.id}`)}
            >
              <h3 className="font-semibold text-lg text-gray-900">{project.business_name}</h3>
              <p className="text-sm text-gray-500 mt-1">{project.business_type} • {project.location}</p>
              <p className="text-xs text-gray-400 mt-3">Created {new Date(project.created_at).toLocaleDateString()}</p>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); router.push(`/project/${project.id}`); }}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}