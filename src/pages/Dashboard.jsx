import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { courses } from '../data/mockData'
import CourseCard from '../components/CourseCard'
import ProgressBar from '../components/ProgressBar'
import './Dashboard.css'

export default function Dashboard() {
  const { user, enrolledCourses, completedCourses, progress } = useApp()

  const enrolled = useMemo(
    () => courses.filter(c => enrolledCourses.has(c.id)),
    [enrolledCourses]
  )

  const inProgress = enrolled.filter(c => !completedCourses.has(c.id))
  const completed = enrolled.filter(c => completedCourses.has(c.id))
  const totalLessons = enrolled.reduce((s, c) => s + c.lessons, 0)
  const avgProgress = enrolled.length > 0
    ? Math.round(enrolled.reduce((s, c) => s + (progress[c.id] ?? 0), 0) / enrolled.length)
    : 0

  const stats = [
    { label: 'Enrolled', value: enrolled.length },
    { label: 'Completed', value: completed.length },
    { label: 'Total Lessons', value: totalLessons },
  ]

  return (
    <div className="page-content">
      <h1 className="page-title">Welcome back, {user.name.split(' ')[0]}</h1>
      <p className="page-subtitle">Track your learning progress and continue where you left off.</p>

      <div className="dashboard-stats fade-in">
        {stats.map((s, i) => (
          <div key={i} className="dashboard-stat card">
            <div className="dashboard-stat-value">{s.value}</div>
            <div className="dashboard-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {enrolled.length > 0 && (
        <div className="dashboard-progress card fade-in-1">
          <div className="dashboard-progress-header">
            <h2>Overall Progress</h2>
            <span className="dashboard-avg">{avgProgress}%</span>
          </div>
          <div className="dashboard-progress-courses">
            {enrolled.slice(0, 4).map(course => (
              <div key={course.id} className="dashboard-mini-course">
                <div style={{ flex: 1 }}>
                  <p className="dashboard-mini-title">{course.title}</p>
                  <ProgressBar value={progress[course.id] ?? 0} showLabel={false} size="sm" />
                </div>
                <span className="dashboard-mini-pct">{progress[course.id] ?? 0}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <section className="dashboard-section fade-in-2" aria-labelledby="in-progress-heading">
        <div className="dashboard-section-header">
          <h2 id="in-progress-heading">
            In Progress
            {inProgress.length > 0 && (
              <span className="dashboard-count">{inProgress.length}</span>
            )}
          </h2>
          <Link to="/courses" className="btn btn-outline btn-sm">Browse More</Link>
        </div>

        {inProgress.length === 0 ? (
          <div className="dashboard-empty card">
            <p>You have no courses in progress.</p>
            <Link to="/courses" className="btn btn-primary btn-sm">Explore Courses</Link>
          </div>
        ) : (
          <div className="dashboard-grid">
            {inProgress.map((course, i) => (
              <div key={course.id} className="fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                <CourseCard course={course} showProgress />
              </div>
            ))}
          </div>
        )}
      </section>

      {completed.length > 0 && (
        <section className="dashboard-section" aria-labelledby="completed-heading">
          <div className="dashboard-section-header">
            <h2 id="completed-heading">
              Completed
              <span className="dashboard-count dashboard-count--green">{completed.length}</span>
            </h2>
          </div>
          <div className="dashboard-grid">
            {completed.map((course, i) => (
              <div key={course.id} className="fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                <CourseCard course={course} showProgress />
              </div>
            ))}
          </div>
        </section>
      )}

      {completed.length > 0 && (
        <section className="dashboard-section" aria-labelledby="certs-heading">
          <h2 id="certs-heading">Certificates Earned</h2>
          <div className="dashboard-certs">
            {completed.map(course => (
              <div key={course.id} className="dashboard-cert card">
                <div>
                  <h4 className="dashboard-cert-title">{course.title}</h4>
                  <p className="dashboard-cert-sub">{course.instructor}</p>
                  <p className="dashboard-cert-date">
                    Issued: {new Date().toLocaleDateString('en-AU', { year: 'numeric', month: 'long' })}
                  </p>
                </div>
                <button className="btn btn-outline btn-sm" aria-label={`Download certificate for ${course.title}`}>
                  Download
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {enrolled.length === 0 && (
        <section className="dashboard-section" aria-labelledby="recommended-heading">
          <h2 id="recommended-heading">Recommended Courses</h2>
          <div className="dashboard-grid">
            {courses.slice(0, 3).map((course, i) => (
              <div key={course.id} className="fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
