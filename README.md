# Personal Profile Webpage

## Project Intent

A personal profile webpage built for Day 1 of the BitPixel learning plan.
It practices semantic HTML (`header`, `nav`, `main`, `section`, `article`,
`aside`, `footer`), meaningful image `alt` text, a logical heading hierarchy,
and basic CSS for layout, spacing, colors, and alignment.

## How to Run

Open `profile.html` in any web browser. No setup needed.

## Manual Testing Steps

1. Open `profile.html`. The page loads without errors.
2. The profile photo shows as a circle in the header, beside the name and title.
3. The nav links (About, Skills, Projects, Contacts) each jump to the matching section.
4. All sections are visible and spaced apart; the Connect aside looks distinct.
5. The footer copyright line is centered.
6. With images disabled, the image `alt` text appears in its place.


## Screenshots

Screenshots of the page are available in the `images` folder:

- `images/screenshot.png` - full profile page
- `images/browser-tab.png` - browser view showing the page title "My Profile"


## Note

This is an ongoing learning project and will be updated as I progress.


## Day 2 - Modifications and Contact Form

### What changed on Day 2
- Expanded the About and Projects content and improved the overall layout.
- Converted the skills into a semantic list and made the email and LinkedIn
  into proper links.
- Added an accessible contact form in the Contacts section.

### Contact form details
The form collects Name, Email, Subject, and Message, and uses built-in HTML
validation:
- `required` on all fields.
- `type="email"` to validate the email format.
- `pattern` on the Name field to allow letters and spaces only.
- `minlength` and `maxlength` on the Message field.
- Each input is associated with a `<label>` using `for`/`id` for accessibility.

### Contact form test cases
1. Required fields: Leave all fields empty and click "Send Message".
   Submission is blocked and the first empty required field is highlighted.
2. Name format: Enter a name with numbers (e.g. "Nandana1"). Submission is
   blocked with "Please use letters and space only". "Nandana R" passes.
3. Email format: Enter an invalid email (e.g. "hello"). Submission is blocked
   until a valid email like "name@example.com" is entered.
4. Message length: Enter fewer than 10 characters and submit. Submission is
   blocked asking to lengthen the text. 10+ characters passes.
5. Label association: Click a label's text (e.g. "Email"). The cursor moves
   into that field, confirming the label is linked.
6. Keyboard navigation: Press Tab from the top of the page. Focus moves through
   Name, Email, Subject, Message, and the Send button in order with a visible
   outline. Press Enter on the button to submit.
7. Validation feedback: After interacting with a field, invalid fields show a
   red border and valid fields show a green border.


## Day 2 Screenshot

Screenshot of the contact form is available in the `images` folder:

- `images/Screenshot_Day_2.jpeg` - contact form with validation



## Day 3 - Git Workflow

Practiced the team Git workflow: feature branches, commits, pull requests, and
interactive rebase.

### What I did
- Created a feature branch `feature/contact-form` following the `feature/`
  naming convention.
- Committed the Day 1-2 work on the branch and pushed it to GitHub.
- Opened a pull request with a summary, how-to-test steps, and a screenshot.
- Practiced interactive rebase to squash several small commits into one clean
  commit, then updated the branch with a safe force-push.


## Day 4 - CSS Fundamentals (Style Decisions)

Added a styling foundation in a new file `styles/main.css`, covering the box
model, a CSS reset, and a responsive container pattern.

### Reset
- `* { margin: 0; padding: 0; box-sizing: border-box; }` removes inconsistent
  browser default spacing so every browser starts from the same clean base.
- `box-sizing: border-box` keeps padding and borders inside an element's set
  width, so boxes do not grow unexpectedly.

### Container
- A reusable `.container` class (`max-width: 960px; margin: 0 auto;
  padding: 0 20px;`) centers content in a readable column.
- `max-width` caps the width on large screens and lets content shrink on small
  screens, so there is no horizontal scroll or layout shift on resize.

### Header and footer
- Header and footer use full-width background colors, while their content sits
  inside `.container` so it aligns with the main content.
- The header uses a light background; the footer uses a dark navy background
  with white text, making the two visually distinct.
- The header content (photo and name) is laid out in a row using Flexbox
  (`.header-inner`).

### Navigation
- The nav links are centered using `display: flex` with `justify-content:
  center`, and spaced using `gap`.

### Files
- `styles/basic.css` - element styles from Days 1-3.
- `styles/main.css` - Day 4 reset, container, and layout foundation.

### How to Test
1. Open `profile.html`. The content sits in a centered column.
2. Resize the browser window narrow and wide. Content shrinks and grows with no
   horizontal scrollbar and no layout jumping.
3. The header (light) and footer (dark navy) are clearly distinct.

### Day 4 Screenshot

- `images/Screenshot_Day_4.jpeg` - Day 4 layout with reset, container, and styled header/footer


## Day 5 - Flexbox Layout

Built a responsive two-column layout using Flexbox.

- Two columns: sidebar (`aside`) + main content, via `.layout { display: flex }`.
- Content uses `flex: 1` (fills space); sidebar uses `flex: 0 0 250px` (fixed width).
- `order` places the sidebar on the left while keeping content first in the HTML.
- `@media (max-width: 768px)` stacks the columns vertically on small screens.

Screenshots:
- `images/Screenshot_Day_5_wide.jpeg` - two columns (wide screen)
- `images/Screenshot_Day_5_narrow.jpeg` - stacked (small screen)


## Day 6 - CSS Grid Portfolio

Built a responsive portfolio card grid in `portfolio.html` (styles in
`styles/portfolio.css`).

- Grid uses `repeat(auto-fit, minmax(250px, 1fr))`, so cards reflow from
  4 columns down to 1 on mobile with no media queries.
- Each card has an image, title, description, and a "View Project" button.



## Image Optimization

- Card image files are kept small (under 20 KB each) for fast loading.
- `object-fit: contain` sizes images cleanly inside each card without stretching.
- Images are served close to their displayed size, avoiding large downloads.
- Lazy loading (`loading="lazy"`) is another key technique: it defers off-screen
  images until the user scrolls to them, useful on image-heavy pages.
- Larger images would be compressed with a tool like TinyPNG or Squoosh.


### Day 6 Screenshot
- `images/Screenshot_Day_6.jpeg` - responsive portfolio grid

## Day 7 - Deployment (GitHub Pages)

The site is deployed with GitHub Pages and is live at:

**Live URL:** https://nandana-kr.github.io/Bitpixel-learning/

`profile.html` was renamed to `index.html` so it loads automatically as the
home page. Social preview (Open Graph) meta tags were added to `index.html`
so shared links show a title, description, and image.

### Deployment steps
1. Push the site files to the `main` branch on GitHub.
2. In the repository, go to Settings > Pages.
3. Under "Build and deployment", set Source to "Deploy from a branch".
4. Choose branch `main` and folder `/ (root)`, then Save.
5. Wait 1-2 minutes. GitHub builds and publishes the site at the live URL.
6. Any future push to `main` automatically redeploys the site.

### Rollback steps
If a change breaks the live site, roll back to a previous working version:
1. Find the last good commit: `git log --oneline`.
2. Revert the bad commit: `git revert <commit-hash>` (creates a new commit that
   undoes the change, keeping history intact).
3. Push to `main`: `git push origin main`.
4. GitHub Pages automatically redeploys the previous working version in 1-2 min.

Alternatively, revert the merge of a bad pull request on GitHub using the
"Revert" button on the merged PR.

### How to test
1. Open the live URL. The profile page loads as the home page.
2. Click "Portfolio" to open the portfolio page; click "Home" to return.
3. Resize the window and check the mobile view - layouts stay readable.


## Day 8 - Design System and Theme Toggle

Added a small design system using CSS variables (design tokens) and a
light/dark theme toggle that persists the user's choice.

### Tokens
- Defined tokens in `styles/token.css` for colors, spacing, and typography.
- Tokens are declared on `:root` so they are available globally.
- Components (header, cards, buttons, footer, sidebar) use `var(--token)`
  instead of hardcoded values, so the design is consistent and easy to change.

### Theme toggle

- Tokens for colors, spacing, and typography are defined in `styles/token.css`
  on `:root`, and used across the header, cards, buttons, and footer.
- A `.dark` block overrides the token values, so one class re-themes the whole
  site.
- `theme.js` toggles the `dark` class on click and saves the choice in
  `localStorage`, so the theme persists across reloads and pages.

### How to test
1. Click the theme toggle - the page switches light/dark.
2. Reload - the chosen theme stays.

### Day 8 Screenshot
- `images/Screenshot_Day_8.jpeg` - the site in dark mode

## Day 9 - Sass and BEM

Introduced Sass and the BEM naming convention for more scalable styles.

- Converted the portfolio styles into Sass partials in `styles/scss/`:
  `_variables.scss` (spacing, typography), `_base.scss` (reset and body),
  and `_components.scss` (header, grid, card, footer), combined in
  `main.scss` with `@use`.
- Refactored the card to BEM: block `card`, elements `card__image`,
  `card__title`, `card__description`, `card__link`.
- Theme colors stay as CSS custom properties so the dark mode toggle keeps
  working at runtime, while Sass `$` variables handle compile-time values.
- Added an npm script to compile Sass: `npm run build:css`, which outputs
  `styles/portfolio.css`.

### How to test
1. Run `npm install`, then `npm run build:css` - Sass compiles with no errors.
2. Open `portfolio.html` - the cards look the same and the theme toggle works.

## Day 10 - Accordion

Made an accordion in `faq.html`, with styles in `styles/faq.css` and the
toggle code in `accordion.js`.

- Click a question to open or close its answer.
- It also works with the keyboard - press Enter or Space.
- The answer opens and closes with a smooth animation.
- The `aria-expanded` attribute changes to true or false so screen readers
  know if a section is open or closed.

### How to test
1. Open `faq.html` in a browser.
2. Click a question - the answer opens and closes.
3. Press Tab to a question, then Enter or Space - it opens and closes.

### Running the automated test
The toggle logic is unit-tested with Jest.

1. Run `npm install` to install dependencies (including Jest).
2. Run `npm test`.
3. The test passes - it confirms that toggling adds the `is-open` class to the
   panel and sets the button's `aria-expanded` to `true`.

The toggle logic was moved into a `toggleAccordion(button)` function in
`accordion.js` and exported with `module.exports` so the test can import and
check it directly.


### Day 10 Screenshots
- `images/Screenshot_Day_10.jpeg` - the FAQ accordion
- `images/Screenshot_day_10_unit_test.png` - Jest test passing


## Day 11 - Responsive Design (Mobile-First)

Refactored the site to a mobile-first approach, added tablet and desktop
breakpoints, and made the typography scale fluidly.

### What I did
- Refactored `styles/main.css` to mobile-first: the base styles describe the
  phone layout (single column, stacked), and `min-width` media queries add
  changes as the screen grows.
- Added two breakpoints: tablet at `768px` (profile card becomes a row) and
  desktop at `1024px` (sidebar sits beside the main content).
- Made typography fluid with `clamp()`. Defined `--font-size-h1`,
  `--font-size-h2`, and `--font-size-h3` as shared tokens in `styles/token.css`
  and applied them to the headings.
- Applied the same fluid headings to the portfolio page by editing the Sass
  partial `styles/scss/_components.scss` and recompiling with `npm run build:css`.
- Cleaned up CSS units for consistency: `rem` for font sizes and spacing,
  `%` for widths relative to a parent, and `px` only for borders and radii.
  Converted the spacing tokens (`--space-sm/md/lg`) to `rem`.


### How to test
1. Open `index.html` and slowly resize the browser from narrow to wide.
2. The layout adapts cleanly at mobile, tablet, and desktop widths, with no
   horizontal scrollbar.
3. Headings grow and shrink smoothly as the window resizes.

### Day 11 Screenshots
- `images/Screenshot_Day_11_mobile.jpeg` - stacked single-column layout (mobile)
- `images/Screenshot_Day_11_tablet.jpeg` - profile row, sidebar on top (tablet)
- `images/Screenshot_Day_11_desktop.jpeg` - sidebar beside content (desktop)

## Day 12 - CSS Transitions and Animations

Added smooth animations to make the site feel more polished, without being
distracting.

### What I animated
- **Cards** - lift up a little when you hover over them.
- **Buttons** - background color fades on hover.
- **Links (nav, header, sidebar)** - fade slightly on hover using opacity.
- **Sidebar links** - given a different teal color (`--color-link-sidebar`) so
  they stand out from the other links in a professional way.
- **Theme toggle** - the page colors fade smoothly when switching light/dark
  mode, instead of changing instantly.

### Why I made these choices
- I animated only the needed properties (`background-color`, `color`,
  `opacity`, `transform`), not `all`, so it stays fast.
- I used `transform` for the card lift because it is smooth and does not move
  the page layout.
- I used `opacity` for link hovers because it fades smoothly and is light on
  performance.
- I kept the time short (0.2s to 0.3s) so the animations are quick and not
  distracting.


## Day 13 - BEM Naming Convention

Refactored the header (and extra: sidebar) to use BEM naming, so the CSS is
consistent with no class conflicts. The card was already BEM from Day 9.

### BEM naming rules I follow
- **Block** - a standalone component. Example: `.header`, `.card`, `.sidebar`.
- **Element** - a part inside a block, joined with two underscores (`__`).
  Example: `.header__link`, `.card__title`, `.sidebar__heading`.
- **Modifier** - a variation, joined with two dashes (`--`).
  Example: `.sidebar__link--github`, `.sidebar__link--linkedin`.

### Guidelines
- Elements stay flat - I use `.card__title`, not `.card__body__title`.
- The base class holds shared styles; a modifier only holds what is different.
  Example: `.sidebar__link` sets the shared transition, and the modifiers
  `--github` / `--linkedin` only change the link color.
- Utility classes like `.container` can sit next to a BEM class on the same
  element (for example `class="container header__inner"`).
- Colors come from CSS variables in `:root` (and `.dark` for dark mode), so the
  BEM classes stay consistent and work in both themes.

### What I refactored
- Header: `header` tag styles became the `.header` block with elements like
  `.header__inner`, `.header__image`, `.header__name`, `.header__title`,
  `.header__link`, and `.header__toggle`.
- Sidebar: `.sidebar` block with `.sidebar__heading`, `.sidebar__text`,
  `.sidebar__list`, `.sidebar__link`, plus `--github` and `--linkedin` modifiers.
- Removed old class names (like `.profile-card` and `.designation`) so there are
  no leftover or conflicting styles.

## Day 14 - Sass Partials, Nesting and Mixins

Organized the portfolio styles into Sass partials and added two mixins to
remove repeated CSS.

### Partials (in `styles/scss/`)
- `_variables.scss` - spacing, radius and font variables.
- `_base.scss` - reset and `body` styles.
- `_mixin.scss` - reusable mixins.
- `_components.scss` - page header, portfolio grid, card and footer.
- `main.scss` - loads the partials with `@use`.

### Nesting
- The card is written with the `&` parent selector, so `&__title` becomes
  `.card__title` and `&:hover` becomes `.card:hover`. This keeps BEM names
  short and in one place.
- The page header nests `h1` and `a` inside `.page-header`.

### Mixins
- `flex-center($direction: row, $justify: center, $align: center)` - sets up a
  flex container. All three values have defaults, so `@include flex-center;`
  gives a centered row, and `@include flex-center(column);` gives a centered
  column. Used on `.page-header` and `.card`.
- `smooth-transition($property...)` - sets a `transition`. The `...` lets it
  take one or many properties, for example
  `@include smooth-transition(transform 0.2s ease, box-shadow 0.2s ease);`.
  Used on the page header link and the card.

### Notes
- Sass only compiles to `styles/portfolio.css`, so the mixins only affect
  `portfolio.html`. `index.html` still uses plain CSS (`basic.css` and
  `main.css`). Moving it to Sass would be a good next step.
- I only made mixins for patterns that repeat. A single property like
  `border-radius` is better as a variable.

### Build
- Run `npm install`, then `npm run build:css`.
- This compiles `styles/scss/main.scss` into `styles/portfolio.css` with no
  errors.
- Always recompile after editing a `.scss` file. The browser reads the
  compiled CSS, not the Sass.

### How to test
1. Run `npm run build:css` and confirm there are no errors.
2. Open `portfolio.html`. The header and cards look the same as before.
3. Hover a card and the header link. Both animate smoothly.


## Day 15 - JavaScript Utility Functions

Practiced JavaScript basics by writing small utility functions in `utils.js`,
each covered by Jest tests in `utils.test.js`.

### Functions
- Calculator: `add`, `subtract`, `multiply`, `divide`. `divide` throws an error
  when the second number is 0.
- Strings: `toUpper`, `toLower`, `stringLength`, `capitalize`.

### What I practiced
- Variables, number and string types, and operators.
- Returning values from functions and exporting them with `module.exports`.
- Edge cases: dividing by zero, and an empty string in `capitalize`.
- `length` is a property, so it has no parentheses (`text.length`).

### How to test
1. Run `npm install`.
2. Run `npm test`.
3. All tests pass, covering the calculator and string functions.


## Day 16 - To-Do List Logic 
Practiced control flow, loops, and functions by building simple to-do list
logic in `todo.js`. It runs in the console with `node todo.js`.

### Functions
- `addTask(task)` - pushes a task into the `result` array.
- `removeTask(task)` - loops through the array, removes the matching task with
  `splice`, and prints "Not found" if nothing matched.
- `listTask()` - prints every task, or "No item found" when the list is empty.

## Day 17 - DOM Manipulation and Events

Added "Read more" buttons to the Skills section of `index.html`, with the code in `dom.js`.

### How it works
- Each skill has a "Read more" button and a hidden detail line.
- Clicking the button shows the detail and changes the text to "Read less".
- Clicking again hides it.
- `aria-expanded` updates so screen readers know if it is open.

### How to use
1. Open `index.html`.
2. Click "Read more" under a skill.
3. Keyboard: press Tab to reach a button, then Enter or Space.

### How to test
- Each button opens and closes only its own detail line.
- No errors in the browser Console (F12).

## Day 18 - Browser Storage (localStorage)

Used `localStorage` to persist the theme preference and to-do items across page reloads.

### Theme
- `theme.js` saves "dark" or "light" in `localStorage`.
- When the page loads, it reads the saved value and applies the theme.

### To-do list
- New page `todo.html` with the code in `todo-storage.js`.
- Tasks are kept in an array and saved in `localStorage` under the key `"Task"`.
- `localStorage` only stores text, so the array is saved with `JSON.stringify`
  and read back with `JSON.parse`.
- When the page loads, the saved tasks are shown in the list.

### Clear all
- The "Clear all" button deletes the saved tasks, empties the array, and clears
  the list.
- It uses `removeItem("Task")`, so the saved theme is not deleted.
- Each task has a "remove" button that deletes only that task, from the list and from `localStorage`.


### How to test
1. Add a few tasks and reload. They are still there.
2. Switch to dark mode and reload. It stays dark.
3. Click "Clear all" and reload. The list is empty, and the theme stays.


## Day 19 - Debugging and Error Handling

Used DevTools (Console, breakpoints, Watch, Application tab) to find and fix
bugs, and added `try/catch` error handling with user feedback.

### Bug fixes
- **FAQ console error:** `module is not defined` in `accordion.js`. The export
  now runs only when `typeof module !== "undefined"`, so Jest still works.
- **Blank tasks:** inputs with only spaces were saved. The text is now trimmed,
  and an error message is shown.
- **Duplicate tasks:** deleting a duplicate removed the wrong item from storage.
  Exact duplicates are now blocked with a message.
- **Corrupted storage:** invalid saved data crashed the page in `JSON.parse`.
  It is now caught, and the list starts empty.


### How to test
1. Open `faq.html` - no errors in the Console.
2. On `todo.html`, add a blank task and a duplicate task - a message appears.
3. In DevTools, set the saved `Task` value to `hello` and reload - the page
   still works.


## Day 20 - Unit Testing with Jest

Set up Jest with a coverage report, and wrote tests for the utility functions
and the accordion toggle logic.

### Setup
- Jest and `jest-environment-jsdom` are installed as dev dependencies.
- `package.json` sets `"testEnvironment": "jsdom"`, so tests can use the DOM.
- `coverage/` is listed in `.gitignore`, because the report is generated.

### Tests
- `utils.test.js` (12 tests) - calculator and string functions, including
  divide by zero, negative results, decimals and an empty string.
- `accordion.test.js` (3 tests) - toggling opens a closed panel, toggling closes
  an open panel, and clicking a question opens its panel. Each test also checks
  `aria-expanded`.

### How to run
- `npm test` - run all tests.
- `npm run test:coverage` - run tests and create a coverage report. Open
  `coverage/lcov-report/index.html` to view it in the browser.

  ## Day 21 - Arrays, Objects and Array Methods

Built a student management module in `students.js`. Each student is an object
(`id`, `name`, `age`) stored in an array. Run it with `node students.js`.

### CRUD
- `addStudent(student)` - adds a student with `push`.
- `getAllStudents()` / `getStudentById(id)` - reads all students, or one by id
  with `find`.
- `updateStudent(id, age)` - finds the student and changes the age. Returns
  "student not found" if the id does not exist.
- `deleteStudent(id)` - finds the position with `findIndex` and removes it with
  `splice`. Returns "student not found" if the id does not exist.

### Search, filter, sort and map
- `searchStudent(text)` - students whose name contains the text, ignoring case
  (`filter` + `includes`).
- `filterByAge(min, max)` - students in an age range (`filter`).
- `sortByAge()` - students ordered by age, oldest first (`sort` with a compare
  function on a copy, so the original array keeps its order).
- `getStudentNames()` - a list of just the names (`map`).


## Day 22 - ES6 Features

Practised destructuring, template literals, rest parameters and spread in
`es6.js`, using a sample shop order. Run it with `node es6.js`.

### Destructuring
Used to read only the values each function needs from the order.
- `getOrderHeader` - reads `id` and `status` to build the order heading.
- `getShippingCity` - uses nested destructuring to reach the customer's city.
- `deliveryNote` - sets a default value ("No note") when the note is missing.
- `getPublicCustomer` - removes the `password`, so private data is not shared.
- `getItemMap` - reads each item's name, price and quantity inside `map`.

### Template literals
Used to build readable text with backticks and `${}`, for example the order
heading and each item line (`Notebook*2=240`).

### Rest parameters
- `getOrderTotal(...prices)` - accepts any number of prices and returns the total.

### Spread
- `getOrderAmount` - calculates each item's total and spreads them into
  `getOrderTotal`.
- `markDelivered` - returns a copy of the order with the status set to
  "delivered", without changing the original order.

## Day 23 - Scope, Closures and Execution Context

Practised scope and closures in `practise.js` (opened with `practise.html`),
and checked them in DevTools using breakpoints and the Scope panel.

### What I learned
- **Hoisting** - `var` is `undefined` before its line runs. Functions can be
  called before they are written.
- **TDZ** - `let` and `const` cannot be used before their line runs.
- **Scope chain** - a function looks for a variable inside itself first, then
  outside.
- **Shadowing** - a variable inside a block or function can hide an outer
  variable with the same name.
- **Closure** - an inner function remembers the outer function's variables,
  even after the outer function has finished.
- **Execution context** - every function call gets its own fresh variables.

### Counter examples
- **Basic counter** - each call adds 1 and remembers the new value.
- **Two counters** - each counter has its own count, so they do not affect each
  other.
- **Add, minus, reset** - three functions share one count.

## Day 24 - Asynchronous JavaScript

Practised timers and callbacks in `practise.js` ( `practise.html`).

### What I learned
- **Sync vs async** - normal code runs line by line. Async code (timers,
  clicks) runs later, after the current code finishes.
- **setTimeout** - runs a function once after a delay.
- **setInterval / clearInterval** - runs a function again and again until
  it is stopped with its ID.
- **Callback** - a function passed into another function, to be called later.

### Examples
- **Timer** - prints "timer" after 5 seconds.
- **Event callback** - the "click me" button counts clicks (uses a closure).
- **Countdown** - Start, Stop and Reset buttons. Start counts down every
  second, Stop pauses it, and clicking Start many times does not speed it up.
- **Callback with data** - `getUser(id, callback)` returns a user after
  1 second, because `return` cannot give back data that arrives later.

### How to test
1. Open `practise.html` and the Console (F12).
2. Click Start - the number goes down every second.
3. Click Stop - it pauses. Click Start - it continues.
4. After 1 second, the user's id and name appear in the Console.

## Day 25 - Promises and Promise Chaining

Converted callback code into Promise-based code in `practise.js`
(opened with `practise.html`).

### What I learned
- **Promise** - an object for a value that comes later. It is pending,
  then fulfilled (`resolve`) or rejected (`reject`).
- **`.then` / `.catch` / `.finally`** - run code on success, on error, and
  in both cases.
- **Chaining** - each `.then` returns a Promise, so the next step waits for
  the previous one. One `.catch` at the end handles an error from any step.

### Examples
- **Callback to Promise** - `getUser(id, callback)` became
  `getUserPromise(id)`, which returns a Promise. It resolves with the user,
  or rejects with "invalid id" when the id is 0 or less.
- **Order chain** - `CreateOrder` → `ProceedToPayment` → `ShowOrderSummary`
  → `updateWalletBalance`, joined with `.then`. If the cart is not valid,
  `.catch` shows "Cart is not valid" and the later steps do not run.
- **Promise methods** - with three Promises `p1`, `p2` and `p3`:
  - `Promise.all` - waits for all, fails if one fails.
  - `Promise.allSettled` - waits for all, and shows each result or error.
  - `Promise.race` - the first one to finish wins.
  - `Promise.any` - the first success wins. If all fail, it gives an
    `AggregateError`.

### How to test
1. Open `practise.html` and the Console (F12).
2. `getUserPromise(1)` prints the name. `getUserPromise(0)` prints the error.
3. The order chain prints each step. With `ValidateCart` returning `false`,
   only "Cart is not valid" prints.

## Day 26 - Async/Await

Refactored the Promise examples in `practise.js` using `async` and `await`.

### What I learned
- **`async`** - makes a function return a Promise.
- **`await`** - waits for a Promise and gives its value. It only works
  inside an `async` function.
- **`try` / `catch` / `finally`** - replace `.then`, `.catch` and
  `.finally`. A rejected Promise becomes an error in `catch`.
- **Output order** - `await` only pauses its own function, so the rest of
  the code keeps running. Results print when their timers finish, not in
  the order of the code.

### Examples
- **`showUser(id)`** - `await getUserPromise(id)`, then prints the name.
  `showUser(0)` prints the error from `catch`.
- **`placeOrder(cart)`** - the order chain rewritten with one `await` per
  step. `catch` prints the error with `console.error`, and `finally`
  prints "order flow finished".

### How to test
1. Open `practise.html` and the Console (F12).
2. `placeOrder(cart)` prints `1234`, `Payment Successful`,
   `Payment Details`, `wallet balance` and `order flow finished`.
3. Set `ValidateCart` to return `false` and reload. It prints
   "Cart is not valid" (in red) and "order flow finished".
4. `showUser(1)` prints `Nandana`. `showUser(0)` prints the error.


> **Note:** `practise.js` (opened with `practise.html`) is my rough working
> file for Days 23-26, with experiments and commented-out tries. The clean
> versions for each day are in `closure.js`, `async.js` / `async.html` and
> `promise.js`.

## Day 27-28 - Fetch API and HTTP Methods

Used JSONPlaceholder (a free fake API) in `fetch.html` / `fetch.js`.

### What I did
- **GET** - loaded all posts and showed them as a numbered list.
- **POST** - created a new post and added it to the list.
- **PUT** - replaced post 1 (title and body).
- **PATCH** - changed only the title of post 2.

### What I Covered
- `fetch(url)` gets data. `response.json()` turns it into JavaScript.
- `response.ok` must be checked, because `fetch` does not treat a 404 as an
  error.
- To send data, `fetch` needs `method`, `headers` and `body`. The body is
  made with `JSON.stringify`.
- The URL picks the post (`/posts/1`). The body has the new data.
- PUT replaces the whole post. PATCH changes only what is sent.
- Status codes: 200 OK, 201 Created, 404 Not Found.
- JSONPlaceholder does not really save anything, so changes are gone after a
  reload.

### How to test
1. Open `fetch.html`. "loading.." shows, then the posts.
2. Post 1 shows "updated title", post 2 shows "PATCH title", and post 101 is
   at the end.
3. The Console shows the status of each request (201, 200, 200).
4. Change the URL to `/postsxyz` and reload. An error message shows on the
   page.


## Day 29 - API Error Handling and UX Patterns

Built `users.html` / `users.js` / `users.css` to practise three patterns
that make a data page feel finished: skeleton loader, empty state and retries.

### What I built
A page that loads users from JSONPlaceholder. Clicking Load shows:
- a skeleton while waiting
- 10 user cards (name, email, city) on success
- "No users found" if the list is empty
- an error message and a Retry button if the request fails

### 1. Skeleton loader
- Before the fetch, `showSkeleton()` adds 3 grey placeholder cards.
- Each card has 3 bars sized like the real name, email and city text.
- The shimmer is a `linear-gradient` background that is twice the bar's
  width (`background-size: 200%`), animated with `@keyframes` to slide
  the lighter stripe across from right to left.
- When the data arrives, `cardContainer.textContent = ""` removes the
  placeholders, and the real cards are added.

### 2. `fetchWithRetry()`
- Tries the request up to 3 times.
- Between tries, `await wait(1000)` pauses 1 second (a Promise wrapping
  `setTimeout`, so `await` can pause the async function).
- Shows "Attempt 2 of 3..." in the status while retrying.
- Throws immediately on 404, because asking again gives the same answer.
  Other failures (network errors, 5xx) are worth retrying.
- After the 3rd failure, `throw error` sends the error to `loadUser`'s
  `catch`.

### 3. Empty state
- If the array is empty (`response.length === 0`), "No users found" is shown.
- The request succeeded (status 200), so this is not an error.

### 4. Error state and Retry button
- On failure, the skeleton is cleared and the error message shows in
  `#status`.
- A Retry button is added to the page. Clicking it calls `loadUser`
  again, which shows the skeleton and tries again.

### How to test
1. Click Load → skeleton, then 10 cards.
2. Change the URL to `/usersxyz` → error straight away, no retries.
3. Change the URL to `jsonplaceholder.invalid/users` → "Attempt 2 of 3...",
   "Attempt 3 of 3...", then error and Retry button.
4. Click Retry → skeleton, then cards.
5. Change the URL to `/users?username=nobody` → "No users found".



## Day 30 - Mini Project: GitHub User Search App

**Live URL:** https://nandana-kr.github.io/Bitpixel-learning/github-js/

A page that searches for a GitHub user by username and shows their profile.

### Features
- Search any GitHub username
- Profile card with photo, name, bio, followers, repository count and location
- Fallbacks for missing details (username if there is no name, "No bio",
  "Not specified" for location)
- Last 5 successful searches saved with `localStorage`, shown as buttons
- Skeleton loader while the request is running
- Search button disabled while loading
- Different error messages for "user not found", rate limit and other failures
- Retry button for failures where trying again can help
- Responsive layout

### Files
- `github-js/index.html` - page structure
- `github-js/style.css` - styling
- `github-js/app.js` - fetch, display and search history

### How it works
1. The input is trimmed. If it is empty, a message is shown and no request
   is made.
2. `searchUser()` disables the Search button and `showSkeleton()` adds
   placeholder boxes.
3. It calls `https://api.github.com/users/<username>` with `fetch` and
   `async`/`await`.
4. If `response.ok` is false, a message is chosen from the status code and
   the status is attached to the thrown error.
5. On success, `showUser()` builds the profile card with `createElement`
   and `textContent`.
6. `saveSearch()` moves the username to the front of the list, removes
   duplicates, keeps 5 and stores it with `JSON.stringify`.
7. `renderHistory()` creates one button for each saved name. Clicking a
   button searches that user again.
8. `finally` enables the Search button after success or failure.

### Error handling
| Case | Message | Retry button |

| 404 | User not found | No |
| 403 or 429 | Too many requests, try again later | No |
| Other server errors | Something went wrong | Yes |
| Network failure | Browser's error message | Yes |

### Styling
- CSS custom properties in `:root` for colors, spacing and fonts
- BEM class names such as `profile__avatar`
- Flexbox with `flex-wrap` so the search bar and buttons fit small screens
- Shimmer animation for the skeleton using `@keyframes`
- Visible focus outline for keyboard users
- `#status:empty` hides the message box when there is no message

### Deployment
Deployed with GitHub Pages from the `main` branch (set up on Day 7).
Merging into `main` updates the live site.

### How to test
1. Search `sindresorhus` - the profile card appears.
2. Search `test` - the username is shown as the heading.
3. Click Search with an empty box - "Please enter a username".
4. Search a username that does not exist - "User not found", no Retry.
5. Set the network to Offline and search - error and Retry button.
6. Go back online and click Retry - the profile card appears.
7. Set the network to Slow 4G and search - skeleton shows and the Search
   button is disabled.
8. Refresh the page - recent searches are still there.

## Day 31 - TypeScript Fundamentals

### TypeScript setup

```powershell
npm init -y
npm install -D typescript
npx tsc --init
```

### What I did

- Configured TypeScript and compiled `app.ts` to JavaScript.
- Practised typing variables, arrays and objects.
- Added parameter and return types to functions for greetings, addition, uppercase conversion, summing prices and checking even numbers.
- Tried passing a string to a function that expects a number and read the compiler error.

### What I learned

- TypeScript checks function arguments and return values before the code runs.
- `number[]` describes an array of numbers, and `boolean[]` describes an array of `true` or `false` values.
- `?` marks a property or parameter as optional, such as a user's `role` or the `age` parameter in `greet()`.
- `noEmitOnError` stops TypeScript from writing new JavaScript when compilation reports an error.



## Day 32 - Interfaces, Types, Enums and Generics

### What I did

- Defined `Product` and `Supplier` interfaces with `readonly` IDs.
- Used `extends` to add a discount field to `Product` and `&` to combine `UserProfile` with a role.
- Defined a `MembershipStatus` enum with active, pending and expired statuses.
- Wrote generic functions to find products and suppliers by ID or name.

### What I covered

- `readonly` prevents a property from being reassigned.
- A generic function can work with both products and suppliers. A constraint can require a field such as `id` or `name`.
- `SearchResult<T>` uses the same format for both searches, with a list of matches and a count.
- `keyof` gives the valid property names of a type, such as `name` and `price` for `Product`.

## Day 33 - TypeScript Modules and Structure

Refactored the product and supplier examples in `typescript-day31/`
into reusable modules.

### Files

- `models.ts` - defines the types for products, suppliers and search results.
- `sampleData.ts` - stores the sample products and suppliers.
- `helpers.ts` - finds a product or supplier by ID.
- `search.ts` - searches by name and returns the matches and their count.
- `pricing.ts` - calculates the price after a discount.
- `app.ts` - imports the modules and runs the examples.
- `package.json` - sets the folder to use ES modules.

### Imports and exports

Used `export default` and `import` to share functions and data between
files. Used `import type` to share interfaces.

## Day 34 - Union Types, Guards and Utility Types

Practised type narrowing and utility types with checkout examples in
`type-narrowing-ts/app.ts`.

### Union types and guards

- **Orders** - combined delivery and pickup into an `Order` union.
  Checking `method` determines whether to show the delivery address
  or the pickup store.
- **Coupons** - used `typeof` and `in` to check discount inputs, equality
  checks to handle missing or expired coupons, and a truthiness check
  to handle a blank coupon code.
- **Payments** - used `instanceof` to tell card and cash payments apart
  and print the matching receipt message.

### Utility types

- **Partial** - makes fields optional. A coupon update can include just
  the new discount percentage.
- **Pick** - keeps selected fields. The receipt uses the coupon code
  and discount.
- **Omit** - leaves out selected fields. The coupon status summary
  leaves out the code and discount.
- **Record** - defines what type of value each key stores. The discount
  lookup uses coupon codes as keys and percentages as values.
- **Required** - makes optional fields mandatory. The shipping label
  function requires a delivery order with a postal code.

  ## Day 35 - Mini Project: TypeScript Notes App

**Live URL:** https://nandana-kr.github.io/Bitpixel-learning/notes-app/

Built a browser-based notes app in `notes-app/`. Users can add, edit
and delete notes. The app saves changes in `localStorage` and restores
the notes after a refresh.

### Files

- `index.html` - contains the writing area and notes list.
- `style.css` - adds spacing, note numbers and a responsive layout.
- `app.ts` - handles button clicks and displays new and restored notes.
- `notes.ts` - creates, updates and deletes notes by ID.
- `storage.ts` - saves and loads notes using `localStorage`.


### What I covered

- Used a `Note` interface to give each note an ID and text.
- Split the app into TypeScript modules for the page, note logic and storage.
- Used `map()` to update a note and `filter()` to delete a note by ID.
- Reused `displayNote()` to show both new notes and notes restored after a refresh.
- Used `localStorage` to keep changes after a refresh.
- Set the next note ID using the highest saved ID so new notes get unique IDs.

### How to test

1. Add two different notes. Both should appear in the list.
2. Edit the second note and click **Save**. Its text should change, and
   the list should still contain two notes.
3. Refresh the page. Both notes should reappear with the edited text saved.
4. Add a new note after refreshing, then delete it. The first two notes
   should stay in the list, and the deleted note should stay gone after
   another refresh.
5. Try adding a blank note or one with only spaces. Nothing should be added.
6. At a phone width, add a long note. The text should wrap without
   sideways scrolling, and both buttons should remain usable.


# Day 36-37 – Product Cards with React and TypeScript

A product catalog that displays a laptop, a desktop, and headphones. Each card shows the product image, title, brand, and price in rupees.

## What I practiced

- Defining a `Product` interface with an optional `brand` field.
- Passing a typed array of products from `App` to `ProductCard`.
- Rendering cards with `.map()` and using product IDs as React keys.
- Showing fallback text when a product has no brand.
- Passing an `onAddToCart` callback that logs the selected product to the browser console.

## Run locally

From the repository root:

```bash
cd product-cards-day37
npm install
npm run dev
```

# Day 38 – React Counter Dashboard

A React and TypeScript dashboard with two independent counters. Each counter has increment, decrement, and reset buttons. Each card displays the value of its matching counter.

## What I practiced

- Using `useState` to manage two separate counter values.
- Lifting state into `App` so each `Counter` and its matching `Card` can share a value.
- Reusing the same `Counter` component with a different value and setter.
- Practicing prop drilling by passing `count` from `App` through `Card` to `InnerCard`.

# Counter Dashboard using Context API

A React and TypeScript project demonstrating shared state management using the Context API.

## Features

- Two independent counters
- Increment, decrement and reset operations
- Real-time count updates in nested components
- Shared state using Context API

## Concepts Learned

- createContext
- Context Provider
- useContext
- Managing independent state with multiple providers
- Avoiding prop drilling


# Day-39 Student Registration Form

A React and TypeScript application demonstrating event handling, controlled inputs and form validation.

## Features

- Name, email and phone number inputs
- Gender selection using radio buttons
- Course selection using a dropdown
- Custom form validation
- Conditional error messages
- Registration success message
- Automatic form reset

## Concepts Learned

- React event handling
- onChange and onSubmit
- Controlled components
- useState
- event.preventDefault()
- Regular expressions for validation
- Conditional rendering

# Day 40 – React Task Manager
## Live Demo
https://task-manager-react-o4r6.vercel.app/

A React and TypeScript application demonstrating CRUD operations, component communication, state management and localStorage.

## Features

- Add, display, edit and delete tasks
- Mark tasks as completed or pending
- Form validation
- Persistent data using localStorage
- Responsive layout
- Deployment using Vercel

## How to Test

1. Add multiple tasks and verify they appear in the list.
2. Edit a task and save the updated title.
3. Delete a task and verify it disappears.
4. Check and uncheck tasks to change their status.
5. Submit an empty task to test validation.
6. Refresh the page and verify saved tasks are restored.
7. Test the layout on desktop and mobile screens.



