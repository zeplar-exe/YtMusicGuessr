import gameOverlayHtml from './html/gameOverlay.html'
import openButtonHtml from './html/openButton.html'
import openButtonImage from './images/openButton.png'

(function() {
    'use strict';

    window.trustedTypes.createPolicy('default', {createHTML: (string, sink) => string})

    function log(msg) {
        const prefix = "YTMG: "

        console.log(`${prefix}${msg}`)
    }

    log("Booting YT Music Guessr")

    const ytToolbar = document.querySelectorAll(".center-content.style-scope.ytmusic-nav-bar")[0]

    log("Found toolbar, inserting open button")

    const openButtonContainer = document.createElement('div');
    openButtonContainer.innerHTML = openButtonHtml

    ytToolbar.appendChild(openButtonContainer)

    const openButtonElement = document.getElementById("ytmg-open")

    openButtonElement.onclick = function() {
        window.scrollTo(0, document.body.scrollHeight);

        let playButtons = document.querySelectorAll("ytmusic-playlist-shelf-renderer ytmusic-play-button-renderer")
        console.log(playButtons.length)

        playButtons[Math.floor(Math.random() * playButtons.length)].click()
    }
})();