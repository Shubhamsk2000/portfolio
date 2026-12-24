import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin)

/** Fired on window when the opening screen starts to open. */
export const INTRO_REVEAL = 'intro-reveal'

export { gsap, ScrollTrigger, SplitText, useGSAP }
