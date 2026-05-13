export default function UserForm() {
    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-2xl animate-fade-in">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Crear Cuenta</h2>
            <form className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Nombre</label>
                    <input
                        type="text"
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md 
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none 
                       transition-all duration-200"
                        placeholder="Ej. Ale"
                    />
                </div>
                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-400 text-white 
                           py-2 rounded-lg font-bold shadow-md hover:shadow-blue-200 
                           active:scale-95 transition-all duration-200">
                    Registrar Usuario
                </button>
            </form>
        </div>
    );
}
