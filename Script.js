console.log("Welcome to VibOn");

// Initialize variables
let songIndex = 0;
let audioElement = new Audio('Tum Hi Ho - Aashiqui 2.mp3');
let masterplay = document.getElementById('masterplay');
let myprogressBar = document.getElementById('myprogressBar');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let songItemPlays = Array.from(document.getElementsByClassName('songItemplay'));

let songs = [
    { SongName: "Tum hi ho", filePath: "Tum Hi Ho - Aashiqui 2.mp3", coverPath: "tum hi ho.jpg" },
    { SongName: "O'Meri-Laila", filePath: "O'Meri-Laila-Atif-Aslam.mp3", coverPath: "o meri.jfif" },
    { SongName: "O-Saathi", filePath: "O-Saathi-Atif-Aslam-Baaghi-2.mp3", coverPath: "O-Saathi.jpg" },
    { SongName: "Toota-Jo-Kabhi-Taara", filePath: "Toota-Jo-Kabhi-Taara-A-Flying-Jatt.mp3", coverPath: "tuta jo.jfif" },
    { SongName: "Rang-Jo-Lagyoo", filePath: "Rang-Jo-Lagyo-Atif-Aslam-Shreya-Ghoshal.mp3", coverPath: "rang jo.jfif" },
    { SongName: "Hasi", filePath: "Hasi (Female Version) - shreta ghoshal.mp3", coverPath: "hasii.jfif" },
    { SongName: "Who Rules The World", filePath: "the royal song.mpeg", coverPath: "royals.jfif" }
];

// Set song image and name, also assign unique id to each play icon
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songname")[0].innerText = songs[i].SongName;
    element.getElementsByClassName("songItemplay")[0].id = i;
});

// Play/Pause main button
masterplay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-circle-pause');
        updatePlayIcon(songIndex);
    } else {
        audioElement.pause();
        masterplay.classList.remove('fa-circle-pause');
        masterplay.classList.add('fa-circle-play');
        resetAllPlayIcons();
    }
});

// Progress bar update
audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myprogressBar.value = progress;
});

// Seek from progress bar
myprogressBar.addEventListener('change', () => {
    audioElement.currentTime = myprogressBar.value * audioElement.duration / 100;
});

// Reset all play icons
const resetAllPlayIcons = () => {
    songItemPlays.forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    });
};

// Set current song's play icon
const updatePlayIcon = (index) => {
    resetAllPlayIcons();
    const playButton = document.getElementById(index);
    if (playButton) {
        playButton.classList.remove('fa-circle-play');
        playButton.classList.add('fa-circle-pause');
    }
};

// Handle individual play buttons
songItemPlays.forEach((element, index) => {
    element.addEventListener('click', (e) => {
        let clickedIndex = parseInt(e.target.id);
        if (songIndex === clickedIndex && !audioElement.paused) {
            audioElement.pause();
            masterplay.classList.remove('fa-circle-pause');
            masterplay.classList.add('fa-circle-play');
            resetAllPlayIcons();
        } else {
            songIndex = clickedIndex;
            audioElement.src = songs[songIndex].filePath;
            audioElement.currentTime = 0;
            audioElement.play();
            masterplay.classList.remove('fa-circle-play');
            masterplay.classList.add('fa-circle-pause');
            updatePlayIcon(songIndex);
        }
    });
});

// Next button
document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
    updatePlayIcon(songIndex);
});

// Previous button
document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
    updatePlayIcon(songIndex);
});

// Autoplay next when song ends
audioElement.addEventListener('ended', () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-circle-pause');
    updatePlayIcon(songIndex);
});
