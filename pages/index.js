import {useState, useEffect} from 'react'
import {useRouter} from 'next/router'
import { LogIn } from 'lucide-react'   // ⬅️ import lucide icon

export default function Login(){
  const [user,setUser]=useState('')
  const [pass,setPass]=useState('')
  const router = useRouter()
  useEffect(()=>{
    const s = localStorage.getItem('session')
    if(s) router.push('/dashboard')
  },[])
  const submit = (e)=>{
    e.preventDefault()
    if(user.trim()){
  localStorage.setItem('session', JSON.stringify({user}))
  router.push('/landing')   // ✅ redirect to landing page
}else {
      alert('Enter username')
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-title">Welcome to LabelLift</div>
        <div className="login-sub">Sign in to continue</div>
        <form onSubmit={submit}>
          <div style={{marginBottom:12}}>
            <input 
              className="input" 
              placeholder="Username" 
              value={user} 
              onChange={e=>setUser(e.target.value)} 
              style={{width:'100%'}} 
              required
            />
          </div>
          <div style={{marginBottom:20}}>
            <input 
              className="input" 
              placeholder="Password" 
              type="password" 
              value={pass} 
              onChange={e=>setPass(e.target.value)} 
              style={{width:'100%'}} 
              required
            />
          </div>
          <button className="button-logo" type="submit">
            <LogIn size={20} strokeWidth={2.5} />   {/* Lucide login icon */}
            Login
          </button>
        </form>
        <div style={{marginTop:16}}>
          <button 
            type="button" 
            className="button" 
            onClick={()=>{setUser('demo');setPass('demo')}} 
            style={{width:'100%'}}
          >
            Use Demo Account
          </button>
        </div>
      </div>
    </div>
  )
}
