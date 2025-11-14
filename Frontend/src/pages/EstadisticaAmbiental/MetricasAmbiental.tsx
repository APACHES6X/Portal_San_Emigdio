import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Droplets, Zap, TreePine, Leaf, TrendingDown, TrendingUp, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Datos de consumo de agua (m³)
const waterData = [
    { mes: 'Ene', consumo: 450, objetivo: 400 },
    { mes: 'Feb', consumo: 420, objetivo: 400 },
    { mes: 'Mar', consumo: 380, objetivo: 400 },
    { mes: 'Abr', consumo: 350, objetivo: 400 },
    { mes: 'May', consumo: 340, objetivo: 400 },
    { mes: 'Jun', consumo: 320, objetivo: 400 },
];

// Datos de consumo energético (kWh)
const energyData = [
    { mes: 'Ene', solar: 1200, red: 800 },
    { mes: 'Feb', solar: 1400, red: 700 },
    { mes: 'Mar', solar: 1600, red: 650 },
    { mes: 'Abr', solar: 1800, red: 600 },
    { mes: 'May', solar: 2000, red: 550 },
    { mes: 'Jun', solar: 2200, red: 500 },
];

// Datos de residuos (kg)
const wasteData = [
    { tipo: 'Reciclable', cantidad: 450, color: '#10b981' },
    { tipo: 'Orgánico', cantidad: 320, color: '#f59e0b' },
    { tipo: 'No reciclable', cantidad: 150, color: '#ef4444' },
];

// Datos de biodiversidad
const biodiversityData = [
    { mes: 'Ene', especies: 45 },
    { mes: 'Feb', especies: 48 },
    { mes: 'Mar', especies: 52 },
    { mes: 'Abr', especies: 58 },
    { mes: 'May', especies: 62 },
    { mes: 'Jun', especies: 65 },
];

const StatCard: React.FC<{
    title: string;
    value: string;
    unit: string;
    trend: number;
    icon: React.ReactNode;
    color: string;
}> = ({ title, value, unit, trend, icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
                    <span className="text-gray-500 text-sm">{unit}</span>
                </div>
            </div>
            <div className={`p-3 rounded-lg ${color}`}>
                {icon}
            </div>
        </div>
        <div className="mt-4 flex items-center gap-1">
            {trend > 0 ? (
                <TrendingUp className="w-4 h-4 text-red-500" />
            ) : (
                <TrendingDown className="w-4 h-4 text-green-500" />
            )}
            <span className={`text-sm font-medium ${trend > 0 ? 'text-red-500' : 'text-green-500'}`}>
                {Math.abs(trend)}% vs mes anterior
            </span>
        </div>
    </div>
);

const MetricasAmbiental: React.FC = () => {
    const navigate = useNavigate();
    const [selectedPeriod, setSelectedPeriod] = useState('6m');

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center justify-between w-full">
                            <button 
                                onClick={() => navigate('/dashboard')}
                                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors flex-shrink-0"
                            >
                                <ArrowLeft className="w-5 h-5 mr-2" />
                                <span className="text-sm font-medium">Volver al dashboard</span>
                            </button>
                            <div className="absolute left-1/2 transform -translate-x-1/2">
                                <h1 className="text-2xl font-bold text-gray-900">Estadísticas Ambientales</h1>
                                <p className="text-gray-600 mt-1 text-center">Centro de Educación Ambiental</p>
                            </div>
                        </div>
                        <select 
                            value={selectedPeriod}
                            onChange={(e) => setSelectedPeriod(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                            <option value="1m">Último mes</option>
                            <option value="3m">3 meses</option>
                            <option value="6m">6 meses</option>
                            <option value="1y">1 año</option>
                        </select>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Tarjetas de resumen */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Consumo de Agua"
                        value="320"
                        unit="m³/mes"
                        trend={-5.9}
                        icon={<Droplets className="w-6 h-6 text-blue-600" />}
                        color="bg-blue-50"
                    />
                    <StatCard
                        title="Energía Solar"
                        value="2,200"
                        unit="kWh/mes"
                        trend={-10}
                        icon={<Zap className="w-6 h-6 text-yellow-600" />}
                        color="bg-yellow-50"
                    />
                    <StatCard
                        title="Especies Registradas"
                        value="65"
                        unit="especies"
                        trend={-4.8}
                        icon={<TreePine className="w-6 h-6 text-green-600" />}
                        color="bg-green-50"
                    />
                    <StatCard
                        title="Reciclaje"
                        value="48.9"
                        unit="% total"
                        trend={-3.2}
                        icon={<Leaf className="w-6 h-6 text-emerald-600" />}
                        color="bg-emerald-50"
                    />
                </div>

                {/* Gráficos principales */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Consumo de agua */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Consumo de Agua</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <AreaChart data={waterData}>
                                <defs>
                                    <linearGradient id="colorConsumo" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="mes" stroke="#9ca3af" />
                                <YAxis stroke="#9ca3af" />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                />
                                <Legend />
                                <Area 
                                    type="monotone" 
                                    dataKey="consumo" 
                                    stroke="#3b82f6" 
                                    fillOpacity={1} 
                                    fill="url(#colorConsumo)"
                                    name="Consumo (m³)"
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="objetivo" 
                                    stroke="#10b981" 
                                    strokeDasharray="5 5"
                                    name="Objetivo"
                                    dot={false}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Energía */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Consumo Energético</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={energyData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="mes" stroke="#9ca3af" />
                                <YAxis stroke="#9ca3af" />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                />
                                <Legend />
                                <Bar dataKey="solar" fill="#f59e0b" name="Energía Solar (kWh)" radius={[8, 8, 0, 0]} />
                                <Bar dataKey="red" fill="#6366f1" name="Red Eléctrica (kWh)" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Gráficos secundarios */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Gestión de residuos */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Gestión de Residuos</h3>
                        <div className="flex items-center justify-center">
                            <ResponsiveContainer width="100%" height={280}>
                                <PieChart>
                                    <Pie
                                        data={wasteData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="cantidad"
                                    >
                                        {wasteData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 space-y-2">
                            {wasteData.map((item, index) => (
                                <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                        <span className="text-sm text-gray-600">{item.tipo}</span>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-900">{item.cantidad} kg</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Biodiversidad */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Biodiversidad Registrada</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <LineChart data={biodiversityData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="mes" stroke="#9ca3af" />
                                <YAxis stroke="#9ca3af" />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                                />
                                <Legend />
                                <Line 
                                    type="monotone" 
                                    dataKey="especies" 
                                    stroke="#10b981" 
                                    strokeWidth={3}
                                    name="Especies observadas"
                                    dot={{ fill: '#10b981', r: 5 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MetricasAmbiental;