import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPosts, deletePost } from '../services/api'
import styled from 'styled-components'

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
`

const PageTitle = styled.h1`
  font-size: 1.8rem;
  font-weight: 600;
  letter-spacing: -0.5px;
`

const NewButton = styled.button`
  padding: 10px 20px;
  background: #7a9e7e;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background 0.15s;

  &:hover {
    background: #6a8e6e;
  }
`

const PostRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid #e8e8e4;

  &:first-of-type {
    border-top: 1px solid #e8e8e4;
  }
`

const PostInfo = styled.div`
  flex: 1;
`

const PostTitle = styled.h2`
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 4px;
`

const PostMeta = styled.p`
  font-size: 0.8rem;
  color: #999;
`

const Actions = styled.div`
  display: flex;
  gap: 8px;
`

const EditButton = styled.button`
  padding: 6px 14px;
  background: transparent;
  border: 1.5px solid #e8e8e4;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.15s;

  &:hover {
    border-color: #7a9e7e;
    color: #7a9e7e;
  }
`

const DeleteButton = styled.button`
  padding: 6px 14px;
  background: transparent;
  border: 1.5px solid #e8e8e4;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.15s;

  &:hover {
    border-color: #e57373;
    color: #e57373;
  }
`

function AdminPanel() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    getPosts()
      .then(data => setPosts(data))
      .finally(() => setLoading(false))
  }, [])

  async function handleDelete(id) {
    if (!confirm('Tem certeza que deseja excluir este post?')) return
    await deletePost(id)
    setPosts(posts.filter(p => p._id !== id))
  }

  if (loading) return <p>Carregando...</p>

  return (
    <div>
      <Header>
        <PageTitle>Painel Admin</PageTitle>
        <NewButton onClick={() => navigate('/create')}>+ Novo Post</NewButton>
      </Header>

      {posts.length === 0 && <p>Nenhum post cadastrado.</p>}

      {posts.map(post => (
        <PostRow key={post._id}>
          <PostInfo>
            <PostTitle>{post.titulo}</PostTitle>
            <PostMeta>{post.autor} · {new Date(post.dataCriacao).toLocaleDateString('pt-BR')}</PostMeta>
          </PostInfo>
          <Actions>
            <EditButton onClick={() => navigate(`/edit/${post._id}`)}>Editar</EditButton>
            <DeleteButton onClick={() => handleDelete(post._id)}>Excluir</DeleteButton>
          </Actions>
        </PostRow>
      ))}
    </div>
  )
}

export default AdminPanel