import {useEffect,useState} from 'react'
import Layout from '../components/Layout'
import Link from 'next/link'

export default function Dashboard(){
  const [tracks,setTracks]=useState([])
  const [q,setQ]=useState('')
  const [page,setPage]=useState(1)
  const perPage = 5

  useEffect(()=>{ 
    const s = localStorage.getItem('session'); if(!s) { location.href='/' }
    fetch('/api/tracks').then(r=>r.json()).then(setTracks)
  },[])

  const filtered = tracks.filter(t=> 
    t.title.toLowerCase().includes(q.toLowerCase()) || 
    t.artist.toLowerCase().includes(q.toLowerCase())
  )
  const start = (page-1)*perPage
  const end = start+perPage
  const paginated = filtered.slice(start,end)
  const totalPages = Math.ceil(filtered.length / perPage)

  return (
    <Layout>
      <div className="header">
        <h3 style={{margin:0}}>Dashboard</h3>
        <div>
          <input 
            className="input" 
            placeholder="Search title or artist" 
            value={q} 
            onChange={e=>setQ(e.target.value)} 
          />
        </div>
      </div>

      <table className="table" style={{marginTop:12}}>
        <thead>
          <tr>
            <th>#</th>  {/* New column */}
            <th>Title</th>
            <th>Artist</th>
            <th>Release Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((t, i)=>(
            <tr key={t.id}>
              <td>{start + i + 1}</td> {/* Sequential numbering */}
              <td><Link href={'/track/'+t.id} className="link">{t.title}</Link></td>
              <td>{t.artist}</td>
              <td className="small">{t.releaseDate}</td>
              <td>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{marginTop:16,display:'flex',gap:8,justifyContent:'center'}}>
          {Array.from({length: totalPages},(_,i)=>(
            <button 
              key={i} 
              onClick={()=>setPage(i+1)} 
              className="button" 
              style={{background: page===i+1 ? '#2563eb' : '#374151'}}
            >
              {i+1}
            </button>
          ))}
        </div>
      )}
    </Layout>
  )
}
