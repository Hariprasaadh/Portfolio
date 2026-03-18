import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = () => {
  const [textIndex, setTextIndex] = useState(0);
  const texts = [
    "INITIALIZING NEURAL CORES...",
    "LOADING ML MODELS...",
    "ESTABLISHING SECURE CONNECTION...",
    "WELCOME TO PORTFOLIO"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <StyledWrapper>
      <div className="core-container">
        {/* Orbital Rings */}
        <motion.div 
          className="ring ring1"
          animate={{ rotateX: 360, rotateY: 180, rotateZ: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="ring ring2"
          animate={{ rotateX: -180, rotateY: 360, rotateZ: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="ring ring3"
          animate={{ rotateX: 360, rotateY: -360, rotateZ: 180 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Central Core */}
        <motion.div 
          className="core"
          animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      
      <div className="text-container">
        <AnimatePresence mode='wait'>
          <motion.div
            key={textIndex}
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.3 }}
            className="loading-text"
          >
            {texts[textIndex]}
          </motion.div>
        </AnimatePresence>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background-color: #0c0014;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  overflow: hidden;

  .core-container {
    width: 250px;
    height: 250px;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    transform-style: preserve-3d;
    perspective: 1000px;
  }

  .ring {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 3px solid transparent;
  }

  .ring1 {
    border-top: 3px solid #FF007F;
    border-right: 3px solid #FF007F;
    box-shadow: 0 0 20px rgba(255, 0, 127, 0.5), inset 0 0 20px rgba(255, 0, 127, 0.5);
  }

  .ring2 {
    width: 80%;
    height: 80%;
    border-bottom: 3px solid #7000FF;
    border-left: 3px solid #7000FF;
    box-shadow: 0 0 20px rgba(112, 0, 255, 0.5), inset 0 0 20px rgba(112, 0, 255, 0.5);
  }

  .ring3 {
    width: 60%;
    height: 60%;
    border-top: 3px solid #00E5FF;
    border-left: 3px solid #00E5FF;
    box-shadow: 0 0 20px rgba(0, 229, 255, 0.5), inset 0 0 20px rgba(0, 229, 255, 0.5);
  }

  .core {
    width: 40px;
    height: 40px;
    background: #ffffff;
    border-radius: 50%;
    box-shadow: 0 0 30px 15px rgba(255, 255, 255, 0.8), 0 0 60px 30px rgba(0, 229, 255, 0.6);
  }

  .text-container {
    margin-top: 60px;
    height: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .loading-text {
    font-family: 'Courier New', Courier, monospace;
    background: linear-gradient(90deg, #FF007F, #00E5FF);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-size: 1.4rem;
    letter-spacing: 5px;
    font-weight: 800;
    text-shadow: 0 0 30px rgba(255, 0, 127, 0.4);
    
    @media (max-width: 768px) {
      font-size: 1rem;
      letter-spacing: 2px;
    }
  }
`;

export default Loader;
