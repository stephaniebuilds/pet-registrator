import { useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'
import thrash from '../../assets/thrash.svg'
import dogcat from '../../assets/dogcat.jpeg'

function ListUsers(){

    const [users, setUsers] = useState([])
    const navigate = useNavigate()
    const [selectedUserId, setSelectedUserId] = useState(null)

    useEffect(() => {
        async function getUsers(){
            const {data} = await api.get('/usuarios')
            setUsers(data) 
        }
        getUsers()
    }, [])

    async function deleteUser(id) {
        await api.delete(`/usuarios/${id}`)
        setUsers(users.filter(user => user.id !== id))
    }

    return (
        <div className="min-h-screen w-full bg-gray-50 p-6 md:p-12 flex flex-col items-center">
            
            <div className="w-full max-w-5xl mb-8 text-center">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                    Listagem de Pets
                </h1>
                <p className="text-gray-500 mt-1 text-sm md:text-base">
                    Gerencie os amigos peludos registrados em sua conta.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl items-start">
                {users.map((user) => (
                    <div 
                        key={user.id}
                        className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 flex flex-col justify-between relative group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 shadow-inner bg-gray-100">
                                    <img 
                                        src={dogcat} 
                                        alt="Pet" 
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">{user.name}</h3>
                                    <p className="text-sm text-gray-500 font-medium">
                                        {user.age?.$numberLong || user.age} {parseInt(user.age?.$numberLong || user.age) === 1 ? 'ano' : 'anos'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-100 my-2" />

                        <div className="space-y-3 my-3">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.92V6.75" />
                                </svg>
                                <span className="truncate">{user.email}</span>
                            </div>

                            <div className="flex gap-2 flex-wrap">
                                <span className="text-xs bg-gray-100 text-gray-600 font-semibold px-2.5 py-1 rounded-md">
                                    {user.id % 2 === 0 ? 'Interior' : 'Vacinado'}
                                </span>
                                <span className="text-xs bg-gray-100 text-gray-600 font-semibold px-2.5 py-1 rounded-md">
                                    {user.id % 2 === 0 ? 'Dócil' : 'Microchipado'}
                                </span>
                            </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-3">
                            <div className="flex gap-2 w-full">
                                <button 
                                    type="button" 
                                    onClick={() => setSelectedUserId(selectedUserId === user.id ? null : user.id)}
                                    className="w-full bg-pink-500 border-pink-500 hover:bg-pink-600 hover:border-pink-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-pink-500/20 transition-all active:scale-[0.98] text-sm"
                                >
                                    {selectedUserId === user.id ? 'Fechar Detalhes' : 'Ver Detalhes'}
                                </button>

                                <button 
                                    type="button"
                                    onClick={() => deleteUser(user.id)}
                                    className="p-2.5 rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-100 transition-colors"
                                    title="Excluir pet"
                                >
                                    <img src={thrash} alt="Excluir" className="w-5 h-5 opacity-60" />
                                </button>
                            </div>

                            {selectedUserId === user.id && (
                                <div className="mt-1 p-3 bg-gray-100 border border-gray-200 rounded-xl text-center">
                                    <span className="text-xs font-semibold text-gray-500 block uppercase tracking-wider mb-1">
                                        ID do Registro:
                                    </span>
                                    <code className="text-sm font-mono font-bold text-pink-600 bg-white px-2 py-1 rounded border border-gray-100 select-all block break-all">
                                        {user.id}
                                    </code>
                                </div>
                            )}
                        </div>

                    </div>
                ))}
            </div>

            <div className="w-full max-w-5xl mt-12 flex justify-start">
                <button 
                    type="button" 
                    onClick={() => navigate('/')}
                    className="rounded-xl border-2 bg-purple-600 border-purple-600 py-2.5 px-6 font-bold text-white transition-all active:scale-[0.98] text-sm"
                >
                    &larr; Voltar para o Cadastro
                </button>
            </div>
        </div>
    );
}

export default ListUsers