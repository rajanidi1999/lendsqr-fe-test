import axios from 'axios'

const BASE_URL = 'https://dummyjson.com/users'

export const getUsers = async () => {
  const response = await axios.get(BASE_URL)
  return response.data.users
}