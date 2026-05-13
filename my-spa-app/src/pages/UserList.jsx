import { useState, useEffect } from 'react';
import axios from 'axios';

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get('https://jsonplaceholder.typicode.com/users');
                setUsers(res.data);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (loading) return (
        <div className="max-w-4xl mx-auto space-y-4">
            {[1, 2, 3].map(n => (
                <div key={n} className="h-20 bg-gray-200 animate-pulse rounded-lg"></div>
            ))}
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Directorio de Usuarios</h2>
            <div className="grid gap-4">
                {users.map((user, index) => (
                    <div
                        key={user.id}
                        style={{ animationDelay: `${index * 100}ms` }}
                        className="p-5 bg-white shadow-md rounded-xl border-l-8 border-blue-500 
                       hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 animate-slide-up"
                    >
                        <h3 className="text-lg font-bold text-blue-700">{user.name}</h3>
                        <p className="text-gray-500 flex items-center gap-2">
                            <span className="text-sm italic">@{user.username}</span> | {user.email}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}