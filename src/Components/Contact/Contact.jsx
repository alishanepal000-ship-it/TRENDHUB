import React, { useState } from 'react';
import './Contact.css'; // Assuming you have a CSS file for styling
 const Contact = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = (e) => {
    // e.preventDefault();
    // Simulate login
    if (loginForm.username && loginForm.password) {
      setIsLoggedIn(true);
    }
  };

  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (isLoggedIn) {
    return (
      <div class="contact" >
        <h1>Welcome back!</h1>
        <h2>Contact Us</h2>
        {submitted ? (
          <p>Thank you for contacting us! We'll get back to you soon.</p>
        ) : (
          <form onSubmit={handleContactSubmit}>
            <div>
              <label>Name:</label><br />
              <input type="text" name="name" value={contactForm.name} onChange={handleContactChange} required style={{ width: '100%', padding: '0.5rem' }} />
            </div>
            <div>
              <label>Email:</label><br />
              <input type="email" name="email" value={contactForm.email} onChange={handleContactChange} required style={{ width: '100%', padding: '0.5rem' }} />
            </div>
            <div>
              <label>Phone Number:</label><br />
              <input type="tel" name="phone" value={contactForm.phone} onChange={handleContactChange} required style={{ width: '100%', padding: '0.5rem' }} />
            </div>
            <div>
              <label>Message:</label><br />
              <textarea name="message" value={contactForm.message} onChange={handleContactChange} required style={{ width: '100%', padding: '0.5rem' }} />
            </div>
            <button type="submit">Submit</button>
          </form>
        )}
        <hr />
        <h3>Comment Box</h3>
        <form onSubmit={e => {
          e.preventDefault();
          if (comment.trim()) {
            setComments([...comments, comment]);
            setComment("");
          }
        }}>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Write a comment..."
          
          />
          <br />
          <button type="submit">Add Comment</button>
        </form>
        <ul>
          {comments.map((c, idx) => (
            <li key={idx}>{c}</li>
          ))}
        </ul>
        <button onClick={() => { setIsLoggedIn(false); setSubmitted(false); }}>Log out</button>
      </div>
    );
  } else {
    return (
      <div>
        <h1>Hello! Please log in.</h1>
        <form onSubmit={handleLoginSubmit}>
          <div>
            <label>Username:</label><br />
            <input type="text" name="username" value={loginForm.username} onChange={handleLoginChange} required style={{ width: '100%', padding: '0.5rem' }} />
          </div>
          <div>
            <label>Password:</label><br />
            <input type="password" name="password" value={loginForm.password} onChange={handleLoginChange} required style={{ width: '100%', padding: '0.5rem' }} />
          </div>
          <button type="submit">Log In</button>
        </form>
      </div>
    );
  }
};

export default Contact;