import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <div className="page">
      <h1 className="page-title">Contact Us</h1>
      
      <div className="contact-info">
        <div className="contact-card">
          <h3>📍 Address</h3>
          <p>123 University Avenue<br />Academic City, AC 12345</p>
        </div>
        
        <div className="contact-card">
          <h3>📞 Phone</h3>
          <p>+1 (555) 123-4567<br />+1 (555) 987-6543</p>
        </div>
        
        <div className="contact-card">
          <h3>✉️ Email</h3>
          <p>info@semesterapp.com<br />support@semesterapp.com</p>
        </div>
      </div>

      <div className="contact-form">
        <h3 style={{ marginBottom: '2rem', color: '#667eea' }}>Send us a Message</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="form-textarea"
              required
            />
          </div>
          
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact