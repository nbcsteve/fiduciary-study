import { useEffect, useState } from 'react'
import { Box, Typography } from '@mui/material'

interface CatMascotProps {
  correct?: boolean
  compact?: boolean
}

export function CatMascot({ correct, compact = false }: CatMascotProps) {
  const [idleState, setIdleState] = useState<'breathing' | 'grooming' | 'laying'>('breathing')
  const [reaction, setReaction] = useState<'jumping' | 'crying' | null>(null)

  useEffect(() => {
    const idleStates = ['breathing', 'grooming', 'laying'] as const
    let index = 0

    const interval = window.setInterval(() => {
      index = (index + 1) % idleStates.length
      setIdleState(idleStates[index])
    }, 8000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (correct === undefined) {
      setReaction(null)
      return
    }

    setReaction(correct ? 'jumping' : 'crying')
    const reactionTimeout = window.setTimeout(() => setReaction(null), 8000)
    return () => window.clearTimeout(reactionTimeout)
  }, [correct])

  const message =
    correct === undefined
      ? 'Let’s study!'
      : correct
        ? 'Great answer!'
        : 'Keep going!'

  return (
    <Box aria-label={`Cat mascot says ${message}`} sx={{ textAlign: 'center' }}>
      <Box
        role="img"
        aria-label="Two animated cat mascots: a brown tabby and a white and grey snowshoe Siamese"
        sx={{
          width: compact ? 200 : 300,
          height: compact ? 120 : 150,
          mx: 'auto',
          borderRadius: '999px',
          display: 'grid',
          placeItems: 'center',
          bgcolor: correct ? '#dff7ed' : correct === false ? '#fff1f5' : '#ede7ff',
          border: '2px solid',
          borderColor: correct ? '#36a77b' : correct === false ? '#d96b86' : '#7c4dff',
          overflow: 'hidden',
          '.cat-svg': { width: '100%', height: '100%', display: 'block' },
          '.tabby-tail': {
            transformOrigin: '97px 70px',
            animation: 'tailWag 1.8s ease-in-out infinite',
          },
          '.siamese-tail': {
            transformOrigin: '32px 70px',
            animation: 'tailWagReverse 2.2s ease-in-out infinite',
          },
          '.cat-body': {
            transformOrigin: '50% 100%',
            animation: 'catBreathe 2.8s ease-in-out infinite',
          },
          '.cat-eye': {
            transformOrigin: 'center',
            animation: 'catBlink 4.5s ease-in-out infinite',
          },
          '.tabby-groom-paw,.siamese-groom-paw': {
            display: 'none',
            transformOrigin: '50% 100%',
          },
          '.grooming-idle .tabby-groom-paw': {
            display: 'block',
            animation: 'tabbyGroom 8s ease-in-out infinite',
          },
          '.grooming-idle .siamese-groom-paw': {
            display: 'block',
            animation: 'siameseGroom 8s ease-in-out infinite',
          },
          '.tabby-head': {
            transformOrigin: '36px 52px',
          },
          '.siamese-head': {
            transformOrigin: '36px 52px',
          },
          '.tabby-tears,.siamese-tears': {
            display: 'none',
          },
          '.crying-reaction .tabby-tears,.crying-reaction .siamese-tears': {
            display: 'block',
            animation: 'catCry 900ms ease-in-out infinite',
          },
          '.jumping-reaction .cat-body': {
            animation: 'catJump 800ms ease-in-out infinite',
          },
          '.crying-reaction .tabby-head': {
            animation: 'catCryHead 900ms ease-in-out infinite',
          },
          '.crying-reaction .siamese-head': {
            animation: 'catCryHead 900ms ease-in-out infinite',
          },
          '.laying-idle .tabby-head': {
            animation: 'tabbyLayDown 8s ease-in-out infinite',
          },
          '.laying-idle .siamese-head': {
            animation: 'siameseLayDown 8s ease-in-out infinite',
          },
          '.happy-mouth': {
            opacity: correct ? 1 : 0,
          },
          '.sad-mouth': {
            opacity: correct === false ? 1 : 0,
          },
          '.happy-ear': {
            transformOrigin: '50% 100%',
            animation: correct ? 'earHop 700ms ease-in-out 2' : 'none',
          },
          '.sad-ear': {
            transformOrigin: '50% 100%',
            transform: correct === false ? 'rotate(12deg)' : 'none',
          },
          '@keyframes tailWag': {
            '0%,100%': { transform: 'rotate(-8deg)' },
            '50%': { transform: 'rotate(12deg)' },
          },
          '@keyframes tailWagReverse': {
            '0%,100%': { transform: 'rotate(8deg)' },
            '50%': { transform: 'rotate(-12deg)' },
          },
          '@keyframes catBreathe': {
            '0%,100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-2px)' },
          },
          '@keyframes catBlink': {
            '0%,46%,50%,100%': { transform: 'scaleY(1)' },
            '48%': { transform: 'scaleY(0.08)' },
          },
          '@keyframes earHop': {
            '0%,100%': { transform: 'rotate(0deg)' },
            '50%': { transform: 'rotate(-8deg)' },
          },
          '@keyframes tabbyGroom': {
            '0%,14%,86%,100%': { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
            '30%,70%': { transform: 'translate(-10px, -27px) rotate(-18deg)', opacity: 1 },
          },
          '@keyframes siameseGroom': {
            '0%,14%,86%,100%': { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
            '30%,70%': { transform: 'translate(10px, -27px) rotate(18deg)', opacity: 1 },
          },
          '@keyframes tabbyLayDown': {
            '0%,14%,86%,100%': { transform: 'translateY(0) rotate(0deg)' },
            '35%,65%': { transform: 'translateY(20px) rotate(-12deg) scaleY(.82)' },
          },
          '@keyframes siameseLayDown': {
            '0%,14%,86%,100%': { transform: 'translateY(0) rotate(0deg)' },
            '35%,65%': { transform: 'translateY(20px) rotate(12deg) scaleY(.82)' },
          },
          '@keyframes catJump': {
            '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
            '38%': { transform: 'translateY(-18px) rotate(-3deg)' },
            '68%': { transform: 'translateY(-12px) rotate(3deg)' },
          },
          '@keyframes catCry': {
            '0%,100%': { transform: 'translateY(0)', opacity: 0.35 },
            '50%': { transform: 'translateY(8px)', opacity: 0.9 },
          },
          '@keyframes catCryHead': {
            '0%,100%': { transform: 'rotate(0deg) translateY(0)' },
            '50%': { transform: 'rotate(-2deg) translateY(2px)' },
          },
          '@media (prefers-reduced-motion: reduce)': {
            '.tabby-tail,.siamese-tail,.cat-body,.cat-eye,.happy-ear,.tabby-groom-paw,.siamese-groom-paw,.tabby-head,.siamese-head,.tabby-tears,.siamese-tears': {
              animation: 'none',
            },
          },
        }}
      >
        <svg
          className={`cat-svg ${idleState}-idle${reaction ? ` ${reaction}-reaction` : ''}`}
          data-idle-state={idleState}
          data-reaction-state={reaction ?? 'none'}
          viewBox="0 0 200 100"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Animated brown tabby and snowshoe Siamese cats"
        >
          <style>{`
            .happy-mouth,.sad-mouth{transition:opacity 180ms ease}
          `}</style>

          {/* Brown tabby mascot */}
          <g transform="translate(8 6)">
            <g className="cat-body">
            <path
              className="tabby-tail"
              d="M52 49 C72 48 76 27 64 20"
              fill="none"
              stroke="#6f4a32"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <ellipse cx="36" cy="58" rx="24" ry="19" fill="#9a7049" />
            <g className="tabby-groom-paw" aria-hidden="true">
              <path d="M48 67 C50 57 50 51 47 44"
                fill="none" stroke="#a97b51" strokeWidth="7" strokeLinecap="round" />
              <ellipse cx="47" cy="42" rx="6" ry="4" fill="#a97b51" />
            </g>
            <g className="tabby-head">
            <ellipse cx="36" cy="34" rx="25" ry="22" fill="#a97b51" />
            <path d="M17 18 L20 2 L31 17 Z" fill="#7a5538" />
            <path d="M53 17 L50 2 L40 17 Z" fill="#7a5538" />
            <path d="M17 18 L21 8 L27 18 Z" fill="#dba8a0" />
            <path d="M52 17 L49 8 L43 18 Z" fill="#dba8a0" />
            <path d="M36 13 L31 31 M36 13 L42 31 M27 20 L36 27 L46 20"
              fill="none" stroke="#59402f" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse className="cat-eye" cx="27" cy="33" rx="4" ry="6" fill="#6dce73" />
            <ellipse className="cat-eye" cx="45" cy="33" rx="4" ry="6" fill="#6dce73" />
            <circle cx="27" cy="34" r="1.5" fill="#172218" />
            <circle cx="45" cy="34" r="1.5" fill="#172218" />
            <path d="M36 38 L31 43 L36 45 L41 43 Z" fill="#d7a0a0" />
            <path className="happy-mouth" d="M36 45 Q30 50 27 46 M36 45 Q42 50 45 46"
              fill="none" stroke="#4a3024" strokeWidth="1.8" strokeLinecap="round" />
            <path className="sad-mouth" d="M36 48 Q30 44 27 47 M36 48 Q42 44 45 47"
              fill="none" stroke="#4a3024" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M17 42 L5 40 M17 46 L4 48 M55 42 L67 40 M55 46 L68 48"
              fill="none" stroke="#514134" strokeWidth="1" />
            </g>
            <g className="tabby-tears" aria-hidden="true">
              <path d="M25 42 C22 47 23 51 27 52 C31 51 31 47 27 43 Z" fill="#63bfe8" />
              <path d="M47 42 C44 47 45 51 49 52 C53 51 53 47 49 43 Z" fill="#63bfe8" />
            </g>
            </g>
          </g>

          {/* White and grey snowshoe Siamese mascot */}
          <g transform="translate(112 6)">
            <g className="cat-body">
            <path
              className="siamese-tail"
              d="M8 51 C-10 48 -16 31 -7 22"
              fill="none"
              stroke="#5d5d62"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <ellipse cx="36" cy="58" rx="24" ry="19" fill="#bfc0c4" />
            <g className="siamese-groom-paw" aria-hidden="true">
              <path d="M24 67 C22 57 22 51 25 44"
                fill="none" stroke="#f4f2ea" strokeWidth="7" strokeLinecap="round" />
              <ellipse cx="25" cy="42" rx="6" ry="4" fill="#f4f2ea" />
            </g>
            <g className="siamese-head">
            <ellipse cx="36" cy="34" rx="25" ry="22" fill="#f4f2ea" />
            <path d="M17 18 L20 2 L31 17 Z" fill="#73747a" />
            <path d="M53 17 L50 2 L40 17 Z" fill="#73747a" />
            <path d="M17 18 L21 8 L27 18 Z" fill="#c5a0aa" />
            <path d="M52 17 L49 8 L43 18 Z" fill="#c5a0aa" />
            <path d="M15 27 Q36 10 57 27 Q50 45 36 47 Q22 45 15 27 Z" fill="#77787f" opacity=".9" />
            <ellipse className="cat-eye" cx="27" cy="34" rx="4" ry="6" fill="#63bfe8" />
            <ellipse className="cat-eye" cx="45" cy="34" rx="4" ry="6" fill="#63bfe8" />
            <circle cx="27" cy="34" r="1.5" fill="#26384e" />
            <circle cx="45" cy="34" r="1.5" fill="#26384e" />
            <path d="M36 39 L31 43 L36 46 L41 43 Z" fill="#d6a0a4" />
            <path className="happy-mouth" d="M36 46 Q30 51 27 47 M36 46 Q42 51 45 47"
              fill="none" stroke="#4a4548" strokeWidth="1.8" strokeLinecap="round" />
            <path className="sad-mouth" d="M36 49 Q30 45 27 48 M36 49 Q42 45 45 48"
              fill="none" stroke="#4a4548" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="36" cy="58" rx="8" ry="12" fill="#f3f1eb" />
            <path d="M17 42 L5 40 M17 46 L4 48 M55 42 L67 40 M55 46 L68 48"
              fill="none" stroke="#65656a" strokeWidth="1" />
            </g>
            <g className="siamese-tears" aria-hidden="true">
              <path d="M25 42 C22 47 23 51 27 52 C31 51 31 47 27 43 Z" fill="#63bfe8" />
              <path d="M47 42 C44 47 45 51 49 52 C53 51 53 47 49 43 Z" fill="#63bfe8" />
            </g>
            </g>
          </g>
        </svg>
      </Box>
      <Typography variant={compact ? 'caption' : 'subtitle2'} sx={{ mt: 0.5, fontWeight: 800 }}>
        {message}
      </Typography>
    </Box>
  )
}
