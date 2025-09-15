// src/components/Layout/menuItems.js

import React from 'react';
import {
    Home,
    Beef ,
    Users,
    Dumbbell ,
    MessageSquare,
    FileText,
    Settings,
} from 'lucide-react';

export const menuItems = [
    {
        id: 1,
        name: 'Resumo',
        icon: <Home className="w-5 h-5" />,
        path: '/resumo',
    },
    {
        id: 2,
        name: 'Dieta',
        icon: <Beef  className="w-5 h-5" />,
        path: '/dieta',
    },
    {
        id: 3, // Adicionado id 3
        name: 'Usuários', // Adicionado item Usuários
        icon: <Users className="w-5 h-5" />,
        path: '/users',
    },
    {
        id: 4,
        name: 'Treino',
        icon: <Dumbbell className="w-5 h-5" />,
        path: '/treino',
    },
    {
        id: 5, // Adicionado id 5
        name: 'Mensagens', // Adicionado item Mensagens
        icon: <MessageSquare className="w-5 h-5" />,
        path: '/messages',
    },
    {
        id: 6, // Adicionado id 6
        name: 'Reports', // Adicionado item Relatórios
        icon: <FileText className="w-5 h-5" />,
        path: '/reports',
    },
    {
        id: 7, // Adicionado id 7
        name: 'Configurações', // Adicionado item Configurações
        icon: <Settings className="w-5 h-5" />,
        path: '/settings',
    },
];