import { useEffect, useState } from 'react'
import api from './api'

const emptyForm = {
  name: '', coordinator: '', contactEmail: '', category: '', description: ''
}

export default function App() {
  const [user, setUser] = useState(() => {
    const username = localStorage.getItem('username')
    const role = localStorage.getItem('role')
    return username ? { username, role } : null
  })
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [clubs, setClubs] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const isAdmin = user?.role === 'ADMIN'

  async function loadClubs() {
    try {
      const response = await api.get('/clubs')
      setClubs(response.data)
    } catch {
      setError('Could not load clubs. Please log in again.')
    }
  }

  useEffect(() => {
    if (user) loadClubs()
  }, [user])

  async function handleAuth(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      if (mode === 'register') {
        await api.post('/auth/register', { username, password })
        setMessage('Account created. Please log in.')
        setMode('login')
      } else {
        const response = await api.post('/auth/login', { username, password })
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('username', response.data.username)
        localStorage.setItem('role', response.data.role)
        setUser({ username: response.data.username, role: response.data.role })
        setPassword('')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Request failed. Check the backend.')
    }
  }

  function logout() {
    localStorage.clear()
    setUser(null)
    setClubs([])
    setForm(emptyForm)
    setEditingId(null)
  }

  async function saveClub(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      if (editingId) {
        await api.put(`/clubs/${editingId}`, form)
        setMessage('Club updated.')
      } else {
        await api.post('/clubs', form)
        setMessage('Club added.')
      }
      setForm(emptyForm)
      setEditingId(null)
      await loadClubs()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save club. Admin access is required.')
    }
  }

  function editClub(club) {
    setEditingId(club.id)
    setForm({
      name: club.name || '',
      coordinator: club.coordinator || '',
      contactEmail: club.contactEmail || '',
      category: club.category || '',
      description: club.description || ''
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function deleteClub(id) {
    if (!window.confirm('Delete this club?')) return
    try {
      await api.delete(`/clubs/${id}`)
      setMessage('Club deleted.')
      await loadClubs()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete club. Admin access is required.')
    }
  }

  if (!user) {
    return (
      <main className="auth-shell">
        <section className="auth-card">
          <div className="brand-mark">CC</div>
          <p className="eyebrow">YOUR CAMPUS, YOUR COMMUNITY</p>
          <h1>Campus Clubs</h1>
          <p className="muted">Discover the people and activities that make college life memorable.</p>
          <div className="tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
            <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Create account</button>
          </div>
          <form onSubmit={handleAuth}>
            <label>Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} required />
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength="6" />
            <button className="primary full" type="submit">{mode === 'login' ? 'Sign in' : 'Register as student'}</button>
          </form>
          {message && <p className="success">{message}</p>}
          {error && <p className="error">{error}</p>}
          <p className="small muted">New registrations receive the STUDENT role.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand"><span className="brand-mark small-mark">CC</span><span>Campus Clubs</span></div>
        <div className="user-area">
          <span>{user.username} <span className="role">{user.role}</span></span>
          <button className="outline" onClick={logout}>Log out</button>
        </div>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">COLLEGE CLUB DIRECTORY</p>
          <h1>Find your people.<br />Explore your interests.</h1>
          <p className="muted">Browse the clubs, meet coordinators and discover what happens on campus.</p>
        </div>
        <div className="hero-stat"><strong>{clubs.length}</strong><span>Clubs listed</span></div>
      </section>

      {message && <p className="notice success">{message}</p>}
      {error && <p className="notice error">{error}</p>}

      {isAdmin && (
        <section className="panel">
          <div className="section-heading">
            <div><p className="eyebrow">ADMIN WORKSPACE</p><h2>{editingId ? 'Edit club' : 'Add a club'}</h2></div>
            {editingId && <button className="outline" onClick={() => { setEditingId(null); setForm(emptyForm) }}>Cancel edit</button>}
          </div>
          <form className="club-form" onSubmit={saveClub}>
            <div className="form-grid">
              <div><label>Club name</label><input value={form.name} onChange={e => setForm({...form, name:e.target.value})} required /></div>
              <div><label>Coordinator</label><input value={form.coordinator} onChange={e => setForm({...form, coordinator:e.target.value})} required /></div>
              <div><label>Contact email</label><input type="email" value={form.contactEmail} onChange={e => setForm({...form, contactEmail:e.target.value})} required /></div>
              <div><label>Category</label><input placeholder="Technical, Arts, Sports..." value={form.category} onChange={e => setForm({...form, category:e.target.value})} required /></div>
            </div>
            <label>Description</label>
            <textarea rows="3" value={form.description} onChange={e => setForm({...form, description:e.target.value})} />
            <button className="primary" type="submit">{editingId ? 'Update club' : 'Add club'}</button>
          </form>
        </section>
      )}

      <section className="directory">
        <div className="section-heading">
          <div><p className="eyebrow">EXPLORE</p><h2>All clubs</h2></div>
          <span className="muted">{clubs.length} results</span>
        </div>
        {clubs.length === 0 ? <div className="empty">No clubs have been added yet.</div> : (
          <div className="club-grid">
            {clubs.map(club => (
              <article className="club-card" key={club.id}>
                <div className="card-top"><span className="category">{club.category}</span><span className="club-id">#{club.id}</span></div>
                <h3>{club.name}</h3>
                <p className="description">{club.description || 'A place to learn, collaborate and build new experiences.'}</p>
                <div className="club-meta"><span>Coordinator</span><strong>{club.coordinator}</strong></div>
                <div className="club-meta"><span>Contact</span><strong>{club.contactEmail}</strong></div>
                {isAdmin && <div className="card-actions"><button className="outline" onClick={() => editClub(club)}>Edit</button><button className="danger" onClick={() => deleteClub(club.id)}>Delete</button></div>}
              </article>
            ))}
          </div>
        )}
      </section>
      <footer>Campus Clubs · College Club Management System</footer>
    </main>
  )
}
