const menu = document.querySelector('#mobile-menu')
const menuLinks = document.querySelector('.navbar__menu')
const navLogo = document.querySelector('#navbar__logo')

//Display Mobile Menu

const mobileMenu = () => {
    menu.classList.toggle('is-active')
    menuLinks.classList.toggle('active')
}

menu.addEventListener('click', mobileMenu)


const highlightMenu = () => {
    const element = document.querySelector('.highlight')
    const homeMenu = document.querySelector('#home-page')
    const aboutMenu = document.querySelector('#about-page')
    const galleryMenu = document.querySelector('#gallery-page')

    let scrollPos = window.scrollY
    console.log(scrollPos)

    //add 'highlight' class to menu itmes
    if(window.innerWidth > 960 && scrollPos < 600) {
        homeMenu.classList.add('highlight')
        aboutMenu.classList.remove('highlight')
        return
    }

    //for About me highlight/underline
    else if (window.innerWidth > 960 && scrollPos < 1400){
        aboutMenu.classList.add('highlight')
        homeMenu.classList.remove('highlight')
        galleryMenu.classList.remove('highlight')

        return
    }


    //for gallery
    else if (window.innerWidth > 960 && scrollPos < 2345) {
        aboutMenu.classList.remove('highlight')
        galleryMenu.classList.add('highlight')
    }

    if((element && window.innerWidth < 960 && scrollPos < 600) || element){
        element.classList.remove('highlight')
    }
}

window.addEventListener('scroll', highlightMenu)

//close menu mobile whne user clicking on a menu items
const hideMobileMenu = () => {
    const menuBars = document.querySelector('.is-active')
    if(window.innerWidth <= 960 && menuBars) {
        menu.classList.toggle('is-active')
        menuLinks.classList.remove('active')
    }
}

menuLinks.addEventListener('click', hideMobileMenu)
navLogo.addEventListener('click', hideMobileMenu)

const infoBtn = document.getElementById("infoBtn");
const popup = document.getElementById("popup");
const closeBtn = document.querySelector(".close");

infoBtn.addEventListener("click", () => {
  popup.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});
// ข้อมูลรายชื่อเพลง (Playlist) ของแต่ละอัลบั้ม
// ข้อมูลรายชื่อเพลง (Playlist) ของแต่ละอัลบั้ม พร้อมลิงก์
const albumData = {
    'ssep': {
        title: 'The Slim Shady EP',
        img: 'Eminem_-_The_Slim_Shady_EP_CD_cover.jpg',
        songs: [
            { name: 'Intro', url: 'https://youtu.be/hlFOLS7vKaQ?si=VpN7aTJbmHvVAfVB' },
            { name: 'Low Down, Dirty', url: 'https://youtu.be/P_T1_nw77Q4?si=jtWh4NkBlOY4A-Eo' },
            { name: 'If I Had', url: 'https://youtu.be/C2Mp48ccAqg?si=Cx3P3ULHiYfZ9yPc' },
            { name: 'Just Don\'t Give A F**k', url: 'https://youtu.be/cC33gH6RE5k?si=SvzRGgDI94MTunJL' },
            { name: 'Just the Two of Us', url: 'https://youtu.be/f3XOH8JUTLc?si=oi1PJdHt4DP3eEZi' }
        ]
    },
    'mmlp': {
        title: 'The Marshall Mathers LP',
        img: 'The_Marshall_Mathers_LP_second_cover.jpg',
        songs: [
            { name: 'The Real Slim Shady', url: 'https://youtu.be/eJO5HU_7_1w?si=0nPFR3Rny5rplqDC' }, /* ตัวอย่างลิงก์จริง */
            { name: 'Stan', url: 'https://youtu.be/gOMhN-hfMtY?si=yJ4g6hiCfijA5mnF' }, /* ตัวอย่างลิงก์จริง */
            { name: 'The Way I Am', url: 'https://youtu.be/m8E3Dh-gfhM?si=I_hYQ0fgE7x5q2by' },
            { name: 'Kill You', url: 'https://youtu.be/D1I1x2pYMK0?si=5ijTYm98ESQS7dy4' },
            { name: 'Marshall Mathers', url: 'https://youtu.be/XGSrs0QIUAc?si=qRfjSFd_qdo3E_hM' }
        ]
    },
    'tes': {
        title: 'The Eminem Show',
        img: '0x1900-000000-80-0-0.jpg',
        songs: [
            { name: 'Without Me', url: 'https://youtu.be/YVkUvmDQ3HY?si=kMu6mF4IHooPGiVe' },
            { name: 'Cleanin Out My Closet', url: 'https://youtu.be/RQ9_TKayu9s?si=Hc52Zbfn8pw_416A' },
            { name: 'Sing for the Moment', url: 'https://youtu.be/D4hAVemuQXY?si=eTpCqqmTPp80RFrD' },
            { name: 'Till I Collapse', url: 'https://youtu.be/Pi3_Zs-oRUo?si=wj9Nwqd1Gds8oGFA' },
            { name: 'Say Goodbye Hollywood', url: 'https://youtu.be/PKvqIFTCVYw?si=K0Mao2-DSKA0pnZJ' }
        ]
    },
    'recovery': {
        title: 'Recovery',
        img: 'Recovery_Album_Cover.jpg',
        songs: [
            { name: 'Not Afraid', url: 'https://youtu.be/j5-yKhDd64s?si=_Od-cuWjCIMps-G_' },
            { name: 'Love the Way You Lie', url: 'https://youtu.be/uelHwf8o7_U?si=RkJae3efM80CU1yp' },
            { name: 'No Love', url: 'https://youtu.be/KV2ssT8lzj8?si=8DiljEbkknRVqaOL' },
            { name: 'Space Bound', url: 'https://youtu.be/JByDbPn6A1o?si=4LSw-83DJoAbsv0K' },
            { name: 'Going Through Changes', url: 'https://youtu.be/T6T_94qjp5g?si=eG1te_JfRAnoVv0K' }
        ]
    }

};

const albumPopup = document.getElementById('album-popup');

// ฟังก์ชันเปิด Popup อัลบั้ม
// ฟังก์ชันเปิด Popup อัลบั้ม
function openAlbumPopup(albumKey) {
    const data = albumData[albumKey];
    
    // ใส่ข้อมูลชื่อและรูปภาพ
    document.getElementById('popup-album-title').innerText = data.title;
    document.getElementById('popup-album-img').src = data.img;
    
    // ใส่รายชื่อเพลง
    const songList = document.getElementById('song-list');
    songList.innerHTML = ''; // ล้างรายชื่อเพลงเก่าออกก่อน
    
    data.songs.forEach((song, index) => {
        const li = document.createElement('li');
        
        // สร้างลิงก์ครอบชื่อเพลง target="_blank" คือการให้เปิดแท็บใหม่
        li.innerHTML = `
            <a href="${song.url}" target="_blank" style="color: inherit; text-decoration: none; display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <span>${index + 1}. ${song.name}</span>
                <i class="fab fa-youtube" style="color: #ff0000; font-size: 1.2rem; transition: 0.3s;"></i>
            </a>
        `;
        
        songList.appendChild(li);
    });
    
    // แสดง Popup
    albumPopup.style.display = 'flex';
}

// คลิกพื้นที่ว่างข้างนอก Popup เพื่อปิด
window.addEventListener('click', (e) => {
    if (e.target === albumPopup) {
        closeAlbumPopup();
    }
});

// Scroll Animation (Fade-in effect)
const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
    faders.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add('show');
        }
    });
});

function closeAlbumPopup() {
    if (albumPopup) {
        albumPopup.style.display = 'none';
    }
}

// ฟังก์ชันปิด Popup How to Use
function closeHowToPopup() {
    if (howToPopup) {
        howToPopup.style.display = 'none';
    }
}

// คลิกพื้นที่ว่างข้างนอก Popup เพื่อปิด (ครอบคลุมทุก Popup)
window.addEventListener('click', (e) => {
    if (e.target === albumPopup) closeAlbumPopup();
    if (e.target === howToPopup) closeHowToPopup();
    if (e.target === document.getElementById('popup')) {
        document.getElementById('popup').style.display = 'none';
    }
});

// --- How to Use Popup Logic ---
const howToBtn = document.getElementById('howToBtn');
const howToPopup = document.getElementById('howToPopup');
const closeHowToBtn = document.querySelector('.close-howto');

// กดปุ่ม ? เพื่อเปิด
howToBtn.addEventListener('click', () => {
    howToPopup.style.display = 'flex';
});

// กดกากบาทเพื่อปิด
closeHowToBtn.addEventListener('click', () => {
    howToPopup.style.display = 'none';
});

// กดพื้นที่สีดำรอบๆ เพื่อปิด
window.addEventListener('click', (e) => {
    if (e.target === howToPopup) {
        howToPopup.style.display = 'none';
    }
});