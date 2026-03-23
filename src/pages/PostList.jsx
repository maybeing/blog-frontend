import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPosts, searchPosts } from '../services/api'
import styled from 'styled-components'

const SearchForm = styled.form`
  display: flex;
  gap: 8px;
  margin-bottom: 40px;
`

const SearchInput = styled.input`
  flex: 1;
  padding: 10px 16px;
  border: 1.5px solid #e8e8e4;
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.15s;

  &:focus {
    border-color: #7a9e7e;
  }
`

const SearchButton = styled.button`
  padding: 10px 20px;
  background: #7a9e7e;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.15s;

  &:hover {
    background: #6a8e6e;
  }
`

const PostCard = styled.div`
  padding: 28px 0;
  border-bottom: 1px solid #e8e8e4;
  cursor: pointer;
  transition: opacity 0.15s;

  &:hover {
    opacity: 0.7;
  }

  &:first-of-type {
    border-top: 1px solid #e8e8e4;
  }
`

const PostTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: #1a1a1a;
`

const PostMeta = styled.p`
  font-size: 0.8rem;
  color: #999;
  margin-bottom: 10px;
`

const PostExcerpt = styled.p`
  font-size: 0.95rem;
  color: #555;
  line-height: 1.6;
`

const PageTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 32px;
  letter-spacing: -0.5px;
`

function PostList() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    getPosts()
      .then(data => setPosts(data))
      .finally(() => setLoading(false))
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    setLoading(true)
    if (!search.trim()) {
      getPosts()
        .then(data => setPosts(data))
        .finally(() => setLoading(false))
      return
    }
    searchPosts(search)
      .then(data => setPosts(data))
      .finally(() => setLoading(false))
  }

  if (loading) return <p>Carregando...</p>

  return (
    <div>
      <PageTitle>Todas as postagens</PageTitle>

      <SearchForm onSubmit={handleSearch}>
        <SearchInput
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar posts..."
        />
        <SearchButton type="submit">Buscar</SearchButton>
        {search && (
          <SearchButton
            type="button"
            onClick={() => {
              setSearch('')
              setLoading(true)
              getPosts()
                .then(data => setPosts(data))
                .finally(() => setLoading(false))
            }}
            style={{ background: '#999' }}
          >
            Limpar
          </SearchButton>
        )}
      </SearchForm>

      {posts.length === 0 && <p>Nenhum post encontrado.</p>}

      {posts.map(post => (
        <PostCard key={post._id} onClick={() => navigate(`/post/${post._id}`)}>
          <PostMeta>{post.autor} · {new Date(post.dataCriacao).toLocaleDateString('pt-BR')}</PostMeta>
          <PostTitle>{post.titulo}</PostTitle>
          <PostExcerpt>{post.conteudo?.substring(0, 120)}...</PostExcerpt>
        </PostCard>
      ))}
    </div>
  )
}

export default PostList