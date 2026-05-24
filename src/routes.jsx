import {createBrowserRouter} from 'react-router-dom'
import FirstPage from './pages/home'
import ListUsers from './pages/ListUsers'

const router = createBrowserRouter([
    {
        path: '/',
        element: <FirstPage />
    },
    {
        path: '/lista-de-usuarios',
        element: <ListUsers />
    }

],
    {
    basename: '/pet-registrator' 
    })

export default router