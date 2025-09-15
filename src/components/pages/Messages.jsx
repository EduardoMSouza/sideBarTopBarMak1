// src/components/pages/Messages.jsx
import React, { useState } from 'react';
import { Send, Search, UserCircle, MessageSquare, Paperclip } from 'lucide-react';

// Dados de exemplo de conversas
const conversationsData = [
    {
        id: 1,
        user: { name: 'Dr. Smith', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
        lastMessage: 'Ok, revisarei seu plano.',
        time: '10:30 AM',
        unread: 1,
        messages: [
            { id: 101, sender: 'Dr. Smith', text: 'Olá, Alex! Tudo bem com seu novo plano de dieta?', time: 'Ontem 09:00' },
            { id: 102, sender: 'Me', text: 'Olá Dr. Smith! Está indo bem, obrigado por perguntar.', time: 'Ontem 10:00' },
            { id: 103, sender: 'Dr. Smith', text: 'Perfeito! Se tiver dúvidas, só me avisar.', time: 'Ontem 10:15' },
            { id: 104, sender: 'Me', text: 'Certo, farei isso. Quando podemos conversar sobre meu progresso?', time: '10:20 AM' },
            { id: 105, sender: 'Dr. Smith', text: 'Ok, revisarei seu plano.', time: '10:30 AM' },
        ]
    },
    {
        id: 2,
        user: { name: 'Coach Ana', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
        lastMessage: 'Lembre-se do aquecimento!',
        time: 'Ontem',
        unread: 0,
        messages: [
            { id: 201, sender: 'Coach Ana', text: 'Bom dia! Como foi seu treino de ontem?', time: 'Ontem 08:00' },
            { id: 202, sender: 'Me', text: 'Foi ótimo, Coach! Me senti com bastante energia.', time: 'Ontem 08:15' },
            { id: 203, sender: 'Coach Ana', text: 'Excelente! Lembre-se do aquecimento!', time: 'Ontem 08:30' },
        ]
    },
    {
        id: 3,
        user: { name: 'Suporte', avatar: null }, // Sem avatar, usar UserCircle
        lastMessage: 'Seu ticket foi resolvido.',
        time: 'Seg',
        unread: 0,
        messages: [
            { id: 301, sender: 'Suporte', text: 'Olá! Como podemos ajudar?', time: 'Seg 14:00' },
            { id: 302, sender: 'Me', text: 'Estou com um problema para registrar meu treino.', time: 'Seg 14:05' },
            { id: 303, sender: 'Suporte', text: 'Ok, verifiquei e corrigi o erro. Tente novamente.', time: 'Seg 14:20' },
            { id: 304, sender: 'Me', text: 'Perfeito! Funcionou, muito obrigado!', time: 'Seg 14:25' },
            { id: 305, sender: 'Suporte', text: 'De nada! Seu ticket foi resolvido.', time: 'Seg 14:30' },
        ]
    },
];

export default function Messages() {
    const [conversations, setConversations] = useState(conversationsData);
    const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
    const [newMessage, setNewMessage] = useState('');

    const handleSelectConversation = (id) => {
        setSelectedConversation(conversations.find(conv => conv.id === id));
        // Marcar como lida
        setConversations(conversations.map(conv =>
            conv.id === id ? { ...conv, unread: 0 } : conv
        ));
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (newMessage.trim() === '' || !selectedConversation) return;

        const newMsg = {
            id: selectedConversation.messages.length + 1,
            sender: 'Me', // Assumindo que sou o remetente
            text: newMessage.trim(),
            time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        };

        setConversations(conversations.map(conv =>
            conv.id === selectedConversation.id
                ? {
                    ...conv,
                    messages: [...conv.messages, newMsg],
                    lastMessage: newMsg.text,
                    time: newMsg.time
                }
                : conv
        ));
        setSelectedConversation({
            ...selectedConversation,
            messages: [...selectedConversation.messages, newMsg],
            lastMessage: newMsg.text,
            time: newMsg.time
        });
        setNewMessage('');
    };

    return (
        <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-full text-slate-800 dark:text-slate-200 flex">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg flex-1 flex">
                {/* Painel Lateral de Conversas */}
                <div className="w-80 border-r border-slate-200 dark:border-slate-700 flex flex-col">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                        <h2 className="text-xl font-semibold mb-3 text-slate-900 dark:text-white">Mensagens</h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Buscar conversa..."
                                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 dark:text-slate-200 placeholder-slate-500 dark:placeholder-slate-400"
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {conversations.map(conv => (
                            <button
                                key={conv.id}
                                onClick={() => handleSelectConversation(conv.id)}
                                className={`flex items-center p-4 w-full text-left border-b border-slate-100 dark:border-slate-700 ${selectedConversation?.id === conv.id ? 'bg-blue-500/10 dark:bg-blue-500/20' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}
                            >
                                {conv.user.avatar ? (
                                    <img src={conv.user.avatar} alt={conv.user.name} className="w-10 h-10 rounded-full mr-3 object-cover" />
                                ) : (
                                    <div className="w-10 h-10 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center mr-3">
                                        <UserCircle className="w-7 h-7 text-slate-600 dark:text-slate-400" />
                                    </div>
                                )}
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <span className="font-semibold text-slate-900 dark:text-white">
                                            {conv.user.name}
                                        </span>
                                        <span className="text-xs text-slate-500 dark:text-slate-400">
                                            {conv.time}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center mt-1">
                                        <p className="text-sm text-slate-600 dark:text-slate-300 truncate max-w-[calc(100%-25px)]">
                                            {conv.lastMessage}
                                        </p>
                                        {conv.unread > 0 && (
                                            <span className="ml-2 bg-blue-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                                {conv.unread}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Painel de Conversa Ativa */}
                <div className="flex-1 flex flex-col">
                    {selectedConversation ? (
                        <>
                            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                                <div className="flex items-center">
                                    {selectedConversation.user.avatar ? (
                                        <img src={selectedConversation.user.avatar} alt={selectedConversation.user.name} className="w-10 h-10 rounded-full mr-3 object-cover" />
                                    ) : (
                                        <div className="w-10 h-10 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center mr-3">
                                            <UserCircle className="w-7 h-7 text-slate-600 dark:text-slate-400" />
                                        </div>
                                    )}
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                                        {selectedConversation.user.name}
                                    </h3>
                                </div>
                                {/* Adicionar botões de ação futuros aqui, se necessário */}
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                {selectedConversation.messages.map(msg => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.sender === 'Me' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`p-3 rounded-lg max-w-[70%] ${msg.sender === 'Me' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none'}`}>
                                            <p className="text-sm">{msg.text}</p>
                                            <span className={`text-xs mt-1 block ${msg.sender === 'Me' ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'}`}>
                                                {msg.time}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-700 flex items-center">
                                <button type="button" className="p-2 text-slate-500 dark:text-slate-400 hover:text-blue-500">
                                    <Paperclip className="w-5 h-5" />
                                </button>
                                <input
                                    type="text"
                                    placeholder="Escreva uma mensagem..."
                                    className="flex-1 mx-3 p-2 rounded-full bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 dark:text-slate-200 placeholder-slate-500 dark:placeholder-slate-400"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                />
                                <button type="submit" className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800">
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400">
                            <MessageSquare className="w-16 h-16 mb-4" />
                            <p className="text-lg">Selecione uma conversa para começar a conversar.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}