import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { saveTodo, updateTodo, getTodo } from '../services/TodoService'

const TodoComponent = () => {

    const [description, setDescription] = useState('')
    const [title, setTitle] = useState('')
    const [completed, setCompleted] = useState('')
    const { id } = useParams()
    const navigate = useNavigate()

    const saveOrUpdateTodo = (e) => {
        e.preventDefault()
        const todo = { title, description, completed }
        console.log(todo)

        if (id) {
            // Update existing todo
            updateTodo(id, todo)
                .then(response => {
                    console.log('Todo updated successfully:', response.data)
                    // Redirect to list or show success message
                    navigate('/todos')
                })
                .catch(error => {
                    console.error('Error updating todo:', error)
                    // Show error message
                })
        } else {
            // Create new todo
            saveTodo(todo)
                .then(response => {
                    console.log('Todo created successfully:', response.data)
                    // Redirect to list or show success message
                    navigate('/todos')
                })
                .catch(error => {
                    console.error('Error creating todo:', error)
                    // Show error message
                })
        }
    }

    function pageTitle() {
        if (id) {
            return <h2 className='text-center'>Update Todo</h2>
        } else {
            return <h2 className='text-center'>Add Todo</h2>
        }
    }

    useEffect(() => {

        if (id) {
            getTodo(id).then((response) => {
                console.log(response.data)
                setTitle(response.data.title)
                setDescription(response.data.description)
                setCompleted(response.data.completed)
            }).catch(error => {
                console.error(error);
            })
        }

    }, [id])

    return (
        <div className='container'>
            <div className='row'>
                <div className='card col-md-6 offset-md-3 offset-md-3'>
                    {pageTitle()}
                    <div className='card-body'>
                        <form>
                            <div className='form-group'>
                                <label htmlFor='title'>Title</label>
                                <input
                                    type='text'
                                    className='form-control'
                                    id='title'
                                    placeholder='Enter title'
                                    value={title}
                                    onChange={e => setTitle(e.target.value)}
                                />
                            </div>
                            <div className='form-group'>
                                <label htmlFor='description'>Description</label>
                                <textarea
                                    className='form-control'
                                    id='description'
                                    placeholder='Enter description'
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                />
                            </div>
                            <div className='form-group mb-2'>
                                <label className='form-label'>Todo Completed:</label>
                                <select
                                    className='form-control'
                                    value={completed}
                                    onChange={(e) => setCompleted(e.target.value)}>
                                    <option value="false">No</option>
                                    <option value="true">Yes</option>

                                </select>
                            </div>
                        </form>
                        <button className='btn btn-success' onClick={(e) => saveOrUpdateTodo(e)}>Submit</button>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default TodoComponent