import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPost, updatePost } from '../services/api'
import styled from 'styled-components'

const PageTitle = styled.h1`
  font-size: 1.8rem;
  font-weight: 600;
  letter-spacing: -0.5px;
  margin-bottom: 32px;
`

const BackButton = styled.button`
  background: transparent;
  border: none;
  color: #7a9e7e;
  font-size: 0.9rem;
  cursor: pointer;
  padding: 0;
  margin-bottom: 32px;
  font-weight: 500;
  display: block;

  &:hover {
    text-decoration: underline;
  }
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: #555;
`

const Input = styled.input`
  padding: 10px 16px;
  border: 1.5px solid #e8e8e4;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.15s;

  &:focus {
    border-color: #7a9e7e;
  }
`

const Textarea = styled.textarea`
  padding: 12px 16px;
  border: 1.5px solid #e8e8e4;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  resize: vertical;
  transition: border-color 0.15s;
  line-height: 1.6;

  &:focus {
    border-color: #7a9e7e;
  }
`

const SubmitButton = styled.button`
  padding: 12px 24px;
  background: #7a9e7e;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  align-self: flex-start;
  transition: background 0.15s;

  &:hover {
    background: #6a8e6e;
  }
`

function EditPost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ titulo: '', conteudo: '', autor: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPost(id).then(data => {
      setForm({ titulo: data.titulo, conteudo: data.conteudo, autor: data.autor })
      setLoading(false)
    })
  }, [id])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    await updatePost(id, form)
    navigate('/admin')
  }

  if (loading) return <p>Carregando...</p>

  return (
    <div>
      <BackButton onClick={() => navigate('/admin')}>← Voltar</BackButton>
      <PageTitle>Editar postagem</PageTitle>

      <Form onSubmit={handleSubmit}>
        <Field>
          <Label>Título</Label>
          <Input name="titulo" value={form.titulo} onChange={handleChange} required />
        </Field>
        <Field>
          <Label>Autor</Label>
          <Input name="autor" value={form.autor} onChange={handleChange} required />
        </Field>
        <Field>
          <Label>Conteúdo</Label>
          <Textarea name="conteudo" value={form.conteudo} onChange={handleChange} required rows={10} />
        </Field>
        <SubmitButton type="submit">Salvar alterações</SubmitButton>
      </Form>
    </div>
  )
}

export default EditPost