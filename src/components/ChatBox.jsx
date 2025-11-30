import React, { useState, useRef, useEffect } from 'react'

export default function ChatBox({ boothId }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({behavior:'smooth'}) }, [messages])

  const send = () => {
    if (!input.trim()) return
    setMessages(prev => [...prev, { from: 'You', text: input, ts: Date.now() }])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'Recruiter', text: 'Thanks — please upload your resume via Apply.', ts: Date.now() }])
    }, 800)
  }

  return (
    <div>
      <div className="h-64 overflow-y-auto p-3 bg-[rgba(255,255,255,0.02)] rounded" >
        {messages.length === 0 && <div className="muted text-sm">No messages yet — say hello 👋</div>}
        {messages.map((m,i) => (
          <div key={i} className={`mt-3 ${m.from === 'You' ? 'text-right' : ''}`}>
            <div className="text-xs muted">{m.from}</div>
            <div className="inline-block bg-[rgba(255,255,255,0.03)] px-3 py-2 rounded mt-1">{m.text}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="mt-3 flex gap-2">
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type a message..." className="flex-1 px-3 py-2 rounded border border-transparent bg-[rgba(255,255,255,0.02)]" onKeyDown={e=> e.key==='Enter' && send()} />
        <button onClick={send} className="btn-primary">Send</button>
      </div>
    </div>
  )
}
