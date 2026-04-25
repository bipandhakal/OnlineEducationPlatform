import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { fetchCourseById } from '../data/mockData'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import ProgressBar from '../components/ProgressBar'
import Loader from '../components/Loader'
import './CourseDetail.css'

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isEnrolled, isCompleted, getCourseProgress, enrollCourse, updateProgress } = useApp()

  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [enrolling, setEnrolling] = useState(false)
  const [confirmText, setConfirmText] = useState('')

  const enrolled = course ? isEnrolled(course.id) : false
  const completed = course ? isCompleted(course.id) : false
  const progress = course ? getCourseProgress(course.id) : 0

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchCourseById(id)
      .then(data => { setCourse(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [id])

  const handleEnrol = () => {
    setEnrolling(true)
    setTimeout(() => {
      enrollCourse(course.id)
      setEnrolling(false)
      setModalOpen(false)
      setConfirmText('')
    }, 900)
  }

  if (loading) return <div className="page-content"><Loader message="Loading course..." /></div>

  if (error) {
    return (
      <div className="page-content">
        <p style={{ color: 'var(--error)', marginBottom: 16 }}>{error}</p>
        <button className="btn btn-primary" onClick={() => navigate('/courses')}>Back to Courses</button>
      </div>
    )
  }

  if (!course) return null

  return (
    <div className="page-content cd-page">
      <nav className="cd-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/courses">Courses</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{course.title}</span>
      </nav>

      <div className="cd-layout">
        <div className="cd-main">
          <div className="cd-hero card" style={{ background: course.color }}>
            <div className="cd-hero-overlay" />
            <div className="cd-hero-content">
              <h1 className="cd-title">{course.title}</h1>
              <div className="cd-stats">
                <span>{course.duration}</span>
                <span>{course.lessons} lessons</span>
              </div>
            </div>
          </div>

          <div className="cd-curriculum card" aria-labelledby="curriculum-heading">
            <h2 id="curriculum-heading">Curriculum</h2>
            <div className="cd-modules">
              {course.curriculum.map((mod, i) => (
                <div key={i} className="cd-module">
                  <div className="cd-module-header">
                    <div className="cd-module-left">
                      <span className="cd-module-num">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <span className="cd-module-sub">{mod.module}</span>
                        <span className="cd-module-title">{mod.title}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cd-instructor-section card" aria-labelledby="instructor-heading">
            <h2 id="instructor-heading">Instructor</h2>
            <div className="cd-instructor-info">
              <div className="cd-instructor-avatar">
                {course.instructor.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="cd-instructor-name">{course.instructor}</h3>
            </div>
          </div>
        </div>

        <aside className="cd-sidebar">
          <div className="cd-enrol card" aria-label="Enrolment">
            <div className={`cd-price ${course.price === 'Free' ? 'cd-price--free' : ''}`}>
              {course.price === 'Free' ? 'Free' : course.price}
            </div>

            {enrolled ? (
              <>
                {completed ? (
                  <div className="cd-completed">Course Completed</div>
                ) : (
                  <>
                    <ProgressBar value={progress} label="Your progress" />
                    <div className="cd-progress-btns">
                      {[25, 50, 75, 100].map(p => (
                        <button
                          key={p}
                          className={`btn btn-sm ${progress >= p ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => updateProgress(course.id, p)}
                          aria-label={`Set progress to ${p}%`}
                        >
                          {p}%
                        </button>
                      ))}
                    </div>
                    <p className="cd-progress-hint">Click to simulate progress</p>
                  </>
                )}
                <Link to="/dashboard" className="btn btn-outline cd-dashboard-btn">Go to Dashboard</Link>
              </>
            ) : (
              <button className="btn btn-primary cd-enrol-btn" onClick={() => setModalOpen(true)}>
                Enrol Now
              </button>
            )}
          </div>
        </aside>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setConfirmText('') }}
        title={`Enrol in ${course.title}`}
        size="sm"
      >
        <div className="cd-modal-body">
          <div className="cd-modal-course">
            <div>
              <strong>{course.title}</strong>
              <p>{course.duration}</p>
            </div>
          </div>
          <div className="cd-modal-price">
            <span>Total:</span>
            <span>{course.price === 'Free' ? 'Free' : course.price}</span>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="confirm-input">
              Type <strong>CONFIRM</strong> to proceed
            </label>
            <input
              id="confirm-input" type="text"
              className={`form-input ${confirmText && confirmText !== 'CONFIRM' ? 'error' : ''}`}
              placeholder="CONFIRM"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
            />
            {confirmText && confirmText !== 'CONFIRM' && (
              <span className="form-error" role="alert">Please type CONFIRM exactly</span>
            )}
          </div>
          <div className="cd-modal-actions">
            <button className="btn btn-ghost" onClick={() => { setModalOpen(false); setConfirmText('') }}>Cancel</button>
            <button
              className="btn btn-primary"
              onClick={handleEnrol}
              disabled={confirmText !== 'CONFIRM' || enrolling}
              aria-busy={enrolling}
            >
              {enrolling ? 'Enrolling...' : 'Confirm Enrolment'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
