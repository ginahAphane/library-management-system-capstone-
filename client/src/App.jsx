import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const initialBooks = [ 
  { id: 1, title: "Things Fall Apart", author: "Chinua Achebe", available: true },
  { id: 2, title: "Purple Hibiscus", author: "Chimamanda Ngozi Adichie", available: true },
  { id: 3, title: "Long Walk to Freedom", author: "Nelson Mandela", available: false },
  { id: 4, title: "Born a Crime", author: "Trevor Noah", available: true },
  { id: 5, title: "The Alchemist", author: "Paulo Coelho", available: true },
]

const card = { background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0' }
const btnPrimary = { padding: '12px 18px', borderRadius: 10, border: 'none', background: '#6d28d9', color: 'white', fontWeight: 'bold', cursor: 'pointer' }
const btnDanger = { ...btnPrimary, background: '#ef4444' }

function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: 18, padding: '16px 20px', background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
      <Link to="/" style={{ color: '#111', fontWeight: '800', fontSize: 20, textDecoration: 'none' }}>📚 <span style={{ color: '#6d28d9' }}>My Library</span></Link>
      <Link to="/" style={{ color: '#333', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
      <Link to="/books" style={{ color: '#333', textDecoration: 'none', fontWeight: 600 }}>Books</Link>
      <Link to="/members" style={{ color: '#333', textDecoration: 'none', fontWeight: 600 }}>Members</Link>
      <Link to="/login" style={{ color: 'white', textDecoration: 'none', marginLeft: 'auto', background: '#111', padding: '8px 16px', borderRadius: 20, fontWeight: 600 }}>Login</Link>
    </nav>
  )
}

function Home({ books }) {
  const available = books.filter(b => b.available).length
  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ background: 'linear-gradient(135deg,#6d28d9,#a855f7)', color: 'white', borderRadius: 20, padding: 28 }}>
        <h1 style={{ margin: 0, fontSize: 32, lineHeight: 1.1 }}>Your Library,<br/>Beautifully Organised.</h1>
        <p style={{ opacity: 0.9 }}>Manage books, members and borrowing in one place.</p>
        <Link to="/books" style={{ display: 'inline-block', background: 'white', color: '#6d28d9', padding: '12px 20px', borderRadius: 12, textDecoration: 'none', fontWeight: 'bold', marginTop: 8 }}>Browse Books →</Link>
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 20, flexWrap: 'wrap' }}>
        <div style={{ ...card, flex: 1, minWidth: 160 }}><div style={{ fontSize: 28 }}>📖</div><h3 style={{ margin: '8px 0 4px' }}>{books.length} Books</h3><p style={{ margin: 0, color: '#666' }}>{available} available now</p></div>
        <div style={{ ...card, flex: 1, minWidth: 160 }}><div style={{ fontSize: 28 }}>👥</div><h3 style={{ margin: '8px 0 4px' }}>3 Members</h3><p style={{ margin: 0, color: '#666' }}>2 active today</p></div>
        <div style={{ ...card, flex: 1, minWidth: 160 }}><div style={{ fontSize: 28 }}>✨</div><h3 style={{ margin: '8px 0 4px' }}>Borrow in 1 tap</h3><p
