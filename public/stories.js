// Typewriter effect function
function typeWriterEffect(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    // Start typing after a small delay
    setTimeout(type, 200);
}

// Render stories function
function renderStories() {
    // const storiesGrid = document.querySelector('.stories-grid');
    const featuredStory = document.querySelector('.featured-story');

    // Clear existing content
    // storiesGrid.innerHTML = "";
    featuredStory.innerHTML = "";

    // // Check if storiesData is available
    // if (typeof storiesData === 'undefined') {
    //     console.error('storiesData is not defined. Make sure stories.json is loaded.');
    //     return;
    // }

    // // Create and append story cards
    // storiesData.gridStories.forEach(story => {
    //     const card = document.createElement('div');
    //     card.className = 'story-card';

    //     const content = document.createElement('div');
    //     content.className = 'story-content';

    //     const location = document.createElement('div');
    //     location.className = 'story-location';
    //     location.textContent = story.location;

    //     const quote = document.createElement('p');
    //     quote.className = 'story-quote';

    //     content.appendChild(location);
    //     content.appendChild(quote);
    //     card.appendChild(content);
    //     storiesGrid.appendChild(card);

    //     // Animate the quote with typewriter effect
    //     typeWriterEffect(quote, `"${story.quote}"`, 50);
    // });

    // Create featured story
    const featuredTitle = document.createElement('h3');
    featuredTitle.textContent = storiesData.featuredStory.title;

    const featuredContent = document.createElement('p');

    featuredStory.appendChild(featuredTitle);
    featuredStory.appendChild(featuredContent);

    // Animate the featured story content
    typeWriterEffect(featuredContent, storiesData.featuredStory.content, 30);
}

// Alternative approach using fetch API (recommended)
async function loadStoriesData() {
    try {
        const response = await fetch('stories.json');
        if (!response.ok) {
            throw new Error('Failed to load stories data');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error loading stories data:', error);
        return null;
    }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", async function () {
    // Try both approaches - using global variable or fetch
    if (typeof storiesData !== 'undefined') {
        renderStories();
    } else {
        const data = await loadStoriesData();
        if (data) {
            window.storiesData = data;
            renderStories();
        } else {
            // Fallback: Show error message
            const storiesGrid = document.querySelector('.stories-grid');
            storiesGrid.innerHTML = '<p style="text-align: center; color: #666;">Unable to load stories at this time. Please try again later.</p>';
        }
    }
});