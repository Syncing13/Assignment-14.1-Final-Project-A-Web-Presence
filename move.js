/*
  Name: Mitchel Moss
  Assignment 7.1: Event Driven Programming
*/

// Variable to store interval ID so we can stop it later
let moveInterval = null;

/**
 * Function to start moving the meme image
 * Called when Start button is clicked
 */
function startMoving() {
  // Disable Start button
  document.getElementById("startBtn").disabled = true;
  // Enable Stop button
  document.getElementById("stopBtn").disabled = false;

  // Get meme image element
  const meme = document.getElementById("memeImage");

  // Function to move the meme to a random position
  function moveMeme() {
    // Calculate random top and left positions within window bounds
    let top = Math.random() * (window.innerHeight - meme.height);
    let left = Math.random() * (window.innerWidth - meme.width);

    // Apply new positions
    meme.style.position = "absolute";
    meme.style.top = top + "px";
    meme.style.left = left + "px";
  }

  // Call moveMeme every 500 milliseconds (half second)
  moveInterval = setInterval(moveMeme, 500);
}

/**
 * Function to stop moving the meme image
 * Called when Stop button is clicked
 */
function stopMoving() {
  // Disable Stop button
  document.getElementById("stopBtn").disabled = true;
  // Enable Start button
  document.getElementById("startBtn").disabled = false;

  // Stop the interval from running
  clearInterval(moveInterval);
}


/** Toggle background audio mute/unmute and update button text */
function toggleSound() {
  const bgSound = document.getElementById('bgSound');
  const muteBtn = document.getElementById('muteBtn');
  if (!bgSound || !muteBtn) return;
  bgSound.muted = !bgSound.muted;
  muteBtn.textContent = bgSound.muted ? '🔇 Sound Off' : '🔊 Sound On';
}
