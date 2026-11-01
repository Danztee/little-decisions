const list = document.querySelector('#options');
const form = document.querySelector('#add-form');
const input = document.querySelector('#new-option');
const count = document.querySelector('#count');
const message = document.querySelector('#message');
const choice = document.querySelector('#choice');
const pick = document.querySelector('#pick');

let options = ['Get a coffee', 'Go for a walk', 'Try somewhere new'];

function render() {
  list.replaceChildren();
  options.forEach((option, index) => {
    const item = document.createElement('li');
    item.className = 'option';
    const text = document.createElement('span');
    text.textContent = option;
    const remove = document.createElement('button');
    remove.className = 'remove';
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', `Remove ${option}`);
    remove.addEventListener('click', () => {
      options.splice(index, 1);
      choice.textContent = 'Anyone’s guess';
      render();
    });
    item.append(text, remove);
    list.append(item);
  });
  count.textContent = `${options.length} ${options.length === 1 ? 'option' : 'options'}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) {
    message.textContent = 'Type an option first.';
    return;
  }
  options.push(value);
  input.value = '';
  message.textContent = '';
  render();
  input.focus();
});

pick.addEventListener('click', () => {
  if (options.length < 2) {
    message.textContent = 'Add at least two options to make a choice.';
    input.focus();
    return;
  }
  message.textContent = '';
  choice.textContent = options[Math.floor(Math.random() * options.length)];
});

render();
