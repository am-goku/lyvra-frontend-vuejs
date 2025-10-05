import { MotionVariants } from "@vueuse/motion";

export const motionPresets: Record<string, MotionVariants<any>> = {
  fadeUp: {
    initial: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0, transition: { duration: 500, easing: 'easeOut' } }
  },
  fadeIn: {
    initial: { opacity: 0 },
    enter: { opacity: 1, transition: { duration: 400 } }
  }
}
