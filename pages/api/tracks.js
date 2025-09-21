import fs from 'fs'
import path from 'path'
const dataPath = path.join(process.cwd(), 'data', 'tracks.json')

export default function handler(req, res){
  if(req.method === 'GET'){
    const raw = fs.readFileSync(dataPath, 'utf8')
    const arr = JSON.parse(raw)
    return res.status(200).json(arr)
  } else if(req.method === 'POST'){
    const body = req.body
    const raw = fs.readFileSync(dataPath, 'utf8')
    const arr = JSON.parse(raw)
    const id = String(arr.length + 1)
    const item = {id, ...body}
    arr.push(item)
    fs.writeFileSync(dataPath, JSON.stringify(arr, null, 2))
    return res.status(201).json(item)
  } else {
    res.setHeader('Allow', ['GET','POST'])
    res.status(405).end('Method Not Allowed')
  }
}
