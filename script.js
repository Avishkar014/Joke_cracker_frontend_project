const jokeSetupEl = document.getElementById('jokeSetup');
const nextJokeButton = document.getElementById('nextJokeButton');

let isLoading = false;

const fetchJoke = async () => {
    if (isLoading) return;
    isLoading = true;
    jokeSetupEl.innerHTML = '<span class="loading-ring"></span>';
    nextJokeButton.disabled = true;

    try {
        const response = await fetch("https://apis.ccbp.in/jokes/random");
        if (!response.ok) throw new Error('Failed to fetch joke');
        
        const data = await response.json();
        jokeSetupEl.textContent = data.value;
    } catch (error) {
        console.error("Error fetching joke:", error);
        jokeSetupEl.textContent = "Failed to load";
    } finally {
        isLoading = false;
        nextJokeButton.disabled = false;
    }
};

nextJokeButton.addEventListener('click', fetchJoke);
document.addEventListener('DOMContentLoaded', fetchJoke);
