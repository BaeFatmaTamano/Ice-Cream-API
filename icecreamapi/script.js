const API_KEY = '52120925-1a748f41c06f54bd40a38ee9c'; // Your Pixabay API key

// Function to fetch ice cream data from Pixabay
async function fetchIceCream() {
  const searchQuery = document.getElementById('flavorSearch').value.trim();

  if (!searchQuery) {
    alert('Please enter an ice cream flavor!');
    return;
  }

  try {
    // Search query modified to include "ice cream"
    const url = `https://pixabay.com/api/?key=${API_KEY}&q=${searchQuery}+ice+cream&image_type=photo`;

    console.log("Making request to:", url); // Log the URL being requested

    const response = await fetch(url);
    const data = await response.json();

    // Check if the response contains hits (results)
    if (data.hits && data.hits.length > 0) {
      // Filter images that have 'ice cream' in the tags
      const filteredHits = data.hits.filter(hit => hit.tags.toLowerCase().includes('ice cream'));

      if (filteredHits.length > 0) {
        displayIceCreamResults(filteredHits);
      } else {
        alert('No ice cream-related results found!');
      }
    } else {
      alert('No results found!');
    }
  } catch (error) {
    console.error('Error fetching data:', error); // More detailed error
    alert('There was an error fetching the data.');
  }
}

// Function to display the ice cream results
function displayIceCreamResults(hits) {
  const resultsDiv = document.getElementById('iceCreamResults');
  resultsDiv.innerHTML = ''; // Clear any previous results

  hits.forEach(hit => {
    const iceCreamItem = document.createElement('div');
    iceCreamItem.classList.add('iceCream-item');

    const img = document.createElement('img');
    img.src = hit.webformatURL;
    img.alt = hit.tags;

    const title = document.createElement('h3');
    title.textContent = hit.tags;

    const info = document.createElement('div');
    info.classList.add('info');
    info.innerHTML = `
      <span>Tags:</span> ${hit.tags} <br>
      <span>Photographer:</span> ${hit.user} <br>
      <span>Likes:</span> ${hit.likes} <br>
      <span>Downloads:</span> ${hit.downloads} <br>
    `;

    iceCreamItem.appendChild(img);
    iceCreamItem.appendChild(title);
    iceCreamItem.appendChild(info);
    resultsDiv.appendChild(iceCreamItem);
  });
}
