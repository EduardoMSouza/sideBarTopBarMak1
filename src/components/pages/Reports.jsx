// src/pages/Relatorios.jsx
import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Dados de exemplo para os gráficos
const pesoAoLongosDoTempo = [
    { name: 'Jan', peso: 75 }, { name: 'Fev', peso: 74.5 }, { name: 'Mar', peso: 74 },
    { name: 'Abr', peso: 73.8 }, { name: 'Mai', peso: 73.5 }, { name: 'Jun', peso: 73.2 },
    { name: 'Jul', peso: 73 }, { name: 'Ago', peso: 72.8 }, { name: 'Set', peso: 72.5 },
    { name: 'Out', peso: 72.3 }, { name: 'Nov', peso: 72 }, { name: 'Dez', peso: 71.8 },
];

const caloriasQueimadas = [
    { name: 'Sem 1', calorias: 2500 }, { name: 'Sem 2', calorias: 2700 }, { name: 'Sem 3', calorias: 2600 },
    { name: 'Sem 4', calorias: 2800 },
];

const imcGorduraCorporal = [
    { name: 'Jan', imc: 24, gordura: 20 }, { name: 'Fev', imc: 23.8, gordura: 19.8 },
    { name: 'Mar', imc: 23.5, gordura: 19.5 }, { name: 'Abr', imc: 23.3, gordura: 19.3 },
    { name: 'Mai', imc: 23, gordura: 19 },
];

const Relatorios = () => {
    return (
        <div className="flex-1 p-6 bg-gray-900 text-gray-100 min-h-screen animate-fade-in">
            <h1 className="text-3xl font-bold mb-8 text-white">Relatórios de Progresso</h1>

            {/* Visão Geral do Progresso */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Peso ao Longo do Tempo */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">Peso ao Longo do Tempo</h2>
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={pesoAoLongosDoTempo}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                            <XAxis dataKey="name" stroke="#cbd5e0" />
                            <YAxis stroke="#cbd5e0" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#2d3748', border: 'none', borderRadius: '4px' }}
                                itemStyle={{ color: '#e2e8f0' }}
                                labelStyle={{ color: '#a0aec0' }}
                            />
                            <Line type="monotone" dataKey="peso" stroke="#8884d8" strokeWidth={2} dot={{ stroke: '#8884d8', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Calorias Queimadas (Semanal) */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">Calorias Queimadas (Semanal)</h2>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={caloriasQueimadas}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                            <XAxis dataKey="name" stroke="#cbd5e0" />
                            <YAxis stroke="#cbd5e0" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#2d3748', border: 'none', borderRadius: '4px' }}
                                itemStyle={{ color: '#e2e8f0' }}
                                labelStyle={{ color: '#a0aec0' }}
                            />
                            <Bar dataKey="calorias" fill="#82ca9d" className="animate-bar-fill" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Gênero (Exemplo de Progresso Circular) */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md flex flex-col items-center justify-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">Progresso Geral</h2>
                    <div className="relative w-32 h-32">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            <circle
                                className="text-gray-700 stroke-current"
                                strokeWidth="10"
                                cx="50"
                                cy="50"
                                r="40"
                                fill="transparent"
                            ></circle>
                            <circle
                                className="text-indigo-500 stroke-current progress-circle"
                                strokeWidth="10"
                                cx="50"
                                cy="50"
                                r="40"
                                fill="transparent"
                                strokeDasharray="251.2" /* 2 * PI * 40 */
                                strokeDashoffset="62.8" /* 251.2 - (251.2 * 0.75) */
                                strokeLinecap="round"
                                style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
                            ></circle>
                            <text x="50" y="50" fill="white" textAnchor="middle" dy=".3em" className="text-2xl font-bold">75%</text>
                        </svg>
                    </div>
                </div>

                {/* IMC & Gordura Corporal */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">IMC & Gordura Corporal</h2>
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={imcGorduraCorporal}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                            <XAxis dataKey="name" stroke="#cbd5e0" />
                            <YAxis stroke="#cbd5e0" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#2d3748', border: 'none', borderRadius: '4px' }}
                                itemStyle={{ color: '#e2e8f0' }}
                                labelStyle={{ color: '#a0aec0' }}
                            />
                            <Line type="monotone" dataKey="imc" stroke="#ffc658" strokeWidth={2} dot={{ stroke: '#ffc658', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="gordura" stroke="#ff7300" strokeWidth={2} dot={{ stroke: '#ff7300', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Relatórios Detalhados - Tabela */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-md mb-8 hover:shadow-lg transition-all duration-300">
                <h2 className="text-xl font-semibold mb-4 text-gray-200">Relatórios Detalhados</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                Data
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                Atividade
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                Resultados
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                Notas
                            </th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                        <tr className="hover:bg-gray-700 transition-colors duration-200">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">2023-10-26</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Treino de Força (Perna)</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Levantamento Terra: 100kg x 5</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Melhor performance</td>
                        </tr>
                        <tr className="hover:bg-gray-700 transition-colors duration-200">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">2023-10-25</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Caminhada (30 min)</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">3.5 km, 250 kcal</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Ritmo moderado</td>
                        </tr>
                        <tr className="hover:bg-gray-700 transition-colors duration-200">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">2023-10-24</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Dieta Registrada</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">1800 kcal</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Dentro da meta</td>
                        </tr>
                        <tr className="hover:bg-gray-700 transition-colors duration-200">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">2023-10-23</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Treino de Força (Braço)</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Rosca Direta: 20kg x 8</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">Bom pump</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Relatorios;