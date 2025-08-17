import './App.css'
import Header from './components/Header';
import Home from './pages/Home';
import UserListPage from './pages/UserListPage';
import AddUser from './pages/AddUser';
import EditUser from './pages/EditUser';
import { Route, Routes } from 'react-router-dom';

function App() {

  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<UserListPage />} />
          <Route path="/add-user" element={<AddUser />} />
          <Route path="/edit-user/:id" element={<EditUser />} />
        </Routes>
      </main>
    </>
  )
}

export default App
