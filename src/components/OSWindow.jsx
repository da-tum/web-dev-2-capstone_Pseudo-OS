import React, { useState, useRef, useEffect } from 'react';
import { X, Minus, Square } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OSWindow = ({ title, children, width = '600px', height = '400px' }) => {
  const navigate = useNavigate();
  const windowRef = useRef(null);
  const [position, setPosition] = useState({ x: 80, y: 40 });
  const [isDragging, setIsDragging] = useState(false);
  const [rel, setRel] = useState({ x: 0, y: 0 });

  useEffect(function() {
    function handleMouseMove(e) {
      if (!isDragging) return;
      setPosition({ x: e.pageX - rel.x, y: e.pageY - rel.y });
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
    if (e.button !== 0) return;
    var pos = windowRef.current.getBoundingClientRect();
    setRel({ x: e.pageX - pos.left, y: e.pageY - pos.top });
    setIsDragging(true);
    e.stopPropagation();
  }

  return (
    <div
      ref={windowRef}
      className="window animate-fade-in"
      style={{ left: position.x + 'px', top: position.y + 'px', width: width, height: height, position: 'absolute' }}
    >
      <div className="window-header" onMouseDown={onMouseDown}>
        <div className="window-controls">
          <button className="control-btn close" onClick={function() { navigate('/desktop'); }}><X size={8} color="white" /></button>
          <button className="control-btn minimize"><Minus size={8} color="white" /></button>
          <button className="control-btn maximize"><Square size={8} color="white" /></button>
        </div>
        <span style={{ fontSize: '13px', fontWeight: '500', opacity: 0.8 }}>{title}</span>
        <div style={{ width: '52px' }}></div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  );
};

export default OSWindow;
