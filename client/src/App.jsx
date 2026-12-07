import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const initialBooks = [
  { id: 1, title: "Things Fall Apart", author: "Chinua Achebe", available: true },
  { id: 2, title: "Purple Hibiscus", author: "Chimamanda Ngozi Adichie", available: true },
  { id: 3, title: "Long Walk to Freedom", author: "Nelson Mandela", available: false },
  { id: 4, title: "Born a Crime", author: "Trevor Noah", available: true },
  { id: 5, title: "The Alchemist", author: "Paulo Coelho", available: true },
]

function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: 20, padding: '16px 24px', background: '#1a1a2e', color: 'white', alignItems: 'center' }}>
      <Link to="/" style={{ color: 'white', fontWeight: 'bold', fontSize: 20, textDecoration: 'none' }}>📚 Library</Link>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
      <Link to="/books" style={{ color: 'white', textDecoration: 'none' }}>Books</Link>
      <Link to="/members" style={{ color: 'white', textDecoration: 'none' }}>Members</Link>
      <Link to="/login" style={{ color: 'white', textDecoration: 'none', marginLeft: 'auto' }}>Login</Link>
    </nav>
  )
}

function Home({ books }) {
  const available = books.filter(b => b.available).length
  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <h1>Library Management System</h1>
      <p>Manage books, members and borrowing — all in one place.</p>
      <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
        <Link to="/books" style={{ padding: '16px', background: '#eef2ff', borderRadius: 12, flex: 1, textDecoration: 'none', color: 'black' }}>
          <h3>📖 {books.length} Books</h3><p>{available} available now</p>
        </Link>
        <Link to="/members" style={{ padding: '16px', background: '#fef3c7', borderRadius: 12, flex: 1, textDecoration: 'none', color: 'black' }}>
          <h3>👥 Members</h3><p>View members</p>
        </Link>
      </div>
    </div>
  )
}

function Books({ books, setBooks }) {
  const [search, setSearch] = useState('')
  const filtered = books.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()))

  const toggleBorrow = (id) => {
    setBooks(books.map(b => b.id === id ? { ...b, available: !b.available } : b))
  }

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <h2>Books Catalogue</h2>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search books..." style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #ddd', marginBottom: 16 }} />
      {filtered.map(b => (
        <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, border: '1px solid #eee', borderRadius: 12, marginBottom: 12 }}>
          <div><b>{b.title}</b><br/><span style={{ color: '#666' }}>{b.author}</span><br/><span>{b.available ? '✅ Available' : '❌ Borrowed'}</span></div>
          <button onClick={() => toggleBorrow(b.id)} style={{ padding: '10px 16px', borderRadius: 8, border: 'none', background: b.available ? '#1a1a2e' : '#dc2626', color: 'white', fontWeight: 'bold' }}>
            {b.available ? 'Borrow' : 'Return'}
          </button>
        </div>
      ))}
    </div>
  )
}

function Members() {
  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <h2>Members</h2>
      <p>Thabo M. — Active</p><p>Naledi K. — Active</p><p>Sipho D. — Overdue</p>
    </div>
  )
}

function Login() {
  const navigate = useNavigate()
  return (
    <div style={{ padding: 24, maxWidth: 400, margin: '40px auto', border: '1px solid #eee', borderRadius: 12 }}>
      <h2>Login</h2>
      <input placeholder="Email" style={{ width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }} />
      <input type="password" placeholder="Password" style={{ width: '100%', padding: 12, marginBottom: 16, borderRadius: 8, border: '1px solid #ddd' }} />
      <button onClick={() => navigate('/')} style={{ width: '100%', padding: 12, background: '#1a1a2e', color: 'white', border: 'none', borderRadius: 8 }}>Login</button>
    </div>
  )
}

export default function App() {
  const [books, setBooks] = useState(initialBooks)
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home books={books} />} />
        <Route path="/books" element={<Books books={books} setBooks={setBooks} />} />
        <Route path="/members" element={<Members />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}
