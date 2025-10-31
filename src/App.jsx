import { useState } from 'react'
import './App.css'
import { Route,BrowserRouter,Routes,NavLink,useLocation } from 'react-router-dom'
import Directory from './pages/Directory'

function App() {
  // const [count, setCount] = useState(0)
  const location = useLocation();

  return (
    <>
      <div className="nav-bar">
        {/* <nav style={{ marginBottom: '20px' }}> */}
        <nav>
          <div className={location.pathname === '/' ? 'nav-item active-nav-item' : 'nav-item'}>
            <NavLink to="/" className="link">Home</NavLink>
          </div>
          <div className={location.pathname === '/directory' ? 'nav-item active-nav-item' : 'nav-item'}>
            <NavLink to="/directory" className="link">Directory</NavLink>
          </div>
          <div className={location.pathname === '/search' ? 'nav-item active-nav-item' : 'nav-item'}>
            <NavLink to="/search" className='link'>Search</NavLink>
          </div>
          <div className={location.pathname === '/add-emp' ? 'nav-item active-nav-item' : 'nav-item'}>
            <NavLink to="/add-emp" className='link'>Add-Employee</NavLink>
          </div>
        </nav>
      </div>
      <Routes>
          {/* <Route path="/" element={<Home/>}/> */}

          <Route path='/directory' element={<Directory />} />
          {/* <Route path="/about" element={<About/>}/> */}
          <Route path="*" element={<h1 style={{ color: 'black' }}>404 Not Found</h1>} />
      </Routes>
    </>
  )
}

export default App
