import React, { useState } from 'react';
import OSWindow from '../components/OSWindow';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');

  function handleNumber(num) {
    if (display === '0') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  }

  function handleOperator(op) {
    setFormula(display + ' ' + op + ' ');
    setDisplay('0');
  }

  function calculate() {
    try {
      var fullExpression = formula + display;
      var result = eval(fullExpression);
      setDisplay(String(result));
      setFormula('');
    } catch (e) {
      setDisplay('Error');
    }
  }

  function clear() {
    setDisplay('0');
    setFormula('');
  }

  var buttons = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', 'C', '=', '+'];
  var operatorBtns = ['+', '-', '*', '/', '='];

  return (
    <OSWindow title="Calculator" width="clamp(300px, 95vw, 640px)" height="clamp(350px, 80vh, 420px)">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ background: 'rgba(0,0,0,0.1)', padding: '20px', borderRadius: '12px', marginBottom: '20px', textAlign: 'right' }}>
          <div style={{ fontSize: '12px', opacity: 0.5, height: '18px' }}>{formula}</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{display}</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', flex: 1 }}>
          {buttons.map(function(btn) {
            return (
              <button
                key={btn}
                onClick={function() {
                  if (btn === 'C') clear();
                  else if (btn === '=') calculate();
                  else if (operatorBtns.indexOf(btn) !== -1) handleOperator(btn);
                  else handleNumber(btn);
                }}
                style={{ border: 'none', borderRadius: '10px', background: operatorBtns.indexOf(btn) !== -1 ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)', color: operatorBtns.indexOf(btn) !== -1 ? 'white' : 'inherit', fontSize: '18px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'opacity 0.2s' }}
                onMouseOver={function(e) { e.currentTarget.style.opacity = '0.75'; }}
                onMouseOut={function(e) { e.currentTarget.style.opacity = '1'; }}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </div>
    </OSWindow>
  );
};

export default Calculator;
