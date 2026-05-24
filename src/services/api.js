import axios from 'axios'

const api = axios.create({
    baseURL: 'https://api-node-csbk.onrender.com/'
    // baseURL: 'http://localhost:4010/'
})

export default api