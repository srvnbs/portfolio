import { motion, useReducedMotion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './Layout';
import profileImage from '../assets/profile.jpg';
// The same shot with the lights down, for dark mode (lines up pixel for pixel with profile.jpg)
import profileImageDark from '../assets/profile-dark.jpg';

type ProfilePhotoProps = Omit<React.ComponentProps<typeof motion.div>, 'children'> & {
  /** Alt text; leave empty where a name beside the photo already says who it is */
  alt?: string;
};

/**
 * The round profile photo, lit or lights-down with the theme. The home hero and the
 * NameTag avatar share one layoutId, so moving between Home and another page shrinks
 * the big photo into the corner (and grows it back). Skipped under reduced motion.
 */
export function ProfilePhoto({ alt = '', className, style, ...rest }: ProfilePhotoProps) {
  const { darkMode } = useTheme();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      {...rest}
      layoutId={reduceMotion ? undefined : 'profile-photo'}
      transition={{ type: 'spring', stiffness: 260, damping: 32 }}
      data-lights={darkMode ? 'off' : 'on'}
      className={`profile-photo relative overflow-hidden select-none ${className ?? ''}`}
      // Radius as a style value, not a class, so Framer keeps it round mid-morph
      style={{ ...style, borderRadius: '50%' }}
    >
      {/* Lights down for dark mode: the dark shot sits underneath and the lit one
          hides on top (globals.css, .profile-photo). They line up exactly, so the
          theme toggle's circle reveal reads as the room dimming, not a new photo. */}
      <ImageWithFallback
        src={profileImageDark}
        alt={darkMode ? alt : ''}
        aria-hidden={!darkMode || !alt || undefined}
        className="profile-photo-dark absolute inset-0 w-full h-full object-cover object-center"
        draggable={false}
      />
      <ImageWithFallback
        src={profileImage}
        alt={darkMode ? '' : alt}
        aria-hidden={darkMode || !alt || undefined}
        className="profile-photo-lit absolute inset-0 w-full h-full object-cover object-center"
        draggable={false}
      />
    </motion.div>
  );
}
