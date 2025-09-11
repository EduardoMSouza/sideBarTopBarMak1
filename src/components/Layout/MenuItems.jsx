// src/components/Layout/menuItems.js

import React from 'react';
import {
    Home,
    BarChart2,
    Users,
    ShoppingCart,
    MessageSquare,
    FileText,
    Settings,
} from 'lucide-react';

export const menuItems = [
    {
        id: 1,
        name: 'Dashboard',
        icon: <Home className="w-5 h-5" />,
        path: '/dashboard',
    },
    {
        id: 2,
        name: 'Analytics',
        icon: <BarChart2 className="w-5 h-5" />,
        path: '/analytics',
    },
    {
        id: 3,
        name: 'Gestão', // Item pai do submenu
        icon: <Users className="w-5 h-5" />,
        // A propriedade 'children' indica que este item tem um submenu
        children: [
            {
                id: 31,
                name: 'Usuários',
                path: '/users',
            },
            {
                id: 32,
                name: 'E-commerce',
                path: '/ecommerce',
            },
        ],
    },
    {
        id: 4,
        name: 'Messages',
        icon: <MessageSquare className="w-5 h-5" />,
        path: '/messages',
    },
    {
        id: 5,
        name: 'Reports',
        icon: <FileText className="w-5 h-5" />,
        path: '/reports',
    },
    {
        id: 6,
        name: 'Settings',
        icon: <Settings className="w-5 h-5" />,
        path: '/settings',
    },
];