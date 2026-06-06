import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllTodos, completeTodo, inCompleteTodo, deleteTodo } from '../services/TodoService'

function ListTodoComponent() {
    const navigate = useNavigate()
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    function listTodos() {
        let isMounted = true

        getAllTodos()
            .then(response => {
                if (isMounted) {
                    setTodos(response.data)
                }
            })
            .catch(err => {
                if (isMounted) {
                    setError(err.message || 'Failed to load todos')
                }
            })
            .finally(() => {
                if (isMounted) {
                    setLoading(false)
                }
            })

        return () => {
            isMounted = false
        }
    }

    function addNewTodo() {
        // Placeholder for add todo action
        console.log('Add Todo clicked')
        navigate('/add-todo')
    }

    function updateTodo(id) {
        // Placeholder for update todo action
        console.log(`Update Todo with id: ${id} clicked`)
        navigate(`/update-todo/${id}`)
    }

    useEffect(() => {
        const cleanup = listTodos()
        return cleanup
    }, [])

    function removeTodo(id) {
        deleteTodo(id).then((response) => {
            listTodos();
        }).catch(error => {
            console.error(error)
        })
    }

    function markCompleteTodo(id) {
        completeTodo(id).then((response) => {
            listTodos()
        }).catch(error => {
            console.error(error)
        })
    }

    function markInCompleteTodo(id) {
        inCompleteTodo(id).then((response) => {
            listTodos();
        }).catch(error => {
            console.error(error)
        })
    }

    return (
        <div className="container">
            <h2 className="text-center">List of Todos</h2>
            <button className="btn btn-primary mb-2" onClick={addNewTodo}>Add Todo</button>
            <div className="row">
                {loading && <div className="alert alert-info">Loading todos...</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                {!loading && !error && (
                    <table className="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {todos.map((todo) => (
                                <tr key={todo.id}>
                                    <td>{todo.title}</td>
                                    <td>{todo.description}</td>
                                    <td>{todo.completed ? 'YES' : 'NO'}</td>
                                    <td>
                                        <button className="btn btn-info" onClick={() => updateTodo(todo.id)}>Update</button>
                                        <button className='btn btn-danger' onClick={() => removeTodo(todo.id)} style={{ marginLeft: "10px" }} >Delete</button>
                                        <button className='btn btn-success' onClick={() => markCompleteTodo(todo.id)} style={{ marginLeft: "10px" }} >Complete</button>
                                        <button className='btn btn-info' onClick={() => markInCompleteTodo(todo.id)} style={{ marginLeft: "10px" }} >In Complete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}
export default ListTodoComponent;