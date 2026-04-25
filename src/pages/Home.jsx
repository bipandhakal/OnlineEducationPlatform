import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { courses } from '../data/mockData'
import { useApp } from '../context/AppContext'
import './Home.css'

const STATS = [
  { value: '8+', label: 'Courses Available' },
  { value: '1k+', label: 'Active Learners' },
  { value: '91%', label: 'Completion Rate' },
]

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const { enrolledCourses } = useApp()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`)
    } else {
      navigate('/courses')
    }
  }

  const featured = [...courses].sort((a, b) => b.rating - a.rating).slice(0, 3)

  return (
    <div className="page-content home-page">
      <div className="home-hero fade-in">
        <h1 className="home-title">Welcome to Online Education Platform</h1>
        <form className="home-search" onSubmit={handleSearch} role="search" aria-label="Search courses">
          <input
            type="search"
            className="home-search-input"
            placeholder="Search for courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search courses"
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>

      <div className="home-stats fade-in-1">
        {STATS.map((s, i) => (
          <div key={i} className="home-stat card">
            <div className="home-stat-value">{s.value}</div>
            <div className="home-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="home-section fade-in-2" aria-labelledby="featured-heading">
        <div className="home-section-header">
          <h2 id="featured-heading">Top Courses</h2>
          <Link to="/courses" className="btn btn-outline btn-sm">View All</Link>
        </div>
        <div className="home-courses-grid">
          {featured.map(course => (
            <article key={course.id} className="home-course-card card" aria-label={course.title}>
              <div className="home-course-header" style={{ background: course.color }} />
              <div className="home-course-body">
                <h3 className="home-course-title">{course.title}</h3>
                <p className="home-course-instructor">{course.instructor}</p>
                <div className="home-course-meta">
                  <span>{course.duration}</span>
                  <span>{course.lessons} lessons</span>
                  <span>{course.price === 'Free' ? 'Free' : course.price}</span>
                </div>
                <Link to={`/courses/${course.id}`} className="btn btn-primary btn-sm home-course-btn">
                  {enrolledCourses.has(course.id) ? 'Continue' : 'View Course'}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
