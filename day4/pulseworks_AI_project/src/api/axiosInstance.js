import axios from 'axios'

const allowedDomains = ['jsonplaceholder.typicode.com']

const axiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

axiosInstance.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url, config.baseURL)

  if (
    requestUrl.protocol !== 'https:' ||
    !allowedDomains.includes(requestUrl.hostname)
  ) {
    throw new Error(`Requests to ${requestUrl.hostname} are not allowed.`)
  }

  return config
})

export default axiosInstance
