import '../styles/globals.css'
import {useEffect} from 'react'

function MyApp({Component,pageProps}) {
  useEffect(()=>{
    const theme = localStorage.getItem('theme') || 'dark'
    document.documentElement.setAttribute('data-theme', theme)
  },[])
  return <Component {...pageProps} />
}
export default MyApp
