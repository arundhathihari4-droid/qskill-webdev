
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "" || password === "") {
        alert("❌ Error: All fields are required!");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("❌ Error: Please enter a valid email address!");
        return;
    }

    if (password.length < 6) {
        alert("❌ Error: Password must be at least 6 characters long!");
        return;
    }

    alert("🎉 Login Successful!");
});

const downloadBtn = document.getElementById('downloadBtn');
const spotifyUrlInput = document.getElementById('spotifyUrl');
const loader = document.getElementById('loader');
const resultContainer = document.getElementById('resultContainer');

downloadBtn.addEventListener('click', async () => {
    const songUrl = spotifyUrlInput.value.trim();

    if (songUrl === "") {
        alert("⚠️ Please paste a Spotify URL first!");
        return;
    }

    resultContainer.innerHTML = "";
    loader.classList.remove('hidden');
    const apiUrl = 'https://spotify-downloader23.p.rapidapi.com/spotify.php';
    const urlEncodedData = new URLSearchParams();
    urlEncodedData.append('url', songUrl);

    const options = {
        method: 'POST', 
        headers: {
            'content-type': 'application/x-www-form-urlencoded',
            'x-rapidapi-key': 'd5af797fe2msh7ef861b9e0173d9p190812jsn3db8e1ad54c2', // Your key
            'x-rapidapi-host': 'spotify-downloader23.p.rapidapi.com'
        },
        body: urlEncodedData 
    };

    try {
        const response = await fetch(apiUrl, options);
        const data = await response.json();

        loader.classList.add('hidden');
        console.log("New API Response:", data);

        const directDownloadLink = data.link || data.download_url || data.url || (data.data && data.data.download_url);

        if (directDownloadLink) {
            resultContainer.innerHTML = `
                <a href="${directDownloadLink}" target="_blank" class="download-link-btn" style="background:#1db954; color:white; padding:12px 24px; border-radius:6px; text-decoration:none; display:inline-block; margin-top:10px; font-weight:bold;">
                    📥 Click Here to Download MP3
                </a>
            `;
        } else {
            resultContainer.innerHTML = `
                <p style="color: red; margin-top: 10px;">Processed! Check out the structure keys:</p>
                <textarea style="width:100%; height:120px; margin-top:5px; font-family:monospace; padding:5px;" readonly>${JSON.stringify(data, null, 2)}</textarea>
            `;
        }

    } catch (error) {
        loader.classList.add('hidden');
        console.error("API Fetch Error:", error);
        alert("❌ An error occurred while fetching data from the download server.");
    }
});