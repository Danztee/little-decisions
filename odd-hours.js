const pickButton = document.querySelector('#pick-adventure');
const anotherButton = document.querySelector('#another-adventure');
const title = document.querySelector('#adventure-title');
const description = document.querySelector('#adventure-description');
const meta = document.querySelector('#adventure-meta');
const status = document.querySelector('#adventure-status');
const timeOptions = document.querySelector('#time-options');
const energyOptions = document.querySelector('#energy-options');
const saveButton = document.querySelector('#save-adventure');
const savedList = document.querySelector('#saved-adventures');
const savedCount = document.querySelector('#saved-count');
const savedEmpty = document.querySelector('#saved-empty');

const adventures = [
  { id: 'room-postcard', title: 'Write a postcard to the room', description: 'Imagine this room is a place you’ll never visit again. Write it a four-line postcard.', minutes: 10, energy: 1 },
  { id: 'object-awards', title: 'Give three objects tiny awards', description: 'Pick nearby objects and invent a category each one could win. The more specific, the better.', minutes: 10, energy: 1 },
  { id: 'window-museum', title: 'Make a window museum', description: 'Choose five things you can see from where you are. Give each one a title and a dramatic backstory.', minutes: 10, energy: 1 },
  { id: 'receipt-poem', title: 'Turn a receipt into a poem', description: 'Use the first five words you spot on a receipt or label as the start of a very short poem.', minutes: 10, energy: 1 },
  { id: 'spoon-sketch', title: 'Draw a spoon without lifting your pen', description: 'Find a spoon, set a ten-minute timer, and try to draw it in one continuous line.', minutes: 10, energy: 1 },
  { id: 'tiny-weather', title: 'Make a tiny weather report', description: 'Describe the weather where you are as if it were breaking news for a town of one.', minutes: 10, energy: 1 },
  { id: 'paper-city', title: 'Build a paper city', description: 'Fold or sketch a little neighborhood for an imaginary creature. Give it one excellent café.', minutes: 25, energy: 1 },
  { id: 'fictional-elevator', title: 'Make a playlist for a fictional elevator', description: 'Pick three songs for the lift in a very dramatic hotel. Decide what happens on the top floor.', minutes: 25, energy: 1 },
  { id: 'tea-tasting', title: 'Host a one-cup tasting', description: 'Make a drink you already have and notice three things about it: smell, temperature, and finish.', minutes: 25, energy: 1 },
  { id: 'one-corner-stage', title: 'Turn a corner into a stage', description: 'Choose a small corner, set one prop, and perform a two-minute scene for an audience of one.', minutes: 25, energy: 2 },
  { id: 'color-walk', title: 'Follow one color outside', description: 'Choose a color before you leave. Notice where it appears on a short walk, then name the route.', minutes: 25, energy: 2 },
  { id: 'five-photo-museum', title: 'Curate a five-photo museum', description: 'Photograph five ordinary things that look like they belong in an exhibition. Write the museum label.', minutes: 25, energy: 2 },
  { id: 'sound-postcard', title: 'Record a sound postcard', description: 'Capture three sounds from where you are. Give the recording a title that belongs on an album.', minutes: 25, energy: 2 },
  { id: 'new-street', title: 'Take a new street home', description: 'Pick a familiar destination and let one unfamiliar turn change the route. Notice one detail to remember.', minutes: 25, energy: 3 },
  { id: 'tiny-field-guide', title: 'Write a field guide to your street', description: 'Describe three local details as if they were rare wildlife. Include their call, habitat, and habits.', minutes: 45, energy: 1 },
  { id: 'local-almanac', title: 'Start a local almanac', description: 'Write down what is blooming, growing, selling, or sounding different this week where you live.', minutes: 45, energy: 1 },
  { id: 'memory-map', title: 'Draw a map from memory', description: 'Sketch a familiar route without checking a map. Add landmarks that only you would include.', minutes: 45, energy: 2 },
  { id: 'pocket-nature', title: 'Make a pocket nature list', description: 'Take a slow walk and note five small signs of nature. Give each one a generous amount of attention.', minutes: 45, energy: 2 },
  { id: 'neighborhood-colors', title: 'Collect a neighborhood palette', description: 'Walk for a while and collect five colors you see. Name the palette after the day you found it.', minutes: 45, energy: 2 },
  { id: 'unfamiliar-spice', title: 'Cook with one unfamiliar spice', description: 'Pick a spice you rarely use and let it lead a small snack. Give the result a restaurant name.', minutes: 45, energy: 3 },
  { id: 'recommendation-quest', title: 'Ask a local shop for a recommendation', description: 'Visit somewhere nearby and ask what people often overlook. Follow the suggestion if it feels right.', minutes: 45, energy: 3 },
];

const savedStorageKey = 'little-decisions-odd-hours-saved-v1';
let currentAdventure = null;
let selectedTime = 25;
let selectedEnergy = 2;
let savedIds = [];

try {
  const stored = JSON.parse(localStorage.getItem(savedStorageKey));
  if (Array.isArray(stored)) {
    savedIds = [...new Set(stored.filter((id) => typeof id === 'string' && adventures.some((adventure) => adventure.id === id)))];
  }
} catch {
  // Favorites still work for this session when browser storage is unavailable.
}

function showAdventure(adventure) {
  currentAdventure = adventure;
  title.textContent = adventure.title;
  description.textContent = adventure.description;
  meta.replaceChildren();

  const time = document.createElement('span');
  time.textContent = `${adventure.minutes} minutes`;
  const energy = document.createElement('span');
  energy.textContent = ['Low key', 'Steady', 'Buzzy'][adventure.energy - 1];
  meta.append(time, energy);
  meta.hidden = false;

  saveButton.hidden = false;
  saveButton.textContent = savedIds.includes(adventure.id) ? 'Saved' : 'Save this';
  saveButton.setAttribute('aria-pressed', String(savedIds.includes(adventure.id)));
  anotherButton.hidden = false;
  status.textContent = `Your adventure: ${adventure.title}`;
}

function saveFavorites() {
  try {
    localStorage.setItem(savedStorageKey, JSON.stringify(savedIds));
  } catch {
    // Keep the saved list for this session when browser storage is unavailable.
  }
}

function renderSaved() {
  const saved = savedIds.map((id) => adventures.find((adventure) => adventure.id === id)).filter(Boolean);
  savedList.replaceChildren();
  savedEmpty.hidden = saved.length > 0;
  savedCount.textContent = `${saved.length} saved`;

  saved.forEach((adventure) => {
    const item = document.createElement('li');
    item.className = 'saved-item';
    const name = document.createElement('span');
    name.textContent = adventure.title;
    const time = document.createElement('small');
    time.textContent = `${adventure.minutes} min`;
    const pick = document.createElement('button');
    pick.type = 'button';
    pick.textContent = 'Pick';
    pick.setAttribute('aria-label', `Show ${adventure.title}`);
    pick.addEventListener('click', () => {
      showAdventure(adventure);
      status.textContent = `Your saved adventure: ${adventure.title}`;
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${adventure.title} from saved adventures`);
    remove.addEventListener('click', () => {
      savedIds = savedIds.filter((id) => id !== adventure.id);
      saveFavorites();
      renderSaved();
      if (currentAdventure?.id === adventure.id) {
        saveButton.textContent = 'Save this';
        saveButton.setAttribute('aria-pressed', 'false');
      }
      status.textContent = `Removed ${adventure.title} from saved adventures`;
    });
    item.append(name, time, pick, remove);
    savedList.append(item);
  });
}

function pickAdventure() {
  const matching = adventures.filter((adventure) => adventure.minutes <= selectedTime && adventure.energy <= selectedEnergy);
  if (matching.length === 0) {
    currentAdventure = null;
    title.textContent = 'Nothing fits that combination yet.';
    description.textContent = 'Try a longer window or a little more energy.';
    meta.hidden = true;
    saveButton.hidden = true;
    anotherButton.hidden = true;
    status.textContent = 'No adventures match those filters.';
    return;
  }

  const alternatives = matching.filter((adventure) => adventure.id !== currentAdventure?.id);
  const choices = alternatives.length > 0 ? alternatives : matching;
  const adventure = choices[Math.floor(Math.random() * choices.length)];
  showAdventure(adventure);
}

timeOptions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-time]');
  if (!button) return;

  selectedTime = Number(button.dataset.time);
  timeOptions.querySelectorAll('[data-time]').forEach((option) => {
    option.setAttribute('aria-pressed', String(option === button));
  });
  status.textContent = `Time set to ${selectedTime} minutes`;
});

energyOptions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-energy]');
  if (!button) return;

  selectedEnergy = Number(button.dataset.energy);
  energyOptions.querySelectorAll('[data-energy]').forEach((option) => {
    option.setAttribute('aria-pressed', String(option === button));
  });
  status.textContent = `Energy set to ${button.textContent}`;
});

pickButton.addEventListener('click', pickAdventure);
anotherButton.addEventListener('click', pickAdventure);
saveButton.addEventListener('click', () => {
  if (!currentAdventure || savedIds.includes(currentAdventure.id)) return;
  savedIds = [...savedIds, currentAdventure.id];
  saveFavorites();
  renderSaved();
  saveButton.textContent = 'Saved';
  saveButton.setAttribute('aria-pressed', 'true');
  status.textContent = `Saved ${currentAdventure.title}`;
});

renderSaved();
