import {useState} from 'react'
import Layout from '../components/Layout'
import {useRouter} from 'next/router'

export default function Upload(){
  const [title,setTitle]=useState('')
  const [artist,setArtist]=useState('')
  const [date,setDate]=useState('')
  const [genre,setGenre]=useState('')
  const router = useRouter()
  const submit = async (e)=>{
    e.preventDefault()
    const payload = { title, artist, releaseDate: date, genre, status: 'Draft', description: '' }
    const res = await fetch('/api/tracks', {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)})
    if(res.ok) router.push('/dashboard')
    else alert('failed')
  }
  return (
    <Layout>
      <h3>Upload Track (mock)</h3>
      <form onSubmit={submit} style={{marginTop:12}}>
        <div className="form-row">
          <input className="input" placeholder="Track Title" value={title} onChange={e=>setTitle(e.target.value)} style={{flex:1}} required />
          <input className="input" placeholder="Artist Name" value={artist} onChange={e=>setArtist(e.target.value)} style={{flex:1}} required />
        </div>
        <div className="form-row" style={{marginTop:8}}>
          <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} required />
          <input className="input" placeholder="Genre" value={genre} onChange={e=>setGenre(e.target.value)} />
        </div>
        <div style={{marginTop:12}}>
          <button className="button" type="submit">Add Track</button>
        </div>
      </form>
    </Layout>
  )
}
