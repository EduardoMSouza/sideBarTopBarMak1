import React from "react";
import { Search, Filter, Bell, Plus, Sun, ChevronDown, Settings } from "lucide-react";

export function Header() {
    return (
        <div className="dark:bg-slate-900/80 border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
                {/* Seção da esquerda - Título do Dashboard */}
                <div>
                    <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                </div>

                {/* Seção do centro - Barra de pesquisa */}
                <div className="flex-1 max-w-lg mx-8">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Digite algo..."
                            className="w-full pl-10 pr-10 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                            <Filter className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Seção da direita - Ações e perfil do usuário */}
                <div className="flex items-center space-x-3">
                    {/* Botão de ação rápida - Adicionar novo item */}
                    <button className="hidden lg:flex items-center space-x-2 py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:shadow transition-all">
                        <Plus className="w-4 h-4" />
                        <span className="text-sm font-medium">Novo</span>
                    </button>

                    {/* Botão para alternar tema (claro/escuro) */}
                    <button className="p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                        <Sun className="w-5 h-5" />
                    </button>

                    {/* Botão de notificações com contador */}
                    <button className="relative p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                        <Bell className="w-5 h-5" />
                        <span className="absolute -top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                            3
                        </span>
                    </button>

                    {/* Botão de configurações */}
                    <button className="p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                        <Settings className="w-5 h-5" />
                    </button>

                    {/* Perfil do usuário com nome e cargo */}
                    <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
                        <img
                            src="src/assets/jayCutleGordo.png" // Substituí a string vazia por um caminho exemplo
                            alt="User"
                            className="w-8 h-8 rounded-full ring-2 ring-blue-500"
                        />
                        <div className="hidden md:block">
                            <p className="text-sm font-medium text-slate-600">Eduardo</p>
                            <p className="text-xs text-slate-500">Administrator</p>
                        </div>
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                    </div>
                </div>
            </div>
        </div>
    );
}