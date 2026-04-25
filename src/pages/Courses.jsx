import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCourses } from '../hooks/useCourses'
import { categories } from '../data/mockData'
import CourseCard from '../components/CourseCard'
import { SkeletonCard } from '../components/Loader'
import './Courses.css'

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')

  const { courses, loading, error } = useCourses({ search, category })

  useEffect(() => {
    const params = {}
    if (search) params.search = search
    if (category !== 'All') params.category = category
    setSearchParams(params, { replace: true })
  }, [search, category])

  const handleReset = () => {
    setSearch('')
    setCategory('All')
    setSearchParams({})
  }

  const hasFilters = search || category !== 'All'

  return (
    <div className="page-content courses-page">
      <div className="courses-top">
        <div>
          <h1 className="page-title">Course Library</h1>
          <p className="page-subtitle">
            {loading ? 'Loading...' : `${courses.length} course${courses.length !== 1 ? 's' : ''} available`}
          </p>
        </div>
      </div>

      <div className="courses-filters card courses-filters--open">
        <div className="courses-filters-inner">
          <div className="filter-group">
            <label className="form-label" htmlFor="course-search">Search</label>
            <input
              id="course-search"
              type="search"
              className="form-input"
              placeholder="Title, topic or instructor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label className="form-label" htmlFor="category-select">Category</label>
            <select
              id="category-select"
              className="form-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {hasFilters && (
            <button className="btn btn-ghost btn-sm" onClick={handleReset}>Reset</button>
          )}
        </div>
      </div>

      {error && (
        <div className="courses-error" role="alert">
          Failed to load courses: {error}
        </div>
      )}

      {loading && (
        <div className="courses-grid">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {!loading && !error && courses.length === 0 && (
        <div className="courses-empty" role="status">
          <p>No courses found matching your filters.</p>
          <button className="btn btn-primary btn-sm" onClick={handleReset}>Clear Filters</button>
        </div>
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="courses-grid" aria-live="polite">
          {courses.map((course, i) => (
            <div key={course.id} className="fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
