// A small Cube Sort board: the top blocks of one colour move together, onto the
// same colour or into an empty column.
(() => {
  const names = ['green', 'red', 'yellow'];
  const start = [[0, 1, 2, 0], [2, 0, 1, 1], [1, 2, 0, 2], []];
  const size = 4;
  const board = document.getElementById('board');
  const say = document.getElementById('say');
  let columns, lifted;

  const run = (column) => {
    let count = 0;
    while (count < column.length && column[column.length - 1 - count] === column.at(-1)) count++;
    return count;
  };
  const isDone = (column) => column.length === size && run(column) === size;

  function draw() {
    board.replaceChildren(...columns.map((column, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'column' + (index === lifted ? ' lifted' : '') + (isDone(column) ? ' done' : '');
      button.setAttribute('aria-label', `Column ${index + 1}, ` + (column.length
        ? 'from the top: ' + [...column].reverse().map((color) => names[color]).join(', ')
        : 'empty') + (index === lifted ? ', lifted' : ''));
      const top = column.length - run(column);
      column.forEach((color, height) => {
        const block = document.createElement('img');
        block.src = `images/${names[color]}.webp`;
        block.alt = '';
        block.draggable = false;
        if (index === lifted && height >= top) block.className = 'up';
        button.append(block);
      });
      button.addEventListener('click', () => tap(index));
      return button;
    }));
  }

  function tap(index) {
    const target = columns[index];
    if (lifted === null) {
      if (!target.length || isDone(target)) return;
      lifted = index;
      say.textContent = 'Now tap where they should go.';
    } else if (lifted === index) {
      lifted = null;
    } else {
      const from = columns[lifted];
      const fits = !target.length || target.at(-1) === from.at(-1);
      const count = fits ? Math.min(run(from), size - target.length) : 0;
      if (count > 0) {
        target.push(...from.splice(-count));
        lifted = null;
        say.textContent = columns.every((column) => !column.length || isDone(column))
          ? 'Board cleared! 300 more are waiting in the game.'
          : 'Bring each colour together.';
      } else if (target.length && !isDone(target)) {
        lifted = index;
      }
    }
    draw();
    board.children[index].focus({ preventScroll: true });
  }

  function reset() {
    columns = start.map((column) => [...column]);
    lifted = null;
    draw();
  }
  document.getElementById('reset').addEventListener('click', () => {
    reset();
    say.textContent = 'Try it: tap a column, then tap where the blocks go.';
  });
  reset();
})();
