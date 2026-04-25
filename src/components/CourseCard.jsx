import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import ProgressBar from './ProgressBar'
import './CourseCard.css'

export default function CourseCard({ course, showProgress = false }) {
  const { isEnrolled, isCompleted, getCourseProgress } = useApp()
  const enrolled = isEnrolled(course.id)
  const completed = isCompleted(course.id)
  const progress = getCourseProgress(course.id)

  return (
    <article className="course-card card" aria-label={`Course: ${course.title}`}>
      <div className="course-card-header" style={{ background: course.color }}>
        {completed && <span className="course-card-tag course-card-tag--done">Completed</span>}
        {!completed && enrolled && <span className="course-card-tag course-card-tag--enrolled">Enrolled</span>}
      </div>
      <div className="course-card-body">
        <span className="course-card-category">{course.category}</span>
        <h3 className="course-card-title">{course.title}</h3>
        <p className="course-card-instructor">{course.instructor}</p>
        <div className="course-card-stats" aria-label="Course info">
          <span>{course.duration}</span>
          <span>{course.lessons} lessons</span>
        </div>
        {showProgress && enrolled && (
          <ProgressBar value={progress} label={`${progress}% complete`} size="sm" />
        )}
        <div className="course-card-footer">
          <span className={`course-card-price ${course.price === 'Free' ? 'course-card-price--free' : ''}`}>
            {course.price}
          </span>
          <Link to={`/courses/${course.id}`} className="btn btn-primary btn-sm">
            {enrolled ? 'Continue' : 'View Course'}
          </Link>
        </div>
      </div>
    </article>
  )
}
