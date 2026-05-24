import { useState, useEffect } from 'react'
import reactLogo from '../../assets/react.svg'
import { useRef } from 'react'
import api from '../../services/api'
import { useNavigate } from 'react-router-dom'
import pets from '../../assets/pets.png'
import balls from '../../assets/balls.mp4'


function App() {
  const [count, setCount] = useState(0)
  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()
  const navigate = useNavigate()
  const videoRef = useRef(null)

  async function registerNewUser(){
    const data = await api.post('/usuarios', {
      email: inputEmail.current.value,
      age: inputAge.current.value,
      name: inputName.current.value
    })
    console.log(data)

    inputName.current.value = ""
    inputAge.current.value = ""
    inputEmail.current.value = ""
  }
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("O autoplay foi bloqueado pelo navegador, tentando rodar no mudo:", error)
      })
    }

    api.get('/usuarios').catch(() => {})
  } , [])

  return (
    <>
  
      <video
        autoPlay 
        muted 
        loop 
        playsInline 
        className="fixed top-0 left-0 -z-10 h-full w-full object-cover">
        <source src={balls} type="video/mp4" />
        Seu navegador não suporta vídeos.
      </video>

      <section id="center" className="relative min-h-screen w-full bg-transparent flex flex-col items-center justify-center p-4">

        <div className="w-full max-w-lg bg-white/60 p-8 rounded-3xl border border-white/60 shadow-2xl backdrop-blur-xl">



        <div className="hero w-full mb-6 overflow-hidden rounded-2xl shadow-inner bg-black/5">
          <img src={pets} className="w-full md:h-56 object-cover object-center" width="170" height="179" alt="" />
        </div>
          
        <div className="text-center w-full mt-4">
          <h1 className="text-3xl font-extrabold text-gray-800 mb-6 drop-shadow-md">Cadastro dos Pets</h1>
          
          <form className="space-y-4">
            <div className="flex flex-col gap-1.5 items-center justify-center text-center w-full mt-4">
              <label className="text-md font-semibold text-gray-700 text-center drop-shadow-sm">Nome do Pet</label>
              <input ref={inputName} type="text" placeholder='Nome do pet' className="w-full rounded-xl border border-white/20 bg-black/10 p-2 text-md text-gray-900 text-center focus:border-pink-500 focus:bg-white/80 focus:outline-none focus:ring-1 focus:ring-pink-500 placeholder:text-gray-500"></input>
            </div>

            <div className="flex flex-col gap-1.5 items-center justify-center text-center w-full mt-4">
              <label className="text-md font-semibold text-gray-700 text-center drop-shadow-sm"> Idade</label>
              <input ref={inputAge} type='number' placeholder='Idade do pet' className="w-full rounded-xl border border-white/20 bg-black/10 p-2 text-md text-gray-900 text-center focus:border-pink-500 focus:bg-white/80 focus:outline-none focus:ring-1 focus:ring-pink-500 placeholder:text-gray-500" ></input>
            </div >

            <div className="flex flex-col gap-1.5 items-center justify-center mt-4">
              <label className="text-md font-semibold text-gray-700 text-center drop-shadow-sm"> Email de contato do responsável</label>
              <input ref={inputEmail} type="email" placeholder="Email do responsável" className="w-full rounded-xl border border-white/20 bg-black/10 p-2 text-md text-gray-900 text-center focus:border-pink-500 focus:bg-white/80 focus:outline-none focus:ring-1 focus:ring-pink-500 placeholder:text-gray-500"></input>
            </div>
          </form>

        <button type='button' onClick={registerNewUser} className="mt-6 w-full max-w-lg rounded-xl bg-pink-500 py-3.5 font-bold text-white shadow-lg shadow-pink-500/30 transition-all hover:bg-pink-600 hover:shadow-pink-600/40 active:scale-[0.98]"> Cadastrar Pet</button>
        </div>

        <button type="button" onClick={() => navigate('/lista-de-usuarios')} 
            className="mt-3 w-full max-w-lg bg-purple-600 rounded-xl border-2 border-purple-600 py-3 font-bold text-white transition-all hover:bg-purple-800 active:scale-[0.98]"> Ver Lista de Pets</button>

        </div>

        <img src={reactLogo} className="framework w-8 h-20 animate-[spin_20s_linear_infinite]" alt="React logo" />
      </section>

    </>
  )
}

export default App
