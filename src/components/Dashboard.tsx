"use client";

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Moon, Sun, Activity, Brain } from 'lucide-react';

const mockData = [
    { day: 'Mon', sleep: 7, stress: 3, migraine: 0 },
    { day: 'Tue', sleep: 6, stress: 5, migraine: 1 },
    { day: 'Wed', sleep: 8, stress: 2, migraine: 0 },
    { day: 'Thu', sleep: 5, stress: 8, migraine: 2 },
    { day: 'Fri', sleep: 7, stress: 4, migraine: 0 },
    { day: 'Sat', sleep: 9, stress: 1, migraine: 0 },
    { day: 'Sun', sleep: 8, stress: 2, migraine: 0 },
];

export default function Dashboard() {
    return (
        <div className="p-6 space-y-8 bg-background min-h-screen text-foreground">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-primary">Migraine Tracker</h1>
                    <p className="text-secondary-foreground">Welcome back, tracking your wellness.</p>
                </div>
                <div className="flex space-x-4">
                    <div className="p-3 bg-white rounded-full shadow-sm">
                        <Sun className="w-6 h-6 text-yellow-500" />
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Quick Stats */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="p-3 bg-blue-50 rounded-full text-blue-500">
                            <Moon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Avg Sleep</p>
                            <h3 className="text-2xl font-bold text-gray-800">7.2 hrs</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="p-3 bg-purple-50 rounded-full text-purple-500">
                            <Activity className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Avg Stress</p>
                            <h3 className="text-2xl font-bold text-gray-800">Low</h3>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="p-3 bg-red-50 rounded-full text-red-500">
                            <Brain className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Migraines (Week)</p>
                            <h3 className="text-2xl font-bold text-gray-800">1</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold mb-6 text-gray-800">Sleep & Stress Patterns</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={mockData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="day" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Line type="monotone" dataKey="sleep" stroke="#6A5ACD" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="stress" stroke="#FF7F50" strokeWidth={3} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold mb-6 text-gray-800">Migraine Intensity</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={mockData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="day" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="migraine" fill="#1A1B41" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
