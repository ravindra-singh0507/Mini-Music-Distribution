import { useEffect } from 'react'
import Image from 'next/image'
import Layout from '../components/Layout'

// Mock data
const singerImages = [
  "/images/singer1.jpg",
  "/images/singer2.jpg",
  "/images/singer3.jpg",
  "/images/singer4.jpg",
  "/images/singer5.jpg"
]

const trendingSongs = [
  { title: "Shape of You", artist: "Ed Sheeran", img: "/images/song1.jpg" },
  { title: "Blinding Lights", artist: "The Weeknd", img: "/images/song2.jpg" },
  { title: "Senorita", artist: "Shawn Mendes", img: "/images/song3.jpg" },
  { title: "Levitating", artist: "Dua Lipa", img: "/images/song4.jpg" },
  { title: "Perfect", artist: "Ed Sheeran", img: "/images/song5.jpg" },
  { title: "Stay", artist: "Justin Bieber", img: "/images/song6.jpg" }
]

export default function Landing(){
  useEffect(()=>{
    const s = localStorage.getItem('session'); 
    if(!s) window.location.href='/'
  },[])

  return (
    <Layout>
      <div className="landing">
        {/* Hero auto-scroll */}
        <section className="carousel">
          <div className="carousel-track">
            {singerImages.concat(singerImages).map((src,i)=>(
              <div className="carousel-item" key={i}>
                <Image src={src} alt="singer" width={300} height={200} style={{borderRadius:12,objectFit:'cover'}}/>
              </div>
            ))}
          </div>
        </section>

        {/* Trending songs */}
        <section className="trending">
          <h2>🔥 Hit Songs</h2>
          <div className="song-grid">
            {trendingSongs.map((song,i)=>(
              <div className="song-card" key={i}>
                <Image src={song.img} alt={song.title} width={180} height={180} style={{borderRadius:12,objectFit:'cover'}}/>
                <div className="song-info">
                  <div className="song-title">{song.title}</div>
                  <div className="song-artist">{song.artist}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  )
}
