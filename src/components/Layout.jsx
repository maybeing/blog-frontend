import { createGlobalStyle } from 'styled-components'
import styled from 'styled-components'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #fafaf9;
    color: #1a1a1a;
    line-height: 1.6;
  }

  h1, h2, h3 {
    font-weight: 600;
    line-height: 1.2;
  }

  button {
    font-family: 'DM Sans', sans-serif;
  }

  input, textarea {
    font-family: 'DM Sans', sans-serif;
  }
`

const Header = styled.header`
  background: #ffffff;
  border-bottom: 1px solid #e8e8e4;
  padding: 0 32px;
  height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
`

const Logo = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  color: #1a1a1a;
  letter-spacing: -0.3px;

  span {
    color: #7a9e7e;
  }
`

const Nav = styled.nav`
  display: flex;
  gap: 12px;
  align-items: center;
`

const NavButton = styled.button`
  background: transparent;
  color: #1a1a1a;
  border: 1.5px solid #e8e8e4;
  padding: 7px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.15s ease;

  &:hover {
    border-color: #7a9e7e;
    color: #7a9e7e;
  }

  &.primary {
    background: #7a9e7e;
    color: white;
    border-color: #7a9e7e;

    &:hover {
      background: #6a8e6e;
      border-color: #6a8e6e;
      color: white;
    }
  }
`

const Main = styled.main`
  max-width: 720px;
  margin: 48px auto;
  padding: 0 24px;

  @media (max-width: 768px) {
    margin: 32px auto;
    padding: 0 16px;
  }
`

function Layout({ children }) {
  const { autenticado, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <>
      <GlobalStyle />
      <Header>
        <Logo onClick={() => navigate('/')}>
          the<span>blog</span>
        </Logo>
        <Nav>
          {autenticado ? (
            <>
              <NavButton onClick={() => navigate('/admin')}>Admin</NavButton>
              <NavButton className="primary" onClick={() => navigate('/create')}>+ Novo Post</NavButton>
              <NavButton onClick={() => { logout(); navigate('/') }}>Sair</NavButton>
            </>
          ) : (
            <NavButton onClick={() => navigate('/login')}>Login</NavButton>
          )}
        </Nav>
      </Header>
      <Main>{children}</Main>
    </>
  )
}

export default Layout