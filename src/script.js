document.addEventListener('DOMContentLoaded', () => {
    // talksData will be injected by the Node.js script
    const talks = [
  {
    "id": "talk1",
    "title": "Introduction to AI in Everyday Life",
    "speakers": ["Dr. Alice Smith"],
    "category": ["AI", "Beginner"],
    "duration": 60,
    "description": "An exciting overview of how artificial intelligence is already shaping our daily routines, from smart assistants to personalized recommendations."
  },
  {
    "id": "talk2",
    "title": "Building Scalable Microservices with Node.js",
    "speakers": ["Bob Johnson", "Carol White"],
    "category": ["Backend", "Node.js", "Architecture"],
    "duration": 60,
    "description": "Dive deep into best practices for designing and implementing scalable microservices using Node.js, covering topics like API gateways, service discovery, and containerization."
  },
  {
    "id": "talk3",
    "title": "Frontend Frameworks: A Comparative Analysis",
    "speakers": ["David Green"],
    "category": ["Frontend", "Web Development"],
    "duration": 60,
    "description": "A comprehensive comparison of popular frontend frameworks like React, Angular, and Vue.js, helping you choose the right tool for your next project."
  },
  {
    "id": "talk4",
    "title": "Cybersecurity Essentials for Developers",
    "speakers": ["Eve Black"],
    "category": ["Security", "Development"],
    "duration": 60,
    "description": "Learn crucial cybersecurity principles and common vulnerabilities that every developer should know to build more secure applications."
  },
  {
    "id": "talk5",
    "title": "Data Visualization with D3.js",
    "speakers": ["Frank Blue"],
    "category": ["Data Science", "Frontend", "Visualization"],
    "duration": 60,
    "description": "Unleash the power of D3.js to create stunning and interactive data visualizations. This talk covers fundamental concepts and practical examples."
  },
  {
    "id": "talk6",
    "title": "The Future of Cloud Computing: Serverless and Beyond",
    "speakers": ["Grace Red"],
    "category": ["Cloud", "Serverless", "Future Tech"],
    "duration": 60,
    "description": "Explore the evolving landscape of cloud computing, focusing on serverless architectures, their benefits, challenges, and what comes next."
  }
]; // Placeholder, will be replaced by build script

    const scheduleContainer = document.getElementById('schedule');
    const categorySearchInput = document.getElementById('categorySearch');
    const searchButton = document.getElementById('searchButton');
    const clearSearchButton = document.getElementById('clearSearchButton');

    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0); // Start event at 10:00 AM

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const renderSchedule = (filteredTalks = talks) => {
        scheduleContainer.innerHTML = '<h2>Event Schedule</h2>'; // Clear existing schedule
        const talkListDiv = document.createElement('div');
        talkListDiv.classList.add('talk-list');
        scheduleContainer.appendChild(talkListDiv);

        let talkIndex = 0;
        let currentRenderTime = new Date(currentTime); // Use a separate time for rendering to not affect global currentTime

        for (let i = 0; i < filteredTalks.length + 2; i++) { // +2 for lunch and one extra transition
            const card = document.createElement('div');

            if (i === 3) { // After talk 3, insert lunch
                const lunchStartTime = new Date(currentRenderTime);
                const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60 * 1000); // 1 hour lunch
                card.classList.add('break-card');
                card.innerHTML = `<span class="time">${formatTime(lunchStartTime)} - ${formatTime(lunchEndTime)}</span>: Lunch Break`;
                talkListDiv.appendChild(card);
                currentRenderTime = lunchEndTime;
                continue; // Skip to next iteration
            }

            const talk = filteredTalks[talkIndex];
            if (!talk) break; // No more talks to render

            const talkStartTime = new Date(currentRenderTime);
            const talkEndTime = new Date(talkStartTime.getTime() + talk.duration * 60 * 1000);
            
            card.classList.add('talk-card');
            card.innerHTML = `
                <h3 class="talk-title">${talk.title}</h3>
                <p class="time">${formatTime(talkStartTime)} - ${formatTime(talkEndTime)}</p>
                <p class="speakers">Speakers: ${talk.speakers.join(', ')}</p>
                <p class="category">Categories: ${talk.category.join(', ')}</p>
                <p>${talk.description}</p>
            `;
            talkListDiv.appendChild(card);

            currentRenderTime = talkEndTime;

            // Add transition time if it's not the last talk and not before lunch
            if (talkIndex < talks.length - 1 && i !== 2) { // i=2 is the talk right before lunch
                const transitionCard = document.createElement('div');
                transitionCard.classList.add('break-card');
                const transitionStartTime = new Date(currentRenderTime);
                const transitionEndTime = new Date(transitionStartTime.getTime() + 10 * 60 * 1000); // 10 min transition
                transitionCard.innerHTML = `<span class="time">${formatTime(transitionStartTime)} - ${formatTime(transitionEndTime)}</span>: Transition`;
                talkListDiv.appendChild(transitionCard);
                currentRenderTime = transitionEndTime;
            }
            talkIndex++;
        }
    };

    const filterTalks = () => {
        const searchTerm = categorySearchInput.value.toLowerCase().trim();
        if (searchTerm === '') {
            renderSchedule();
            clearSearchButton.style.display = 'none';
            return;
        }

        const filtered = talks.filter(talk => 
            talk.category.some(cat => cat.toLowerCase().includes(searchTerm))
        );
        renderSchedule(filtered);
        clearSearchButton.style.display = 'inline-block';
    };

    searchButton.addEventListener('click', filterTalks);
    categorySearchInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            filterTalks();
        }
    });
    clearSearchButton.addEventListener('click', () => {
        categorySearchInput.value = '';
        renderSchedule();
        clearSearchButton.style.display = 'none';
    });

    // Initial render
    renderSchedule();
});