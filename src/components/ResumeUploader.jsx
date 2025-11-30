import React, { useState } from 'react'
import { save, load } from '../utils/storage'

export default function ResumeUploader({ userId }) {
  const [file, setFile] = useState(null)
  const [uploadMsg, setUploadMsg] = useState('')
  const [gpa, setGpa] = useState('')
  const key = 'careerconnect_resumes'
  const MIN_GPA = 8.0   // threshold

  const handle = (e) => {
    const f = e.target.files?.[0]
    if (!f) return

    // GPA validation
    const numericGpa = parseFloat(gpa)
    if (isNaN(numericGpa) || numericGpa < MIN_GPA) {
      setUploadMsg(`Minimum GPA requirement is ${MIN_GPA}. Application not accepted.`)
      return
    }

    // File size limit
    if (f.size > 6 * 1024 * 1024) {
      setUploadMsg('File too large (max 6MB)')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      const raw = load(key, [])
      const entry = {
        id: Date.now().toString(),
        name: f.name,
        dataUrl: reader.result,
        uploadedAt: new Date().toISOString(),
        userId,
        gpa: numericGpa
      }

      save(key, [...raw, entry])
      setFile(entry)
      setUploadMsg('Saved locally (demo)')
    }

    reader.readAsDataURL(f)
  }

  return (
    <div className="glass p-4 rounded-lg">
      <label className="block text-sm font-medium">Upload resume</label>

      <input
        type="number"
        step="0.1"
        min="0"
        max="10"
        value={gpa}
        onChange={e => setGpa(e.target.value)}
        placeholder="Enter GPA (0–10 scale)"
        className="mt-2 w-full px-3 py-2 rounded border bg-[rgba(255,255,255,0.02)]"
      />

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handle}
        className="mt-2"
      />

      {uploadMsg && <div className="text-sm text-green-400 mt-2">{uploadMsg}</div>}

      {file && (
        <div className="mt-2 text-sm muted">
          Saved: {file.name} (GPA: {file.gpa})
        </div>
      )}
    </div>
  )
}
