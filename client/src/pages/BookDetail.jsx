import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
export default function BookDetail() {
  const { id } = useParams();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([]);
  useEffect(() => { fetch(`${import.meta.env.VITE_API_URL}/reviews/book/${id}`).then(r => r.json()).then(setReviews).catch(()=>{}); }, [id]);
  const submit = async () => {
    const token = localStorage.getItem('token');
    await fetch(`${import.meta.env.VITE_API_URL}/reviews`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ bookId: id, rating, comment }) });
    alert('Review saved! Thank you, Alexandra reader.');
  };
  return (<div style={{padding:20}}><h2>Book Detail - Alexandra Community Library</h2><p>Rate this book and help other readers in Alexandra.</p><div>{[1,2,3,4,5].map(n => <button key={n} onClick={()=>setRating(n)}>{n <= rating ? '★' : '☆'}</button>)}</div><textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="What did you learn?" style={{width:'100%',marginTop:10}} /><br/><button onClick={submit}>Submit Review</button><h3>Reviews</h3>{reviews.map((r,i)=><p key={i}>★ {r.rating} - {r.comment} - by {r.user?.name}</p>)}</div>);
}