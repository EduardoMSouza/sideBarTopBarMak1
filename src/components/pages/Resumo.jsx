// src/components/pages/Resumo.jsx
import React from 'react';
import { TrendingUp, Scale, Heart, Coffee } from 'lucide-react';
import { Bar } from 'react-chartjs-2'; // Exemplo de importação para gráfico
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function Resumo() {
    // Dados de exemplo para o gráfico de progresso de peso
    const weightData = {
        labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
        datasets: [
            {
                label: 'Peso (kg)',
                data: [75.2, 74.8, 74.5, 74.0],
                backgroundColor: 'rgba(59, 130, 246, 0.8)', // Tailwind blue-500
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: '#cbd5e1', // slate-300
                }
            },
            title: {
                display: true,
                text: 'Progresso de Peso Recente',
                color: '#e2e8f0', // slate-200
            },
        },
        scales: {
            x: {
                ticks: {
                    color: '#94a3b8', // slate-400
                },
                grid: {
                    color: 'rgba(100, 116, 139, 0.2)', // slate-500 com opacidade
                },
            },
            y: {
                ticks: {
                    color: '#94a3b8', // slate-400
                },
                grid: {
                    color: 'rgba(100, 116, 139, 0.2)', // slate-500 com opacidade
                },
            },
        },
    };


    return (
        <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-full text-slate-800 dark:text-slate-200">
            <h1 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Olá, Eduardo!</h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
                Bem-vindo de volta ao seu painel de controle. Aqui está um resumo do seu progresso.
            </p>

            {/* Cards de Métricas Principais */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 flex items-center space-x-4">
                    <div className="p-3 bg-blue-500/20 rounded-xl text-blue-500 dark:text-blue-400">
                        <TrendingUp className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Calorias Consumidas</p>
                        <p className="text-2xl font-bold">1850 <span className="text-base font-normal">kcal</span></p>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 flex items-center space-x-4">
                    <div className="p-3 bg-green-500/20 rounded-xl text-green-500 dark:text-green-400">
                        <Scale className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Peso Atual</p>
                        <p className="text-2xl font-bold">74.0 <span className="text-base font-normal">kg</span></p>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 flex items-center space-x-4">
                    <div className="p-3 bg-red-500/20 rounded-xl text-red-500 dark:text-red-400">
                        <Heart className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Treinos Completos</p>
                        <p className="text-2xl font-bold">12 <span className="text-base font-normal">neste mês</span></p>
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 flex items-center space-x-4">
                    <div className="p-3 bg-orange-500/20 rounded-xl text-orange-500 dark:text-orange-400">
                        <Coffee className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Água Consumida</p>
                        <p className="text-2xl font-bold">2.5 <span className="text-base font-normal">L</span></p>
                    </div>
                </div>
            </div>

            {/* Gráficos e Atividade Recente */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
                    <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Progresso Recente</h2>
                    <div className="h-64"> {/* Altura definida para o gráfico */}
                        <Bar data={weightData} options={chartOptions} />
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
                    <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Atividade Recente</h2>
                    <ul className="space-y-4">
                        <li className="flex items-start space-x-3">
                            <span className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></span>
                            <div>
                                <p className="font-medium">Refeição registrada: <span className="text-slate-600 dark:text-slate-400">Almoço</span></p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">20 minutos atrás</p>
                            </div>
                        </li>
                        <li className="flex items-start space-x-3">
                            <span className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></span>
                            <div>
                                <p className="font-medium">Treino completado: <span className="text-slate-600 dark:text-slate-400">Upper Body</span></p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">1 hora atrás</p>
                            </div>
                        </li>
                        <li className="flex items-start space-x-3">
                            <span className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0"></span>
                            <div>
                                <p className="font-medium">Nova mensagem de <span className="text-slate-600 dark:text-slate-400">Dr. Smith</span></p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">3 horas atrás</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}