import axios from "axios"

const API = axios.create({
    baseURL: "http://localhost:5000/api/todo"
})

export const getTodos = () => API.get("/get-todos")
export const createTodo = (data) => API.post("/create-todo",data)
export const deleteTodo = (id) => API.delete(`/delete-todo/${id}`)
export const updateTodo = (id,data) => API.patch(`/update-todo/${id}`,data)
