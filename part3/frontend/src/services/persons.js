import axios from 'axios'
const baseUrl = '/api/persons'  

export const getAll = () => axios.get(baseUrl).then(res => res.data)

export const create = newObject =>
    axios.post(baseUrl, newObject).then(res => res.data)

export const update = (id, newObject) =>
    axios.put(`${baseUrl}/${id}`, newObject).then(res => res.data)