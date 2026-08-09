import React, { useState } from 'react';
import { Dices, RefreshCw } from 'lucide-react';
import { ACTION_CUBE_FACES } from '../../data/digitalCards';
import { Button } from '../common/Button';

export const ActionCube = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [activeFace, setActiveFace] = useState(ACTION_CUBE_FACES[0]);
  const [isRolling, setIsRolling] = useState(false);

  const rollCube = () => {
    if (isRolling) return;
    setIsRolling(true);

    const randomIdx = Math.floor(Math.random() * ACTION_CUBE_FACES.length);
    const newFace = ACTION_CUBE_FACES[randomIdx];

    const rotations = [
      { x: 360 * 2, y: 360 * 2 },
      { x: 360 * 2, y: 360 * 2 + 180 },
      { x: 360 * 2, y: 360 * 2 - 90 },
      { x: 360 * 2, y: 360 * 2 + 90 },
      { x: 360 * 2 - 90, y: 360 * 2 },
      { x: 360 * 2 + 90, y: 360 * 2 }
    ];

    setRotation(rotations[randomIdx]);

    setTimeout(() => {
      setActiveFace(newFace);
      setIsRolling(false);
    }, 1200);
  };

  return (
    <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', background: 'var(--vanilla-light)', borderColor: 'var(--mocha-border)' }}>
      <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
        INTERACTIVE ACTION CUBE SIMULATOR
      </h3>
      <p style={{ fontSize: '0.92rem', color: 'var(--mocha-text)', marginBottom: '2rem' }}>
        Roll the custom 6-sided Action Cube to add unpredictable rules to every question round.
      </p>

      {/* 3D Cube Graphic */}
      <div className="cube-container">
        <div
          className="cube"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
          }}
        >
          <div className="cube-face cube-face-front">STORY</div>
          <div className="cube-face cube-face-back">FLIP</div>
          <div className="cube-face cube-face-right">ONE WORD</div>
          <div className="cube-face cube-face-left">BE HONEST</div>
          <div className="cube-face cube-face-top">BE OPEN</div>
          <div className="cube-face cube-face-bottom">EVERYONE</div>
        </div>
      </div>

      {/* Active Result Banner */}
      <div style={{
        marginTop: '2.5rem',
        padding: '1.2rem',
        background: 'var(--mint-subtle)',
        border: '1px solid var(--icy-mint)',
        borderRadius: 'var(--radius-md)',
        maxWidth: '450px',
        margin: '2rem auto 1.5rem auto'
      }}>
        <div style={{ fontSize: '0.8rem', color: '#3E8D77', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          CUBE LANDED ON:
        </div>
        <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--mocha-dark)', margin: '0.3rem 0' }}>
          {isRolling ? 'ROLLING...' : activeFace.name}
        </div>
        <div style={{ fontSize: '0.88rem', color: 'var(--mocha-text)' }}>
          {isRolling ? 'Wait for the cube to land...' : activeFace.desc}
        </div>
      </div>

      <Button
        onClick={rollCube}
        variant="primary"
        size="md"
        icon={isRolling ? RefreshCw : Dices}
        disabled={isRolling}
      >
        {isRolling ? 'ROLLING...' : 'ROLL ACTION CUBE'}
      </Button>
    </div>
  );
};
