const Home = () => {
  return (
    <div className="page">
      <h1 className="page-title">Welcome to SemesterApp</h1>
      <div className="welcome-section">
        <p className="welcome-text">
          Your comprehensive platform for academic success and course management. 
          Explore our features and enhance your learning experience.
        </p>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">📚</div>
          <h3 className="feature-title">Course Catalog</h3>
          <p>Browse through our extensive collection of courses and find what interests you.</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">🎯</div>
          <h3 className="feature-title">Skill Development</h3>
          <p>Enhance your skills with our carefully curated learning paths and resources.</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">📞</div>
          <h3 className="feature-title">Support</h3>
          <p>Get in touch with our support team for any questions or assistance you need.</p>
        </div>
      </div>
    </div>
  )
}

export default Home