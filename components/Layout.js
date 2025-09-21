import Link from 'next/link'
import { Moon, Sun, LogOut, LayoutDashboard, Upload } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Layout({children}) {
  const [theme,setTheme] = useState('dark')
  const router = useRouter()
  const pathname = router.pathname

  useEffect(()=>{
    const saved = localStorage.getItem('theme') || 'dark'
    setTheme(saved)
    document.documentElement.setAttribute('data-theme', saved)
  },[])

  const toggleTheme = ()=>{
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  }

  const logout = ()=> {
    localStorage.removeItem('session')
    window.location.href = '/'
  }

  return (
    <>
      <div className="navbar">
        {/* Left side */}
        <div className="nav-left">
          <div className="nav-title">
            <Link href="/landing" className="link">LabelLift</Link>
          </div>

          {/* Show Upload link only in Dashboard */}
          {pathname === "/dashboard" && (
            <div className="nav-links">
              <Link href="/upload" className="link">
                <Upload size={18} style={{marginRight:4}}/> Upload
              </Link>
            </div>
          )}
        </div>

        {/* Right side actions */}
        <div className="nav-actions">
          {/* Show Dashboard shortcut only on Landing */}
          {pathname === "/landing" && (
            <Link href="/dashboard" className="button" style={{display:'flex',alignItems:'center',gap:6}}>
              <LayoutDashboard size={18}/> Dashboard
            </Link>
          )}
          <button className="button" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
          <button className="button" onClick={logout}>
            <LogOut size={18}/> 
          </button>
        </div>
      </div>

      {/* Layout body: card for most, full for landing */}
      {pathname === '/landing' ? (
        <main>{children}</main>
      ) : (
        <div className="center-content">
          <div className="card">{children}</div>
        </div>
      )}
    </>
  )
}
