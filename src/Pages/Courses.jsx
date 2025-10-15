const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "Web Development",
      description: "Learn modern web development with React, Node.js, and MongoDB. Build full-stack applications from scratch.",
      duration: "12 weeks"
    },
    {
      id: 2,
      title: "Data Science",
      description: "Master data analysis, machine learning, and data visualization with Python and popular libraries.",
      duration: "16 weeks"
    },
    {
      id: 3,
      title: "Mobile App Development",
      description: "Create cross-platform mobile applications using React Native and Firebase.",
      duration: "14 weeks"
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "Learn user interface and user experience design principles with Figma and Adobe XD.",
      duration: "10 weeks"
    },
    {
      id: 5,
      title: "Cloud Computing",
      description: "Understand cloud infrastructure, deployment, and management with AWS and Azure.",
      duration: "15 weeks"
    },
    {
      id: 6,
      title: "Cyber Security",
      description: "Learn about network security, ethical hacking, and security best practices.",
      duration: "18 weeks"
    }
  ]

  return (
    <div className="page">
      <h1 className="page-title">Our Courses</h1>
      <p className="page-content">
        Explore our comprehensive course catalog designed to help you advance your career 
        and acquire in-demand skills in today's competitive market.
      </p>
      
      <div className="courses-grid">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <h3 className="course-title">{course.title}</h3>
            <p className="course-description">{course.description}</p>
            <p className="course-duration">Duration: {course.duration}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Courses