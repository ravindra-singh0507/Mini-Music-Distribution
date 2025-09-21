import {useRouter} from 'next/router'
import {useEffect,useState} from 'react'
import Layout from '../../components/Layout'
import { ArrowLeft } from 'lucide-react'

export default function TrackDetail(){
  const router = useRouter()
  const {id} = router.query
  const [track,setTrack]=useState(null)

  useEffect(()=>{
    if(!id) return
    fetch('/api/tracks/'+id).then(r=>r.json()).then(setTrack)
  },[id])

  if(!track) return <Layout><div>Loading...</div></Layout>

  return (
    <Layout>
      {/* Back button */}
      <button 
        className="button" 
        style={{display:'flex',alignItems:'center',gap:6,marginBottom:16}} 
        onClick={()=>router.back()}
      >
        <ArrowLeft size={18}/> Back
      </button>

      <h3>{track.title}</h3>
      <p className="small">By {track.artist} • {track.releaseDate}</p>
      <p>{track.description || 'No description provided.'}</p>
      <p className="small">Genre: {track.genre} • Status: {track.status}</p>
    </Layout>
  )
}
