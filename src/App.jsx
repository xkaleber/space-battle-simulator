import { useState } from 'react';

import './App.css';

function App({minDamage = 0, maxDamage = 50}) {
  const initialHealth = 100;
  const initialGameStatus = 'In Progress';

  const [playerHealth, setPlayerHealth] = useState(initialHealth);
  const [enemyHealth, setEnemyHealth] = useState(initialHealth);
  const [gameStatus, setGameStatus] = useState(initialGameStatus);

  function handleAttack () {
    const playerAttack = Math.floor(Math.random() * (maxDamage - minDamage + 1)) + minDamage;
    const enemyAttack = Math.floor(Math.random() * (maxDamage - minDamage + 1)) + minDamage;

    const newPlayerHealth = Math.max(playerHealth - enemyAttack, 0);
    const newEnemyHealth = Math.max(enemyHealth - playerAttack, 0);

    setPlayerHealth(newPlayerHealth);
    setEnemyHealth(newEnemyHealth);

    if (newPlayerHealth === 0 && newEnemyHealth === 0) {
      setGameStatus('Draw');
    } else if (newPlayerHealth === 0) {
      setGameStatus('Lost');
    } else if (newEnemyHealth === 0) {
      setGameStatus('Won');
    }
  }

  function restartGame() {
    setPlayerHealth(initialHealth);
    setEnemyHealth(initialHealth);
    setGameStatus(initialGameStatus);
  }

  function renderGameStatus() {
    switch (gameStatus) {
      case 'Won':
        return "You Won!";
      case 'Lost':
        return "You Lost!";
      case 'Draw':
        return "It's a Draw!";
      default:
        return "Attack the enemy!";
    }
  }

  function renderHealthBar(health) {
    const healthPercentage = (health / initialHealth) * 100
    const healthBarStyle = {
      width: `${healthPercentage}%`,
      backgroundColor: healthPercentage > 50 ? 'green' : healthPercentage > 20 ? 'orange' : 'red',
      height: '20px',
      borderRadius: '5px',
      transition: 'width 0.3s ease-in-out'
    }
    return <div style={{border: '1px solid #000', width: '100%', borderRadius: '5px', marginBottom: '10px'}}>
             <div style={healthBarStyle}></div>
           </div>
  }

  return (
    <div className={"main-container"}>
      <div className={"title-container"}>
        <h1>Space Battle Simulator</h1>
        </div>

        <div className="game-container">
          <div className="player-container">
            <h2>Player</h2>
            {renderHealthBar(playerHealth)}
            <p>Health: {playerHealth}</p>
          </div>

          <div className="fire-button-container">
            {gameStatus === 'In Progress' ? 
              <button onClick={handleAttack}>Fire!</button> : 
              <button onClick={restartGame}>Restart Game</button>}
          </div>

          <div className="enemy-container">
            <h2>Enemy</h2>
            {renderHealthBar(enemyHealth)}
            <p>Health: {enemyHealth}</p>
          </div>
        </div>

      <div className={"message-container"}>
        <p>{renderGameStatus()}</p>
      </div>
    </div>
  )
}

export default App;
