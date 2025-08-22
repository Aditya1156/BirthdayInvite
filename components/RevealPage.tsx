import React from 'react';
import { motion, Variants } from 'framer-motion';
import Confetti from './shared/Confetti';

// Interface for props
interface RevealPageProps {
  name: string;
  onReset: () => void;
}

// SVG Icon components for better visual separation of details
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// Animation variants for Framer Motion
const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'backOut',
      when: 'beforeChildren',
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};


const RevealPage: React.FC<RevealPageProps> = ({ name, onReset }) => {
  const partyDetails = {
    date: 'Friday, August 22, 2025',
    time: '7:00 PM onwards',
    location: "Singh's Punjabi Dhaba, 3rd Floor, Sugura Arcade, Gopala Gowda Road, Shivamogga, Karnataka",
  };

  const shareInvitation = async () => {
    // Construct a clean URL to the app's entry point.
    const shareableUrl = `${window.location.origin}${window.location.pathname}`;

    const shareData = {
      title: "You HAVE to see this birthday invite!",
      // This text is generic, making it perfect for sharing so others can go through the prank flow themselves.
      text: "Check out this hilarious birthday invitation! You have to go through the steps. 😂",
      url: shareableUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback for browsers that don't support the Web Share API
        await navigator.clipboard.writeText(shareableUrl);
        alert("Sharing not supported, but the invite link has been copied to your clipboard!");
      }
    } catch (err) {
      // Don't show an error if the user simply cancels the share action
      if (err instanceof Error && err.name === 'AbortError') {
        console.log('Share was cancelled.');
      } else {
        console.error('Error sharing:', err);
        alert("Oops, couldn't share the invite. Please copy the link from your address bar.");
      }
    }
  };


  return (
    <>
      <Confetti />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-lg mx-auto bg-white/30 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 text-center text-gray-800 border border-white/20"
      >
        <motion.div variants={itemVariants} className="text-5xl mb-4">
          🥹
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-2xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg"
        >
          Arey yaar! Mazak tha!
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg text-white/90 mb-6 drop-shadow-lg"
        >
          Tumhare bina ye birthday kaisa, <span className="font-bold capitalize">{name || 'dost'}</span>?
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="my-6 rounded-2xl shadow-lg overflow-hidden mx-auto aspect-video"
        >
          <video
            src="https://assets.mixkit.co/videos/preview/mixkit-colored-balloons-in-a-birthday-party-4242-large.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            aria-label="An animated party background with colorful balloons."
          />
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white/20 rounded-xl p-4 text-left my-6 space-y-4">
          <div className="flex items-start space-x-3">
            <CalendarIcon />
            <div>
              <p className="font-bold text-md text-purple-900">Date</p>
              <p className="font-normal text-gray-800">{partyDetails.date}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <ClockIcon />
            <div>
              <p className="font-bold text-md text-purple-900">Time</p>
              <p className="font-normal text-gray-800">{partyDetails.time}</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <LocationIcon />
            <div>
              <p className="font-bold text-md text-purple-900">Venue</p>
              <p className="font-normal text-gray-800">{partyDetails.location}</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <button
            onClick={shareInvitation}
            className="w-full mb-4 bg-green-500 text-white font-bold py-3 px-6 rounded-xl text-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-green-300"
          >
            Share Invitation
          </button>
        </motion.div>

        <motion.div variants={itemVariants}>
          <button
            onClick={onReset}
            className="w-full bg-white/50 text-gray-800 font-bold py-2 px-6 rounded-xl text-md transform hover:scale-105 transition-transform duration-300 ease-in-out"
          >
            Create Another Prank
          </button>
        </motion.div>
      </motion.div>
    </>
  );
};

export default RevealPage;
