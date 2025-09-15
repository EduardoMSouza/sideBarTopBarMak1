// src/components/pages/Users.jsx
import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, UserCheck, UserX } from 'lucide-react';

// Dados de exemplo para a tabela de usuários
const initialUsers = [
    { id: 1, name: 'Alice Smith', email: 'alice.s@example.com', role: 'Administrador', status: 'Ativo' },
    { id: 2, name: 'Bob Johnson', email: 'bob.j@example.com', role: 'Usuário', status: 'Ativo' },
    { id: 3, name: 'Charlie Brown', email: 'charlie.b@example.com', role: 'Usuário', status: 'Inativo' },
    { id: 4, name: 'Diana Prince', email: 'diana.p@example.com', role: 'Usuário Premium', status: 'Ativo' },
    { id: 5, name: 'Eve Adams', email: 'eve.a@example.com', role: 'Usuário', status: 'Ativo' },
];

export default function Users() {
    const [users, setUsers] = useState(initialUsers);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null); // null para novo, objeto para editar

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const openCreateModal = () => {
        setEditingUser(null);
        setIsModalOpen(true);
    };

    const openEditModal = (user) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingUser(null);
    };

    const handleSubmitUser = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newUser = {
            id: editingUser ? editingUser.id : users.length + 1,
            name: formData.get('name'),
            email: formData.get('email'),
            role: formData.get('role'),
            status: formData.get('status'),
        };

        if (editingUser) {
            setUsers(users.map(user => (user.id === newUser.id ? newUser : user)));
        } else {
            setUsers([...users, newUser]);
        }
        closeModal();
    };

    const handleDeleteUser = (id) => {
        if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
            setUsers(users.filter(user => user.id !== id));
        }
    };

    const toggleUserStatus = (id) => {
        setUsers(users.map(user =>
            user.id === id
                ? { ...user, status: user.status === 'Ativo' ? 'Inativo' : 'Ativo' }
                : user
        ));
    };

    return (
        <div className="p-8 bg-gray-50 dark:bg-slate-900 min-h-full text-slate-800 dark:text-slate-200">
            <h1 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Gerenciamento de Usuários</h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
                Visualize, edite ou adicione novos usuários ao sistema.
            </p>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 mb-8">
                <div className="flex flex-col md:flex-row items-center justify-between mb-6 space-y-4 md:space-y-0">
                    <div className="relative w-full md:w-1/3">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar usuário..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-slate-800 dark:text-slate-200 placeholder-slate-500 dark:placeholder-slate-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={openCreateModal}
                        className="flex items-center space-x-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-md transition-colors duration-200"
                    >
                        <Plus className="w-5 h-5" />
                        <span>Adicionar Usuário</span>
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full leading-normal">
                        <thead>
                        <tr className="bg-slate-100 dark:bg-slate-700">
                            <th className="px-5 py-3 border-b-2 border-slate-200 dark:border-slate-600 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider rounded-tl-xl">Nome</th>
                            <th className="px-5 py-3 border-b-2 border-slate-200 dark:border-slate-600 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Email</th>
                            <th className="px-5 py-3 border-b-2 border-slate-200 dark:border-slate-600 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Função</th>
                            <th className="px-5 py-3 border-b-2 border-slate-200 dark:border-slate-600 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Status</th>
                            <th className="px-5 py-3 border-b-2 border-slate-200 dark:border-slate-600 text-center text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider rounded-tr-xl">Ações</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map((user) => (
                                <tr key={user.id} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                    <td className="px-5 py-4 text-sm">{user.name}</td>
                                    <td className="px-5 py-4 text-sm">{user.email}</td>
                                    <td className="px-5 py-4 text-sm">{user.role}</td>
                                    <td className="px-5 py-4 text-sm">
                                            <span className={`relative inline-block px-3 py-1 font-semibold text-xs rounded-full ${user.status === 'Ativo' ? 'bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100' : 'bg-red-100 text-red-800 dark:bg-red-700 dark:text-red-100'}`}>
                                                {user.status}
                                            </span>
                                    </td>
                                    <td className="px-5 py-4 text-sm text-center">
                                        <div className="flex items-center justify-center space-x-2">
                                            <button
                                                onClick={() => openEditModal(user)}
                                                className="p-2 rounded-full text-blue-600 dark:text-blue-400 hover:bg-slate-200/50 dark:hover:bg-slate-700"
                                                title="Editar"
                                            >
                                                <Edit className="w-5 h-5" />
                                            </button>
                                            <button
                                                onClick={() => toggleUserStatus(user.id)}
                                                className={`p-2 rounded-full ${user.status === 'Ativo' ? 'text-orange-600 dark:text-orange-400' : 'text-green-600 dark:text-green-400'} hover:bg-slate-200/50 dark:hover:bg-slate-700`}
                                                title={user.status === 'Ativo' ? "Desativar" : "Ativar"}
                                            >
                                                {user.status === 'Ativo' ? <UserX className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
                                            </button>
                                            <button
                                                onClick={() => handleDeleteUser(user.id)}
                                                className="p-2 rounded-full text-red-600 dark:text-red-400 hover:bg-slate-200/50 dark:hover:bg-slate-700"
                                                title="Excluir"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-5 py-4 text-sm text-center text-slate-500 dark:text-slate-400">Nenhum usuário encontrado.</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal de Adição/Edição de Usuário */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg p-8">
                        <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                            {editingUser ? 'Editar Usuário' : 'Adicionar Novo Usuário'}
                        </h2>
                        <form onSubmit={handleSubmitUser}>
                            <div className="mb-4">
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nome</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    defaultValue={editingUser?.name || ''}
                                    className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-slate-800 dark:text-slate-200"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    defaultValue={editingUser?.email || ''}
                                    className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-slate-800 dark:text-slate-200"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="role" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Função</label>
                                <select
                                    id="role"
                                    name="role"
                                    defaultValue={editingUser?.role || 'Usuário'}
                                    className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-slate-800 dark:text-slate-200"
                                    required
                                >
                                    <option value="Usuário">Usuário</option>
                                    <option value="Usuário Premium">Usuário Premium</option>
                                    <option value="Administrador">Administrador</option>
                                </select>
                            </div>
                            <div className="mb-6">
                                <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Status</label>
                                <select
                                    id="status"
                                    name="status"
                                    defaultValue={editingUser?.status || 'Ativo'}
                                    className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-slate-800 dark:text-slate-200"
                                    required
                                >
                                    <option value="Ativo">Ativo</option>
                                    <option value="Inativo">Inativo</option>
                                </select>
                            </div>
                            <div className="flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-5 py-2 border border-slate-300 dark:border-slate-600 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-200"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-md transition-colors duration-200"
                                >
                                    {editingUser ? 'Salvar Alterações' : 'Adicionar Usuário'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}