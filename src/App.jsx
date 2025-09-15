import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Sidebar } from "./components/Layout/Sidebar.jsx";
// 1. Importar o Header
import { Header } from "./components/Layout/Header.jsx"; // Ajuste o caminho se necessário

// Páginas
import Resumo from "./components/pages/Resumo.jsx";
import Dieta from "./components/pages/Dieta.jsx";
import Users from "./components/pages/Users.jsx";
import Treino from "./components/pages/Treino.jsx";
import Dashboard from "./components/pages/Dashboard.jsx";
import Messages from "./components/pages/Messages.jsx"; // Importar página Messages
import Reports from "./components/pages/Reports.jsx"; // Importar página Reports
import Settings from "./components/pages/Configuracoes.jsx"; // Importar página Settings

function App() {
    return (
        <Router>
            {/* Adicionado dark mode ao fundo para consistência */}
            <div className="min-h-screen flex bg-gray-50 dark:bg-slate-900"> {/* Adicionado dark:bg-slate-900 */}
                {/* Sidebar */}
                <Sidebar />

                {/* 2. Conteúdo principal agora é um container flex-col */}
                {/* h-screen e overflow-hidden evitam barras de rolagem duplas */}
                <div className="flex-1 flex flex-col h-screen overflow-hidden">

                    {/* 3. Adicionado o componente Header */}
                    <Header />

                    {/* 4. Conteúdo da página agora dentro de <main> para controlar o scroll */}
                    <main className="flex-1 overflow-y-auto h-full"> {/* Adicionado p-4 para padding no conteúdo */}
                        <Routes>
                            <Route path="/resumo" element={<Resumo />} />
                            <Route path="/dieta" element={<Dieta />} />
                            <Route path="/users" element={<Users />} />
                            <Route path="/treino" element={<Treino />} />
                            <Route path="/messages" element={<Messages />} />
                            <Route path="/reports" element={<Reports />} />
                            <Route path="/settings" element={<Settings />} />
                        </Routes>
                    </main>
                </div>
            </div>
        </Router>
    );
}

export default App;