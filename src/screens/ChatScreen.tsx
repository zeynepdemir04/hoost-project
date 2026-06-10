import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Sparkles } from 'lucide-react'
import { suggestedQuestions } from '../lib/ai'
import { useApp, type ChatMessage } from '../lib/store'

function TypingBubble() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="typing-dot w-1.5 h-1.5 rounded-full bg-ios-gray"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </div>
  )
}

function Bubble({ m }: { m: ChatMessage }) {
  const isUser = m.role === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.2 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-end gap-2`}
    >
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shrink-0 mb-0.5">
          <Sparkles size={14} color="white" strokeWidth={2.6} />
        </div>
      )}
      <div
        className={`max-w-[78%] px-3.5 py-2.5 text-[15px] leading-relaxed whitespace-pre-line ${
          isUser
            ? 'bg-brand text-white rounded-[20px] rounded-br-md'
            : 'bg-white text-ios-label rounded-[20px] rounded-bl-md shadow-sm'
        }`}
      >
        {m.typing ? <TypingBubble /> : m.text}
      </div>
    </motion.div>
  )
}

export default function ChatScreen() {
  const { chat, sendUser } = useApp()
  const [text, setText] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat])

  const submit = (value: string) => {
    sendUser(value)
    setText('')
  }

  return (
    <div className="absolute top-0 left-0 right-0 bottom-[83px] flex flex-col bg-ios-bg">
      {/* Header */}
      <div className="shrink-0 h-[92px] bg-white/80 backdrop-blur-xl border-b border-ios-sep/70 flex items-end">
        <div className="w-full h-12 flex items-center justify-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center">
            <Sparkles size={15} color="white" strokeWidth={2.6} />
          </div>
          <div className="leading-none">
            <div className="text-[17px] font-semibold text-ios-label">Hoost</div>
            <div className="text-[11px] text-brand-dark font-medium">
              Health insight assistant
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 flex flex-col gap-3">
        {chat.map((m) => (
          <Bubble key={m.id} m={m} />
        ))}
        <div ref={endRef} />
      </div>

      {/* Suggestion chips */}
      <div className="shrink-0 overflow-x-auto no-scrollbar px-4 pb-2">
        <div className="flex gap-2 w-max">
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              onClick={() => submit(q)}
              className="whitespace-nowrap text-[13px] font-medium text-brand-dark bg-brand-light border border-brand/20 rounded-full px-3.5 py-1.5 active:scale-95 transition-transform"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="shrink-0 px-4 pb-3 pt-1 bg-ios-bg">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (text.trim()) submit(text)
          }}
          className="flex items-center gap-2 bg-white rounded-full border border-ios-sep pl-4 pr-1.5 py-1.5 shadow-sm"
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask Hoost…"
            className="flex-1 bg-transparent outline-none text-[15px] text-ios-label placeholder:text-ios-gray2"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="w-8 h-8 rounded-full bg-brand flex items-center justify-center disabled:opacity-30 active:scale-90 transition-transform shrink-0"
          >
            <ArrowUp size={18} color="white" strokeWidth={3} />
          </button>
        </form>
      </div>
    </div>
  )
}
