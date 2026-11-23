const pickButton = document.querySelector('#pick-adventure');
const anotherButton = document.querySelector('#another-adventure');
const title = document.querySelector('#adventure-title');
const description = document.querySelector('#adventure-description');
const meta = document.querySelector('#adventure-meta');
const status = document.querySelector('#adventure-status');
const timeOptions = document.querySelector('#time-options');
const energyOptions = document.querySelector('#energy-options');

const adventures = [
  { id: 'room-postcard', title: 'Write a postcard to the room', description: 'Imagine this room is a place you’ll never visit again. Write it a four-line postcard.', minutes: 10, energy: 1 },
  { id: 'object-awards', title: 'Give three objects tiny awards', description: 'Pick nearby objects and invent a category each one could win. The more specific, the better.', minutes: 10, energy: 1 },
  { id: 'window-museum', title: 'Make a window museum', description: 'Choose five things you can see from where you are. Give each one a title and a dramatic backstory.', minutes: 10, energy: 1 },
  { id: 'paper-city', title: 'Build a paper city', description: 'Fold or sketch a little neighborhood for an imaginary creature. Give it one excellent café.', minutes: 25, energy: 1 },
  { id: 'fictional-elevator', title: 'Make a playlist for a fictional elevator', description: 'Pick three songs for the lift in a very dramatic hotel. Decide what happens on the top floor.', minutes: 25, energy: 1 },
  { id: 'one-corner-stage', title: 'Turn a corner into a stage', description: 'Choose a small corner, set one prop, and perform a two-minute scene for an audience of one.', minutes: 25, energy: 2 },
  { id: 'color-walk', title: 'Follow one color outside', description: 'Choose a color before you leave. Notice where it appears on a short walk, then name the route.', minutes: 25, energy: 2 },
  { id: 'five-photo-museum', title: 'Curate a five-photo museum', description: 'Photograph five ordinary things that look like they belong in an exhibition. Write the museum label.', minutes: 25, energy: 2 },
  { id: 'tiny-field-guide', title: 'Write a field guide to your street', description: 'Describe three local details as if they were rare wildlife. Include their call, habitat, and habits.', minutes: 45, energy: 1 },
  { id: 'memory-map', title: 'Draw a map from memory', description: 'Sketch a familiar route without checking a map. Add landmarks that only you would include.', minutes: 45, energy: 2 },
  { id: 'unfamiliar-spice', title: 'Cook with one unfamiliar spice', description: 'Pick a spice you rarely use and let it lead a small snack. Give the result a restaurant name.', minutes: 45, energy: 3 },
  { id: 'recommendation-quest', title: 'Ask a local shop for a recommendation', description: 'Visit somewhere nearby and ask what people often overlook. Follow the suggestion if it feels right.', minutes: 45, energy: 3 },
];

let currentAdventure = null;
let selectedTime = 25;
let selectedEnergy = 2;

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

  anotherButton.hidden = false;
  status.textContent = `Your adventure: ${adventure.title}`;
}

function pickAdventure() {
  const matching = adventures.filter((adventure) => adventure.minutes <= selectedTime && adventure.energy <= selectedEnergy);
  if (matching.length === 0) {
    title.textContent = 'Nothing fits that combination yet.';
    description.textContent = 'Try a longer window or a little more energy.';
    meta.hidden = true;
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
});

energyOptions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-energy]');
  if (!button) return;

  selectedEnergy = Number(button.dataset.energy);
  energyOptions.querySelectorAll('[data-energy]').forEach((option) => {
    option.setAttribute('aria-pressed', String(option === button));
  });
});

pickButton.addEventListener('click', pickAdventure);
anotherButton.addEventListener('click', pickAdventure);
