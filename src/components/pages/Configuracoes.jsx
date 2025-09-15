// src/pages/Configuracoes.jsx
import React, { useState } from 'react';

const Configuracoes = () => {
    const [idioma, setIdioma] = useState('pt-BR');
    const [fusoHorario, setFusoHorario] = useState('America/Sao_Paulo');
    const [notificacoesEmail, setNotificacoesEmail] = useState(true);
    const [alertasApp, setAlertasApp] = useState(true);
    const [frequenciaAlertas, setFrequenciaAlertas] = useState('diariamente');
    const [autenticacaoDoisFatores, setAutenticacaoDoisFatores] = useState(false);
    const [nomeCompleto, setNomeCompleto] = useState('Alex Johnson');
    const [email, setEmail] = useState('alex.johnson@example.com');
    const [modoEscuro, setModoEscuro] = useState(true);

    const handleSave = () => {
        // Lógica para salvar as configurações
        console.log("Configurações salvas!");
        // Você pode integrar com uma API ou contexto global aqui
    };

    return (
        <div className="flex-1 p-6 bg-gray-900 text-gray-100 min-h-screen animate-fade-in">
            <h1 className="text-3xl font-bold mb-8 text-white">Configurações</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Configurações Gerais */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">Configurações Gerais</h2>

                    <div className="mb-4">
                        <label htmlFor="idioma" className="block text-sm font-medium text-gray-400 mb-2">Idioma</label>
                        <select
                            id="idioma"
                            value={idioma}
                            onChange={(e) => setIdioma(e.target.value)}
                            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                        >
                            <option value="pt-BR">Português (Brasil)</option>
                            <option value="en-US">English (US)</option>
                            <option value="es-ES">Español (ES)</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="fusoHorario" className="block text-sm font-medium text-gray-400 mb-2">Fuso Horário</label>
                        <select
                            id="fusoHorario"
                            value={fusoHorario}
                            onChange={(e) => setFusoHorario(e.target.value)}
                            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                        >
                            <option value="America/Sao_Paulo">(UTC-03:00) Brasília</option>
                            <option value="America/New_York">(UTC-05:00) Eastern Time (US & Canada)</option>
                        </select>
                    </div>

                    <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400">Modo Escuro</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                value=""
                                className="sr-only peer"
                                checked={modoEscuro}
                                onChange={() => setModoEscuro(!modoEscuro)}
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>
                </div>

                {/* Notificações */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">Notificações</h2>

                    <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400">Notificações por Email</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                value=""
                                className="sr-only peer"
                                checked={notificacoesEmail}
                                onChange={() => setNotificacoesEmail(!notificacoesEmail)}
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>

                    <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400">Alertas no Aplicativo</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                value=""
                                className="sr-only peer"
                                checked={alertasApp}
                                onChange={() => setAlertasApp(!alertasApp)}
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="frequenciaAlertas" className="block text-sm font-medium text-gray-400 mb-2">Frequência dos Alertas</label>
                        <select
                            id="frequenciaAlertas"
                            value={frequenciaAlertas}
                            onChange={(e) => setFrequenciaAlertas(e.target.value)}
                            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                        >
                            <option value="diariamente">Diariamente</option>
                            <option value="semanalmente">Semanalmente</option>
                            <option value="mensalmente">Mensalmente</option>
                        </select>
                    </div>
                </div>

                {/* Informações da Conta */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">Informações da Conta</h2>

                    <div className="mb-4">
                        <label htmlFor="nomeCompleto" className="block text-sm font-medium text-gray-400 mb-2">Nome Completo</label>
                        <input
                            type="text"
                            id="nomeCompleto"
                            value={nomeCompleto}
                            onChange={(e) => setNomeCompleto(e.target.value)}
                            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                        />
                    </div>
                </div>

                {/* Segurança */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <h2 className="text-xl font-semibold mb-4 text-gray-200">Segurança</h2>

                    <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400">Autenticação de Dois Fatores</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                value=""
                                className="sr-only peer"
                                checked={autenticacaoDoisFatores}
                                onChange={() => setAutenticacaoDoisFatores(!autenticacaoDoisFatores)}
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>

                    <div className="mb-4">
                        <button
                            onClick={() => alert("Função 'Gerenciar Dispositivos' ainda não implementada.")}
                            className="w-full p-3 bg-gray-700 text-indigo-300 rounded-md hover:bg-gray-600 transition-colors duration-200"
                        >
                            Gerenciar Dispositivos
                        </button>
                    </div>

                    <div>
                        <button
                            onClick={() => alert("Função 'Redefinir Senha' ainda não implementada.")}
                            className="w-full p-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200"
                        >
                            Redefinir Senha
                        </button>
                    </div>
                </div>
            </div>

            {/* Botões de Ação */}
            <div className="mt-8 flex justify-end space-x-4">
                <button
                    onClick={() => alert("Ações canceladas.")}
                    className="px-6 py-3 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors duration-200"
                >
                    Cancelar
                </button>
                <button
                    onClick={handleSave}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-200 animate-pulse-once"
                >
                    Salvar Alterações
                </button>
            </div>
        </div>
    );
};

export default Configuracoes;