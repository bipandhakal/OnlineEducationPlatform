import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { courses } from '../data/mockData'
import './Profile.css'

const validators = {
  name: (v) => (!v.trim() ? 'Name is required.' : v.trim().length < 2 ? 'At least 2 characters.' : ''),
  email: (v) => (!v.trim() ? 'Email is required.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email.' : ''),
  phone: (v) => (v && !/^\+?[\d\s\-().]{7,20}$/.test(v) ? 'Enter a valid phone number.' : ''),
  bio: (v) => (v.length > 300 ? 'Max 300 characters.' : ''),
  location: (v) => (v.length > 100 ? 'Max 100 characters.' : ''),
}

export default function Profile() {
  const { user, updateProfile, enrolledCourses, completedCourses, progress } = useApp()

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    bio: user.bio || '',
    location: user.location || '',
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')

  const enrolledList = courses.filter(c => enrolledCourses.has(c.id))
  const completedList = courses.filter(c => completedCourses.has(c.id))

  const validateField = (name, value) => validators[name]?.(value) ?? ''

  const validateAll = () => {
    const errs = {}
    Object.keys(formData).forEach(k => {
      const e = validateField(k, formData[k])
      if (e) errs[k] = e
    })
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(p => ({ ...p, [name]: value }))
    if (touched[name]) setErrors(p => ({ ...p, [name]: validateField(name, value) }))
    setSaved(false)
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched(p => ({ ...p, [name]: true }))
    setErrors(p => ({ ...p, [name]: validateField(name, value) }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const allTouched = Object.keys(formData).reduce((a, k) => ({ ...a, [k]: true }), {})
    setTouched(allTouched)
    const errs = validateAll()
    setErrors(errs)
    if (Object.values(errs).some(Boolean)) return
    setSaving(true)
    setTimeout(() => {
      updateProfile(formData)
      setSaving(false)
      setSaved(true)
    }, 800)
  }

  const isDirty = Object.keys(formData).some(k => formData[k] !== (user[k] ?? ''))

  const tabs = [
    { id: 'profile', label: 'Profile Info' },
    { id: 'learning', label: 'My Learning' },
  ]

  return (
    <div className="page-content profile-page">
      <h1 className="page-title">Account Settings</h1>

      <div className="profile-layout">
        <aside className="profile-sidebar">
          <div className="profile-card card">
            <div className="profile-avatar" aria-label={`Avatar for ${user.name}`}>{user.avatar}</div>
            <h3 className="profile-name">{user.name}</h3>
            <p className="profile-email">{user.email}</p>
          </div>

          <div className="profile-summary card">
            <h4 className="profile-summary-title">Learning Summary</h4>
            <div className="profile-summary-stats">
              <div><span className="profile-summary-num">{enrolledList.length}</span><span>Enrolled</span></div>
              <div><span className="profile-summary-num">{completedList.length}</span><span>Completed</span></div>
              <div><span className="profile-summary-num">{completedList.length}</span><span>Certificates</span></div>
            </div>
          </div>

          <nav className="profile-tabs" aria-label="Settings tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`profile-tab ${activeTab === tab.id ? 'profile-tab--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="profile-main card">
          {activeTab === 'profile' && (
            <section aria-labelledby="profile-info-heading">
              <h2 id="profile-info-heading" className="profile-section-title">Profile Information</h2>

              <form onSubmit={handleSubmit} noValidate aria-label="Profile update form" className="profile-form">
                <div className="profile-form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Full Name <span aria-label="required">*</span></label>
                    <input
                      id="name" name="name" type="text"
                      className={`form-input ${touched.name && errors.name ? 'error' : ''}`}
                      value={formData.name} onChange={handleChange} onBlur={handleBlur}
                      required aria-required="true"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      aria-invalid={touched.name && !!errors.name}
                    />
                    {touched.name && errors.name && (
                      <span className="form-error" id="name-error" role="alert">{errors.name}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address <span aria-label="required">*</span></label>
                    <input
                      id="email" name="email" type="email"
                      className={`form-input ${touched.email && errors.email ? 'error' : ''}`}
                      value={formData.email} onChange={handleChange} onBlur={handleBlur}
                      required aria-required="true"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      aria-invalid={touched.email && !!errors.email}
                    />
                    {touched.email && errors.email && (
                      <span className="form-error" id="email-error" role="alert">{errors.email}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number</label>
                    <input
                      id="phone" name="phone" type="tel"
                      className={`form-input ${touched.phone && errors.phone ? 'error' : ''}`}
                      value={formData.phone} onChange={handleChange} onBlur={handleBlur}
                    />
                    {touched.phone && errors.phone && (
                      <span className="form-error" id="phone-error" role="alert">{errors.phone}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="location">Location</label>
                    <input
                      id="location" name="location" type="text"
                      className={`form-input ${touched.location && errors.location ? 'error' : ''}`}
                      value={formData.location} onChange={handleChange} onBlur={handleBlur}
                      placeholder="City, Country"
                    />
                    {touched.location && errors.location && (
                      <span className="form-error" role="alert">{errors.location}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="bio">
                    Bio
                    <span className="profile-char-count" aria-live="polite"> {formData.bio.length}/300</span>
                  </label>
                  <textarea
                    id="bio" name="bio"
                    className={`form-input profile-textarea ${touched.bio && errors.bio ? 'error' : ''}`}
                    value={formData.bio} onChange={handleChange} onBlur={handleBlur}
                    rows={4} maxLength={300}
                  />
                  {touched.bio && errors.bio && (
                    <span className="form-error" id="bio-error" role="alert">{errors.bio}</span>
                  )}
                </div>

                <div className="profile-form-actions">
                  {saved && (
                    <span className="profile-saved" role="status" aria-live="polite">Profile saved successfully.</span>
                  )}
                  <button
                    type="button" className="btn btn-ghost"
                    onClick={() => {
                      setFormData({ name: user.name, email: user.email, phone: user.phone || '', bio: user.bio || '', location: user.location || '' })
                      setErrors({})
                      setTouched({})
                      setSaved(false)
                    }}
                    disabled={!isDirty}
                  >
                    Discard
                  </button>
                  <button
                    type="submit" className="btn btn-primary"
                    disabled={saving || (!isDirty && !saved)}
                    aria-busy={saving}
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </section>
          )}

          {activeTab === 'learning' && (
            <section aria-labelledby="learning-heading">
              <h2 id="learning-heading" className="profile-section-title">My Learning</h2>
              {enrolledList.length === 0 ? (
                <p className="profile-empty">No courses enrolled yet.</p>
              ) : (
                <div className="profile-learning-list">
                  {enrolledList.map(course => (
                    <div key={course.id} className="profile-learning-item card">
                      <div>
                        <h4 className="profile-learning-title">{course.title}</h4>
                        <p className="profile-learning-meta">{course.instructor} · {course.duration}</p>
                      </div>
                      <span className={`badge ${completedCourses.has(course.id) ? 'badge-green' : 'badge-blue'}`}>
                        {completedCourses.has(course.id) ? 'Completed' : `${progress[course.id] ?? 0}% done`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
