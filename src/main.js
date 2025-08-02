import gameMenuOverlayHtml from './html/gameMenuOverlay.html'
import openButtonHtml from './html/openButton.html'
import openButtonImage from './images/openButton.png'

(function () {
  'use strict';

  let songStartMinimum = 0.15
  let songStartMaximum = 0.65

  function waitForElement(selector, predicate, interval = 100) {
    return new Promise((resolve, reject) => {
      const checkText = () => {
        const element = document.querySelector(selector);
        
        if (element && predicate(element)) {
          resolve(element);
        } else {
          setTimeout(checkText, interval);
        }
      };

      checkText();
    });
  }

  window.trustedTypes.createPolicy('default', { createHTML: (string, sink) => string })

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

  log("Inserting game overlay")

  const gameOverlayContainer = document.createElement('div');
  gameOverlayContainer.style.visibility = "hidden"
  gameOverlayContainer.innerHTML = gameMenuOverlayHtml

  document.body.appendChild(gameOverlayContainer)

  const openButtonElement = document.getElementById("ytmg-open")
  const closeButtonElement = document.getElementById("ytmg-close")

  openButtonElement.onclick = function () {
    gameOverlayContainer.style.visibility = "visible"
    window.scrollTo(0, 0);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    
    let songs = Array.from(document.querySelectorAll("ytmusic-playlist-shelf-renderer ytmusic-responsive-list-item-renderer")).map(element => {
      let button = element.querySelector("ytmusic-play-button-renderer").getAttribute("aria-label")
      let title = element.querySelector(".title-column.style-scope.ytmusic-responsive-list-item-renderer").textContent.trim()
      let artist = element.querySelectorAll(".secondary-flex-columns.style-scope.ytmusic-responsive-list-item-renderer a")[0].textContent
      let album = element.querySelectorAll(".secondary-flex-columns.style-scope.ytmusic-responsive-list-item-renderer a")[1]
      if (album)
        album = album.textContent
      let thumbnail = element.querySelector("img").src
      let lengthText = element.querySelector(".fixed-columns.style-scope.ytmusic-responsive-list-item-renderer yt-formatted-string").textContent
      let seconds = parseInt(lengthText.split(":")[0]) * 60 + parseInt(lengthText.split(":")[1])

      return { button, title, artist, album, thumbnail, seconds }
    })

    function getSongButton(song) {
      return document.querySelector(`[aria-label="${song.button}"]`);
    }

    let selectedSong = songs[Math.floor(Math.random() * songs.length)]
    getSongButton(selectedSong).click()

    waitForElement(".title.style-scope.ytmusic-player-bar", element => !element.hasAttribute("is-empty")).then(titleElement => {
      let subtitle = document.querySelector(".subtitle.style-scope.ytmusic-player-bar")
      let year = subtitle.querySelectorAll("span")
      year = year[year.length - 1]
      if (isNaN(parseInt(year)))
        year = ""

      let playPauseButton = document.getElementById("play-pause-button")
      let slider = document.querySelector("#progress-bar tp-yt-paper-progress")
      let progressRect = slider.getBoundingClientRect()
      
      var mouseEvent = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        clientX: progressRect.width * Math.random() * (songStartMaximum - songStartMinimum) + songStartMinimum,
        clientY: progressRect.top + 2
      })
      slider.dispatchEvent(mouseEvent);
    })
  }

  closeButtonElement.onclick = function () {
    gameOverlayContainer.style.visibility = "hidden"
  }
})()