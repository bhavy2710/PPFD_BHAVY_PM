import React, {useEffect,useState} from 'react';
import API from '../services/api';

export default function Projects(){
  const [projects,setProjects] = useState([]);
  const [title,setTitle]=useState('');

  useEffect(()=>{ fetch(); }, []);
  async function fetch(){
    const res = await API.get('/projects');
    setProjects(res.data);
  }
  async function create(){
    if(!title) return;
    await API.post('/projects', {title});
    setTitle(''); fetch();
  }
  return (
    <div className="p-4">
      <h2 className="text-2xl mb-4">Your Projects</h2>
      <div className="mb-4">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New project" />
        <button onClick={create}>Add</button>
      </div>
      <ul>{projects.map(p=> <li key={p.id}>{p.title}</li>)}</ul>
    </div>
  )
}