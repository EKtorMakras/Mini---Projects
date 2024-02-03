import { dom } from './DOM.js';

//  ================ Init ================ //
document.addEventListener('DOMContentLoaded', initApp);

function initApp() { 
  loadEventListeners();
}

//  ================ Listeners ================ //
function loadEventListeners() { 
  dom.video.addEventListener('click', toggleVideoStatus);
  dom.video.addEventListener('pause', updatePlayIcon);
  dom.video.addEventListener('play', updatePlayIcon);
  dom.video.addEventListener('timeupdate', updateProgress);

  dom.play.addEventListener('click', toggleVideoStatus);
  dom.stop.addEventListener('click', stopVideo);

  dom.progress.addEventListener('change', setVideoProgress);
}


//  ================ Update ================ //
function toggleVideoStatus() {
  if(dom.video.paused) {
    dom.video.play();
  }
  else {
    dom.video.pause();
  }
}

function stopVideo() {
  dom.video.currentTime = 0;
  dom.video.pause();
}

function updatePlayIcon() {
  if(video.paused) {
    dom.play.innerHTML = `<i class="fa fa-play fa-2x"></i>`
  }
  else {
    dom.play.innerHTML = `<i class="fa fa-pause fa-2x"></i>`
  }
}

function updateProgress() {
  dom.progress.value = (dom.video.currentTime / dom.video.duration) * 100;

  // Get minutes
  let mins = Math.floor(dom.video.currentTime / 60);
  
  if(mins < 10) {
    mins = '0' + String(mins);
  }

  // Get seconds
  let secs = Math.floor(video.currentTime % 60);
  if(secs < 10) {
    secs = '0' + String(secs);
  }

  dom.timestamp.innerHTML = `${mins}:${secs}`
}

function setVideoProgress() {
  dom.video.currentTime = (+dom.progress.value * dom.video.duration) / 100;
}