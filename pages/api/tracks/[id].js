import fs from 'fs'
import path from 'path'
const dataPath = path.join(process.cwd(), 'data', 'tracks.json')

export default function handler(req, res){
  const {id} = req.query
  const raw = fs.readFileSync(dataPath, 'utf8')
  const arr = JSON.parse(raw)
  const found = arr.find(x=>x.id === id)
  if(!found) return res.status(404).json({error:'Not found'})
  return res.status(200).json(found)
}
