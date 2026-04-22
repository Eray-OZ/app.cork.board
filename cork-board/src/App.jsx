import { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, NavLink, useNavigate, useParams } from 'react-router-dom'
import './index.css'

const COLORS = {
  yellow: '#fdfd96',
  pink: '#ffb7b2',
  blue: '#b2e2f2',
  green: '#b2f2bb'
}

const CATEGORY_ICONS = ['📌', '💼', '🔒', '💡', '🎯', '⭐', '🔥', '📝', '💻', '🎨', '📚', '🏠', '✈️', '💰', '❤️', '🌟']

const DEFAULT_CATEGORIES = [
  { id: 'general', name: 'General', icon: '📌' },
  { id: 'favorites', name: 'Favorites', icon: '⭐' }
]

const STORAGE_KEY_NOTES = 'cork-board-notes'
const STORAGE_KEY_CATEGORIES = 'cork-board-categories'

const OLD_STORAGE_KEYS = {
  notes: 'mantar-pano-notes',
  categories: 'mantar-pano-categories'
}

function generateId() {
  return Date.now() + Math.random().toString(36).substr(2, 9)
}

function getRandomPosition() {
  const padding = 60
  return {
    x: padding + Math.random() * (window.innerWidth - 360 - padding * 2),
    y: padding + Math.random() * (window.innerHeight - 250 - padding * 2)
  }
}

function Note({ note, onUpdate, onDelete }) {
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [isRotating, setIsRotating] = useState(false)
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, noteX: 0, noteY: 0 })
  const resizeStartRef = useRef({ mouseX: 0, mouseY: 0, width: 0, height: 0 })
  const rotateStartRef = useRef({ mouseX: 0, mouseY: 0, rotation: 0 })

  const handleMouseDown = (e) => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT' || e.target.closest('.note-delete') || e.target.closest('.color-picker') || e.target.closest('.note-favorite') || e.target.closest('.note-resize') || e.target.closest('.note-rotate') || e.target.closest('.note-attachment')) return
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
    document.body.classList.add('dragging')
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      noteX: note.x,
      noteY: note.y
    }
  }

  const handleResizeMouseDown = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsResizing(true)
    document.body.classList.add('dragging')
    resizeStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      width: note.width || 200,
      height: note.height || 150
    }
  }

  const handleRotateMouseDown = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsRotating(true)
    document.body.classList.add('dragging')
    const noteEl = document.getElementById(`note-${note.id}`)
    if (noteEl) {
      const rect = noteEl.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI) + 90
      rotateStartRef.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        startAngle: startAngle,
        initialRotation: note.rotation || 0
      }
    }
  }

  useEffect(() => {
    if (!isDragging && !isResizing && !isRotating) return

    const handleMouseMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - dragStartRef.current.mouseX
        const deltaY = e.clientY - dragStartRef.current.mouseY
        const newX = dragStartRef.current.noteX + deltaX
        const newY = dragStartRef.current.noteY + deltaY
        onUpdate(note.id, { x: newX, y: newY })
      } else if (isResizing) {
        const deltaX = e.clientX - resizeStartRef.current.mouseX
        const deltaY = e.clientY - resizeStartRef.current.mouseY
        const newWidth = Math.max(150, resizeStartRef.current.width + deltaX)
        const newHeight = Math.max(100, resizeStartRef.current.height + deltaY)
        onUpdate(note.id, { width: newWidth, height: newHeight })
      } else if (isRotating) {
        const noteEl = document.getElementById(`note-${note.id}`)
        if (noteEl) {
          const rect = noteEl.getBoundingClientRect()
          const centerX = rect.left + rect.width / 2
          const centerY = rect.top + rect.height / 2
          const currentAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI) + 90
          const deltaAngle = currentAngle - rotateStartRef.current.startAngle
          const newRotation = rotateStartRef.current.initialRotation + deltaAngle
          onUpdate(note.id, { rotation: newRotation })
        }
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      setIsResizing(false)
      setIsRotating(false)
      document.body.classList.remove('dragging')
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, isResizing, isRotating, note.id, onUpdate])

  const handleTitleChange = (e) => {
    onUpdate(note.id, { title: e.target.value })
  }

  const handleTextChange = (e) => {
    onUpdate(note.id, { text: e.target.value })
  }

  const toggleFavorite = (e) => {
    e.stopPropagation()
    onUpdate(note.id, { favorite: !note.favorite })
  }

  const getColorClass = () => {
    switch (note.color) {
      case '#ffb7b2': return 'note-color-pink'
      case '#b2e2f2': return 'note-color-blue'
      case '#b2f2bb': return 'note-color-green'
      default: return 'note-color-yellow'
    }
  }

  return (
    <div
      id={`note-${note.id}`}
      className={`note ${getColorClass()} ${isDragging ? 'dragging' : ''} attachment-${note.attachment || 'pin'}`}
      style={{ 
        left: note.x, 
        top: note.y,
        width: note.width || 200,
        minHeight: note.height || 150,
        transform: `rotate(${note.rotation || 0}deg)`
      }}
      onMouseDown={handleMouseDown}
    >
      {(note.attachment === 'pin') && (
        <div className="note-pin" />
      )}
      {(note.attachment === 'tape') && (
        <div className="note-tape" />
      )}
      <button
        className={`note-favorite ${note.favorite ? 'active' : ''}`}
        onClick={toggleFavorite}
        title={note.favorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <svg viewBox="0 0 24 24" className="heart-icon">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
      <div className="note-header">
        <input
          type="text"
          className="note-title"
          value={note.title || ''}
          onChange={handleTitleChange}
          placeholder="Title..."
        />
      </div>
      <textarea
        className="note-text"
        value={note.text}
        onChange={handleTextChange}
        placeholder="Write a note..."
      />
      <button
        className="note-delete"
        onClick={(e) => {
          e.stopPropagation()
          onDelete(note.id)
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
      <div className="color-picker">
        {Object.entries(COLORS).map(([name, color]) => (
          <div
            key={name}
            className={`color-dot ${name}`}
            onClick={(e) => {
              e.stopPropagation()
              onUpdate(note.id, { color })
            }}
          />
        ))}
      </div>
      <div className="note-resize" onMouseDown={handleResizeMouseDown} />
      <div className="note-rotate" onMouseDown={handleRotateMouseDown}>⟲</div>
    </div>
  )
}

function Board({ category, notes, onUpdateNote, onDeleteNote }) {
  const categoryNotes = category === 'favorites'
    ? notes.filter(n => n.favorite === true)
    : notes.filter(n => n.category === category)

  return (
    <div className="board-container">
      <div className="notes-area">
        {categoryNotes.length === 0 ? (
          <div className="empty-state">
            <h2>Empty Board</h2>
            <p>Click the + button to add a new note</p>
          </div>
        ) : (
          categoryNotes.map(note => (
            <Note
              key={note.id}
              note={note}
              onUpdate={(id, updates) => onUpdateNote(id, updates)}
              onDelete={onDeleteNote}
            />
          ))
        )}
      </div>
    </div>
  )
}

function CategoryModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('')
  const [icon, setIcon] = useState('📌')

  useEffect(() => {
    if (isOpen) {
      setName('')
      setIcon('📌')
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) {
      onAdd({ name: name.trim(), icon })
      onClose()
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3>New Category</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Category name..."
            value={name}
            onChange={e => setName(e.target.value)}
            autoFocus
          />
          <div className="icon-picker">
            <label>Select Icon:</label>
            <div className="icon-grid">
              {CATEGORY_ICONS.map(ico => (
                <button
                  key={ico}
                  type="button"
                  className={`icon-option ${icon === ico ? 'selected' : ''}`}
                  onClick={() => setIcon(ico)}
                >
                  {ico}
                </button>
              ))}
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-add">Add</button>
          </div>
        </form>
      </div>
    </div>
  )
}

function Layout() {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [notes, setNotes] = useState([])
  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(null)

  useEffect(() => {
    const savedCategories = localStorage.getItem(STORAGE_KEY_CATEGORIES)
    let finalCategories = [...DEFAULT_CATEGORIES]
    
    if (savedCategories) {
      const parsed = JSON.parse(savedCategories)
      DEFAULT_CATEGORIES.forEach(defCat => {
        if (!parsed.some(c => c.id === defCat.id)) {
          parsed.unshift(defCat)
        }
      })
      parsed.sort((a, b) => {
        const aIsDefault = DEFAULT_CATEGORIES.some(d => d.id === a.id)
        const bIsDefault = DEFAULT_CATEGORIES.some(d => d.id === b.id)
        if (aIsDefault && !bIsDefault) return -1
        if (!aIsDefault && bIsDefault) return 1
        return 0
      })
      finalCategories = parsed
    }
    setCategories(finalCategories)
    localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(finalCategories))
    
    localStorage.removeItem(OLD_STORAGE_KEYS.categories)
    
    let finalNotes = []
    const savedNotes = localStorage.getItem(STORAGE_KEY_NOTES)
    if (savedNotes) {
      finalNotes = JSON.parse(savedNotes).map(note => {
        if (note.category === 'genel') return { ...note, category: 'general' }
        if (note.category === 'favoriler') return { ...note, category: 'favorites' }
        return note
      })
    }
    setNotes(finalNotes)
    localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(finalNotes))
    
    localStorage.removeItem(OLD_STORAGE_KEYS.notes)
  }, [])

  useEffect(() => {
    if (categories.length === 0) return
    
    if (categoryId) {
      const cat = categories.find(c => c.id === categoryId)
      if (!cat) {
        navigate(`/board/${categories[0].id}`, { replace: true })
      }
    } else {
      navigate(`/board/${categories[0].id}`, { replace: true })
    }
  }, [categoryId, categories, navigate])

  const saveCategories = (updatedCategories) => {
    setCategories(updatedCategories)
    localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(updatedCategories))
  }

  const saveNotes = (updatedNotes) => {
    setNotes(updatedNotes)
    localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(updatedNotes))
  }

  const addCategory = (newCategory) => {
    const category = {
      id: generateId(),
      ...newCategory
    }
    saveCategories([...categories, category])
    navigate(`/board/${category.id}`)
  }

  const addNote = () => {
    if (!categoryId) return
    const pos = getRandomPosition()
    const attachmentTypes = ['pin', 'tape']
    const randomAttachment = attachmentTypes[Math.floor(Math.random() * attachmentTypes.length)]
    const newNote = {
      id: generateId(),
      title: '',
      text: '',
      x: pos.x,
      y: pos.y,
      width: 200,
      height: 150,
      color: '#fdfd96',
      category: categoryId,
      favorite: false,
      rotation: 0,
      attachment: randomAttachment
    }
    saveNotes([...notes, newNote])
  }

  const updateNote = (id, updates) => {
    saveNotes(notes.map(note =>
      note.id === id ? { ...note, ...updates } : note
    ))
  }

  const deleteNote = (id) => {
    saveNotes(notes.filter(note => note.id !== id))
  }

  const deleteCategory = (catId) => {
    if (DEFAULT_CATEGORIES.some(c => c.id === catId)) return
    const categoryNotes = notes.filter(n => n.category !== catId)
    saveNotes(categoryNotes)
    const newCategories = categories.filter(c => c.id !== catId)
    saveCategories(newCategories)
    if (categoryId === catId && newCategories.length > 0) {
      navigate(`/board/${newCategories[0].id}`)
    }
    setConfirmDelete(null)
  }

  const isDefaultCategory = (catId) => DEFAULT_CATEGORIES.some(c => c.id === catId)

  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="brand-icon">📋</span>
          <span className="brand-text">Cork Board</span>
        </div>
        <div className="navbar-categories">
          {categories.map(cat => (
            <div key={cat.id} className="nav-category-wrapper">
              <NavLink
                to={`/board/${cat.id}`}
                className={({ isActive }) => `nav-category ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{cat.icon}</span>
                <span className="nav-label">{cat.name}</span>
              </NavLink>
              {!isDefaultCategory(cat.id) && (
                <button 
                  className="category-delete"
                  onClick={() => setConfirmDelete(cat.id)}
                  title="Delete Category"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button 
            className="add-category-btn"
            onClick={() => setShowCategoryModal(true)}
            title="Add New Category"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
        <div className="navbar-actions">
          <button 
            className="add-note-nav-btn" 
            onClick={addNote} 
            title="Add New Note"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </nav>
      <main className="main-content">
        <Board 
          category={categoryId} 
          notes={notes} 
          onUpdateNote={updateNote} 
          onDeleteNote={deleteNote} 
        />
      </main>
      <CategoryModal 
        isOpen={showCategoryModal} 
        onClose={() => setShowCategoryModal(false)} 
        onAdd={addCategory}
      />
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal-content delete-confirm" onClick={e => e.stopPropagation()}>
            <h3>Delete Category</h3>
            <p>Notes in this category will also be deleted. Are you sure?</p>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button className="btn-delete" onClick={() => deleteCategory(confirmDelete)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/board/:categoryId" element={<Layout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App