// Song list (use your own music file paths)
const songs = [
    { title: "Song 1 - Sunrise", src: "songs/song1.mp3" },
    { title: "Song 2 - Ocean Waves", src: "songs/song2.mp3" },
    { title: "Song 3 - Night Sky", src: "songs/song3.mp3" }
];

let currentSong = 0;
const audio = document.getElementById("audioPlayer");
const songTitle = document.getElementById("songTitle");
const songDuration = document.getElementById("songDuration");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stopBtn = document.getElementById("stopBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const volumeSlider = document.getElementById("volume");

// Load first song
function loadSong(index) {
    audio.src = songs[index].src;
    songTitle.textContent = songs[index].title;
    audio.load();
}
loadSong(currentSong);

// Update duration display
audio.addEventListener("timeupdate", () => {
    const current = formatTime(audio.currentTime);
    const total = formatTime(audio.duration);
    songDuration.textContent = `${current} / ${total}`;
});

// Format time (mm:ss)
function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Play
playBtn.addEventListener("click", () => {
    audio.play();
});

// Pause
pauseBtn.addEventListener("click", () => {
    audio.pause();
});

// Stop
stopBtn.addEventListener("click", () => {
    audio.pause();
    audio.currentTime = 0;
});

// Next
nextBtn.addEventListener("click", () => {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
});

// Previous
prevBtn.addEventListener("click", () => {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    audio.play();
});

// Volume Control
volumeSlider.addEventListener("input", (e) => {
    audio.volume = e.target.value;
});

// Auto play next song when current ends
audio.addEventListener("ended", () => {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
});
