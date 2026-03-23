import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PostList from './pages/PostList'
import PostDetail from './pages/PostDetail'
import CreatePost from './pages/CreatePost'
import EditPost from './pages/EditPost'
import AdminPanel from './pages/AdminPanel'
import Login from './pages/Login'
import RotaProtegida from './components/RotaProtegida'
import Layout from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/create" element={<RotaProtegida><CreatePost /></RotaProtegida>} />
          <Route path="/edit/:id" element={<RotaProtegida><EditPost /></RotaProtegida>} />
          <Route path="/admin" element={<RotaProtegida><AdminPanel /></RotaProtegida>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App