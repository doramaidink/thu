import{Toaster, toast} from 'sonner';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserPage from './pages/UserPage';
import UserIntroduction from './pages/UserIntroduction';

function App() {
  return   <>

    <BrowserRouter>

    <Routes>

      <Route
        path = "/"
        element = {<HomePage />}
        />

       <Route
        path = "/Login"
        element = {<LoginPage />}
        />

        <Route
        path = "/register"
        element = {<RegisterPage />}
        />

        <Route
        path = "/userPage"
        element = {<UserPage />}
        />

        <Route
        path = "/Userintroduction"
        element = { <UserIntroduction />}
        />

    </Routes>

    </BrowserRouter>

    </>
  
}

export default App
