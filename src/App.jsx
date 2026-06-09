import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HeaderComponent from './components/HeaderComponent.jsx'
import FooterComponent from './components/FooterComponent.jsx'
import ListTodoComponent from './components/ListTodoComponent.jsx'
import TodoComponent from './components/TodoComponent.jsx'
import RegisterComponent from './components/RegisterComponent.jsx'
import LoginComponent from './components/LoginComponent.jsx'
import { isUserLoggedIn } from './services/AuthService.js'

function App() {

  function AuthenticatedRoute({ children }) {

    const isAuth = isUserLoggedIn();

    if (isAuth) {
      return children;
    }

    return <Navigate to="/login" replace />

  }


  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* http://localhost:8080 */}
          <Route path='/' element={<LoginComponent />}></Route>
          {/* http://localhost:8080/todos */}
          <Route path='/todos' element={
            <AuthenticatedRoute>
              <ListTodoComponent />
            </AuthenticatedRoute>
          }></Route>
          {/* http://localhost:8080/add-todo */}
          <Route path='/add-todo' element={
            <AuthenticatedRoute>
              <TodoComponent />
            </AuthenticatedRoute>
          }></Route>
          {/* http://localhost:8080/update-todo/1 */}
          <Route path='/update-todo/:id' element={
            <AuthenticatedRoute>
              <TodoComponent />
            </AuthenticatedRoute>
          }></Route>
          {/* http://localhost:8080/register */}
          <Route path='/register' element={<RegisterComponent />}></Route>

          {/* http://localhost:8080/login */}
          <Route path='/login' element={<LoginComponent />}></Route>
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App
