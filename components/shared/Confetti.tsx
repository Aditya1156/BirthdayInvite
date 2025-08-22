
import React, { useEffect, useState } from 'react';

const ConfettiPiece: React.FC<{ id: number }> = ({ id }) => {
  const colors = ['bg-yellow-300', 'bg-pink-500', 'bg-blue-400', 'bg-purple-500', 'bg-green-400'];
  const size = Math.random() * 12 + 6;
  const initialX = Math.random() * 100;
  const initialY = -20;
  const fallDuration = Math.random() * 3 + 2;
  const swayDuration = Math.random() * 4 + 2;
  const delay = Math.random() * 2;
  const color = colors[Math.floor(Math.random() * colors.length)];

  const styles: React.CSSProperties = {
    width: `${size}px`,
    height: `${size}px`,
    left: `${initialX}vw`,
    top: `${initialY}px`,
    position: 'absolute',
    animation: `confetti-fall ${fallDuration}s linear ${delay}s forwards, confetti-sway ${swayDuration}s ease-in-out ${delay}s infinite`,
  };

  return <div style={styles} className={`${color} rounded-full`}></div>;
};


const Confetti: React.FC = () => {
    const [pieces, setPieces] = useState<number[]>([]);

    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.type = "text/css";
        styleSheet.innerText = `
            @keyframes confetti-fall {
                0% { transform: translateY(0); opacity: 1; }
                100% { transform: translateY(100vh); opacity: 0; }
            }
            @keyframes confetti-sway {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(${Math.random() * 100 - 50}px); }
            }
        `;
        document.head.appendChild(styleSheet);

        const newPieces = Array.from({ length: 100 }, (_, i) => i);
        setPieces(newPieces);

        return () => {
            document.head.removeChild(styleSheet);
        };
    }, []);

    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-50">
            {pieces.map(id => <ConfettiPiece key={id} id={id} />)}
        </div>
    );
};

export default Confetti;
