import React, { useState, useRef, useEffect } from 'react';
import { X, Minus, Square } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OSWindow = ({ title, children, width = '600px', height = '400px' }) => {
  const navigate = useNavigate();
  const windowRef = useRef(null);
  
  // Adaptive initial position based on screen width
  const [position, setPosition] = useState(function() {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return { x: 0, y: 40 };
    }
    return { x: 80, y: 40 };
  });

  const [isDragging, setIsDragging] = useState(false);
  const [rel, setRel] = useState({ x: 0, y: 0 });

  useEffect(function() {
    function handleMouseMove(e) {
      if (!isDragging) return;
      
      // Prevent dragging off-screen logic
      var newX = e.pageX - rel.x;
      var newY = e.pageY - rel.y;
      
      // On mobile, we might want to lock movement or constrain it
      if (window.innerWidth >= 768) {
        setPosition({ x: newX, y: newY });
      }
    }

    function handleMouseUp() {
      setIsDragging(false);
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return function() {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, rel]);

  function onMouseDown(e) {
    if (e.button !== 0 || window.innerWidth < 768) return; // Disable drag on mobile for better UX
    var pos = windowRef.current.getBoundingClientRect();
    setRel({ x: e.pageX - pos.left, y: e.pageY - pos.top });
    setIsDragging(true);
    e.stopPropagation();
  }

  return (
    <div
      ref={windowRef}
      className="window animate-fade-in"
      style={{ 
        left: position.x + 'px', 
        top: position.y + 'px', 
        width: width, 
        height: height, 
        position: 'absolute' 
      }}
    >
      <div className="window-header" onMouseDown={onMouseDown}>
        <div className="window-controls">
          <button className="control-btn close" onClick={function() { navigate('/desktop'); }}>
            <X size={window.innerWidth < 768 ? 12 : 8} color="white" />
          </button>
          <button className="control-btn minimize">
            <Minus size={window.innerWidth < 768 ? 12 : 8} color="white" />
          </button>
          <button className="control-btn maximize">
            <Square size={window.innerWidth < 768 ? 12 : 8} color="white" />
          </button>
        </div>
        <span style={{ fontSize: '13px', fontWeight: '500', opacity: 0.8 }}>{title}</span>
        <div style={{ width: window.innerWidth < 768 ? '60px' : '52px' }}></div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  );
};

export default OSWindow;
