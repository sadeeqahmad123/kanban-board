
import { Routes, Route, useLocation, Navigate, BrowserRouter } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import KanbanBoard from './pages/KanbanBoard';
import { AuthProvider } from './context/AuthContext';
import { KanbanProvider } from './context/KanbanContext';

const AppContent = () => {

  const location = useLocation();

  const hideNavbar = 
            location.pathname === "/login" ||
            location.pathname === "/register";

  return (

        <>

          {!hideNavbar && <Navbar />}

          <Routes>

            <Route
                path='/'
                element = {<Navigate to="/login" replace />} 
            />

            <Route
                path='/login'
                element = {<Login />} 
            />

            <Route
                path='/register'
                element = {<Register />} 
            />

            <Route
                path='/admin'
                element = {
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
            />

            <Route
                path='/dashboard'
                element = {
                  <ProtectedRoute allowedRoles={["user"]}>
                    <UserDashboard />
                  </ProtectedRoute>
                } 
            />

            <Route
                path='/kanban'
                element = {
                  <ProtectedRoute allowedRoles={["admin" , "user"]}>
                    <KanbanBoard />
                  </ProtectedRoute>
                } 
            />

            <Route
                path='/unauthorized'
                element = {<h1>You are not authorized to view this page.</h1>} 
            />

            <Route
                path='*'
                element = {<h1>404 - Page not found!</h1>} 
            />

          </Routes>

        </>

  );

};

function App() {

  return (
     <AuthProvider>
        <BrowserRouter>
            <KanbanProvider>
                <AppContent />
            </KanbanProvider>
        </BrowserRouter>
     </AuthProvider>
  )
}

export default App
