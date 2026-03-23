import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styled from 'styled-components'

const Container = styled.div`
  max-width: 400px;
  margin: 0 auto;
`

const PageTitle = styled.h1`
  font-size: 1.8rem;
  font-weight: 600;
  letter-spacing: -0.5px;
  margin-bottom: 8px;
`

const Subtitle = styled.p`
  font-size: 0.9rem;
  color: #999;
  margin-bottom: 40px;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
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

const ErrorMsg = styled.p`
  font-size: 0.85rem;
  color: #e57373;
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
  transition: background 0.15s;
  margin-top: 8px;

  &:hover {
    background: #6a8e6e;
  }
`

function Login() {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    const sucesso = login(usuario, senha)
    if (sucesso) {
      navigate('/admin')
    } else {
      setErro('Usuário ou senha incorretos.')
    }
  }

  return (
    <Container>
      <PageTitle>Entrar</PageTitle>
      <Subtitle>Acesso restrito a professores.</Subtitle>

      <Form onSubmit={handleSubmit}>
        <Field>
          <Label>Usuário</Label>
          <Input value={usuario} onChange={e => setUsuario(e.target.value)} required />
        </Field>
        <Field>
          <Label>Senha</Label>
          <Input type="password" value={senha} onChange={e => setSenha(e.target.value)} required />
        </Field>
        {erro && <ErrorMsg>{erro}</ErrorMsg>}
        <SubmitButton type="submit">Entrar</SubmitButton>
      </Form>
    </Container>
  )
}

export default Login