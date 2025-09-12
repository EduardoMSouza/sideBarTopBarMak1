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
    Calendar,
    Boxes,
    CreditCard,
} from 'lucide-react';

export const menuItems = [
    { id: 1, name: 'Dashboard', icon: <Home className="w-5 h-5" />, path: '/dashboard' },
    { id: 2, name: 'Analytics', icon: <BarChart2 className="w-5 h-5" />, path: '/analytics' },

    // Section similar to the screenshot
    {
        id: 3,
        name: 'Users',
        icon: <Users className="w-5 h-5" />,
        children: [
            { id: 31, name: 'All users', path: '/users' },
            { id: 32, name: 'E-commerce', path: '/ecommerce' },
        ],
    },

    { id: 4, name: 'E-commerce', icon: <ShoppingCart className="w-5 h-5" />, path: '/ecommerce' },
    { id: 5, name: 'Inventory', icon: <Boxes className="w-5 h-5" />, path: '/inventory' },
    { id: 6, name: 'Transactions', icon: <CreditCard className="w-5 h-5" />, path: '/transactions' },
    { id: 7, name: 'Messages', icon: <MessageSquare className="w-5 h-5" />, path: '/messages', badge: 12 },
    { id: 8, name: 'Calendar', icon: <Calendar className="w-5 h-5" />, path: '/calendar' },
    { id: 9, name: 'Reports', icon: <FileText className="w-5 h-5" />, path: '/reports' },
    { id: 10, name: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/settings' },
];