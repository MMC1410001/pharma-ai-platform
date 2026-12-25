'use client'

import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

type Props = {
  end: number
  duration?: number
  prefix?: string
  suffix?: string
}

export default function AnimatedCounter({
  end,
  duration = 3,
  prefix = '',
  suffix = '',
}: Props) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })
  const [start, setStart] = useState(false)

  useEffect(() => {
    if (inView) setStart(true)
  }, [inView])

  return (
    <span ref={ref}>
      {start ? (
        <CountUp start={0} end={end} duration={duration} prefix={prefix} suffix={suffix} />
      ) : (
        `${prefix}0${suffix}`
      )}
    </span>
  )
}
