import React, { useState } from 'react'

const AddEditor = ({ onAddEditor }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialty: '',
    experience: '',
    charges: '',
    bio: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.charges && formData.experience) {
      onAddEditor(formData)
      setFormData({
        name: '',
        email: '',
        specialty: '',
        experience: '',
        charges: '',
        bio: ''
      })
      alert('Editor added successfully!')
    } else {
      alert('Please fill in all required fields')
    }
  }

  return (
    <div className="add-editor-page">
      <h2>Add Editor Details</h2>
      <form onSubmit={handleSubmit} className="editor-form">
        <div className="form-group">
          <label>Editor Name *</label>
          
          <input
          placeholder='eg. Harsh'
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
          placeholder='eg. hd@gmail.com'
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Specialty</label>
          <input
            type="text"
            name="specialty"
            value={formData.specialty}
            onChange={handleChange}
            placeholder="e.g., Video, Photo, Motion"
          />
        </div>

        <div className="form-group">
          <label>Experience (years) *</label>
          <input
          placeholder='eg. 2'
            type="number"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Charges (per hour/page) *</label>
          <input
            type="text"
            name="charges"
            value={formData.charges}
            onChange={handleChange}
            placeholder="e.g. 4000"
            required
          />
        </div>

        <div className="form-group">
          <label>Bio/Description</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="4"
            placeholder="Tell us about your editing experience and expertise..."
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Editor
        </button>
      </form>
    </div>
  )
}

export default AddEditor