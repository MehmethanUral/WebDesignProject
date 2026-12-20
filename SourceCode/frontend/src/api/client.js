import axios from 'axios'
import { auth } from '../firebase'

// Tüm backend istekleri bu nesne üzerinden yapılır.
const api = axios.create({ baseURL: '/api' })

// Kullanıcı giriş yaptıysa her isteğe Firebase token'ını ekle.
// Backend bu token'ı doğrulayarak kullanıcının kim olduğunu ve rolünü anlar.
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser
  if (user) {
    const token = await user.getIdToken()
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
