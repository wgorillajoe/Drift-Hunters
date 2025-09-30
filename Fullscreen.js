document.addEventListener('DOMContentLoaded', () => {
    const fullscreenTarget = document.getElementById('fullscreen-target');
    const fullscreenToggleButton = document.getElementById('fullscreen-toggle-button');

    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            // If not in fullscreen, request fullscreen for the target element
            if (fullscreenTarget.requestFullscreen) {
                fullscreenTarget.requestFullscreen();
            } else if (fullscreenTarget.webkitRequestFullscreen) { /* Safari */
                fullscreenTarget.webkitRequestFullscreen();
            } else if (fullscreenTarget.msRequestFullscreen) { /* IE11 */
                fullscreenTarget.msRequestFullscreen();
            }
        } else {
            // If in fullscreen, exit fullscreen
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) { /* Safari */
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) { /* IE11 */
                document.msExitFullscreen();
            }
        }
    }

    fullscreenToggleButton.addEventListener('click', toggleFullscreen);

    // Optional: Listen for fullscreen change events to update UI or state
    document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement) {
            console.log('Entered fullscreen mode.');
            fullscreenToggleButton.textContent = 'Exit Fullscreen';
        } else {
            console.log('Exited fullscreen mode.');
            fullscreenToggleButton.textContent = 'Toggle Fullscreen';
        }
    });
});