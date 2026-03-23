import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPost } from '../services/api'
import styled from 'styled-components'

const BackButton = styled.button`
  background: transparent;
  border: none;
  color: #7a9e7e;
  font-size: 0.9rem;
  cursor: pointer;
  padding: 0;
  margin-bottom: 32px;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`

const Meta = styled.p`
  font-size: 0.8rem;
  color: #999;
  margin-bottom: 16px;
`

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.5px;
  margin-bottom: 12px;
  line-height: 1.2;
`

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #e8e8e4;
  margin: 32px 0;
`

const Content = styled.p`
  font-size: 1rem;
  color: #333;
  line-height: 1.8;
  white-space: pre-wrap;
`

function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPost(id)
      .then(data => setPost(data))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Carregando...</p>
  if (!post) return <p>Post não encontrado.</p>

  return (
    <div>
      <BackButton onClick={() => navigate('/')}>← Voltar</BackButton>
      <Meta>{post.autor} · {new Date(post.dataCriacao).toLocaleDateString('pt-BR')}</Meta>
      <Title>{post.titulo}</Title>
      <Divider />
      <Content>{post.conteudo}</Content>
    </div>
  )
}

export default PostDetail