# Automation Practise App

A website for practising UI test automation that runs entirely on your own computer.
Use it with Selenium, Playwright, Cypress, WebdriverIO or any other browser automation tool.

[![Docker](https://github.com/optimist2309/automation-practise-app/actions/workflows/docker.yml/badge.svg?branch=main)](https://github.com/optimist2309/automation-practise-app/actions/workflows/docker.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-blue)
![Node.js 18+](https://img.shields.io/badge/node-18%2B-green)
![Works offline](https://img.shields.io/badge/works-offline-orange)

![Home page](docs/images/home.png)

## Why use it

- **Works offline.** After the first install it needs no internet connection: no CDNs, no external APIs, no database.
- **Stable.** It is your own copy, so there are no ads, outages or surprise redesigns to break your tests.
- **Easy to start.** Run it with Node.js or with one Docker command.
- **26 practice pages**, from simple text boxes to shadow DOM, nested iframes and dynamic waits.
- **A real login flow** with sign-up, server-side validation, sessions and a protected page.
- **Built for locators.** Elements have readable `id` and `data-testid` attributes. Hover over a card on the home page to see its locator.

## Quick start

You need [Node.js](https://nodejs.org) 18 or newer. Prefer Docker? See [Run it with Docker](#run-it-with-docker).

```bash
git clone https://github.com/optimist2309/automation-practise-app.git
cd automation-practise-app
npm install
npm start
```

Open **http://localhost:3000** and log in with the demo account:

| Email | Password |
|---|---|
| `testuser@example.com` | `Test@1234` |

## Run it with Docker

If you have [Docker](https://docs.docker.com/get-docker/), you don't need Node.js. From the project folder:

```bash
docker compose up -d
```

Open **http://localhost:3000**. The first run downloads what it needs, and later runs work offline.

| Task | Command |
|---|---|
| Use another port | `PORT=4000 docker compose up -d` |
| See the logs | `docker compose logs -f` |
| Stop the app and keep its data | `docker compose down` |
| Stop the app and delete all accounts and uploads | `docker compose down -v` |
| Rebuild after changing or updating the code | `docker compose up -d --build` |

In Windows PowerShell, set the port first: `$env:PORT=4000; docker compose up -d`.

If your browser also runs in a container, such as Selenium Grid, `localhost` means that container. With Docker Desktop, use `http://host.docker.internal:3000` in your tests instead.

## Run it offline

These steps are for running with Node.js.

**On the same computer:** you only need the internet for `git clone` and `npm install`. After that, `npm start` works without a connection.

**On a computer with no internet:** run `npm install` on a connected computer, then copy the whole folder, including `node_modules`, to the other one. Node.js must be installed there. Then run `npm start`.

**For other devices on your network:** find your computer's IP address and open `http://<your-ip>:3000` on the other device. Your firewall may ask you to allow it.

> [!WARNING]
> This app is for local practice. Don't put it on the public internet: the demo password is published here, and anyone who can reach the app can upload files to it.

## Practice pages

The links work while the app is running.

### Forms

| Page | What you can practise |
|---|---|
| [Text Box](http://localhost:3000/elements/text-box) | Text, email, password, number, textarea, readonly & disabled inputs |
| [Checkbox](http://localhost:3000/elements/checkbox) | Single, group, select-all and disabled checkboxes |
| [Radio Button](http://localhost:3000/elements/radio-button) | Radio groups including a disabled option |
| [Dropdown](http://localhost:3000/elements/dropdown) | Single select, multi-select, grouped and custom dropdowns |
| [Auto Complete](http://localhost:3000/elements/autocomplete) | Type-ahead suggestions list |
| [Date Picker](http://localhost:3000/elements/date-picker) | Native date, time, datetime and a custom calendar |
| [Practice Form](http://localhost:3000/elements/practice-form) | A full registration form with validation |

### Interactions

| Page | What you can practise |
|---|---|
| [Buttons](http://localhost:3000/elements/buttons) | Click, double-click, right-click and delayed-enable buttons |
| [Context Menu](http://localhost:3000/elements/context-menu) | Right-click area with a custom menu |
| [Links](http://localhost:3000/elements/links) | New-tab links, API links and HTTP status codes |
| [Alerts](http://localhost:3000/elements/alerts) | JS alert, confirm, prompt and delayed alerts |
| [Frames](http://localhost:3000/elements/frames) | iFrames and nested iFrames |
| [Browser Windows](http://localhost:3000/elements/windows) | New tab, new window and message window |
| [Modal Dialogs](http://localhost:3000/elements/modal) | Small and large modal dialogs |
| [Drag and Drop](http://localhost:3000/elements/drag-drop) | Droppable target and a sortable list |
| [Mouse Hover](http://localhost:3000/elements/mouse-hover) | Hover menus and tooltips |
| [Keyboard Actions](http://localhost:3000/elements/keyboard) | Key press detection and shortcuts |
| [Slider & Progress](http://localhost:3000/elements/slider) | Range slider and a progress bar |

### Advanced

| Page | What you can practise |
|---|---|
| [Web Table](http://localhost:3000/elements/web-table) | Static table + dynamic table with search, sort, paging, CRUD |
| [Dynamic Elements & Waits](http://localhost:3000/elements/dynamic-elements) | Delayed, disappearing, dynamic-ID and AJAX elements |
| [File Upload](http://localhost:3000/elements/file-upload) | Single and multiple file upload |
| [File Download](http://localhost:3000/elements/file-download) | Download text, CSV and JSON files |
| [Shadow DOM](http://localhost:3000/elements/shadow-dom) | Elements inside open and nested shadow roots |
| [Scroll](http://localhost:3000/elements/infinite-scroll) | Infinite scroll and scroll-into-view |
| [Broken Links & Images](http://localhost:3000/elements/broken-images) | Find broken images and links |
| [Tabs & Accordion](http://localhost:3000/elements/tabs-accordion) | Tab panels and collapsible sections |

### Login and sign-up

| Page | What to test |
|---|---|
| `/signup` | Error message for each field (`#<field>-error`), duplicate email, password strength |
| `/login` | Wrong credentials, show/hide password, "remember me", return to the page you came from |
| `/dashboard` | Redirects to `/login` when you are logged out |
| Logout button | Ends the session and shows a confirmation message |

### Helper endpoints

| Endpoint | What it does |
|---|---|
| `/status/:code` | Returns the HTTP status you ask for, such as `/status/404`. 3xx codes redirect. |
| `/api/delay?ms=3000` | Returns JSON after a delay of up to 10 seconds |
| `/download/:file` | Downloads `sample.txt`, `sample.csv` or `sample.json` |

![Context menu page](docs/images/context-menu.png)

## Example tests

Start the app first, then run these from your own test project.

### Playwright (JavaScript)

```js
// login.spec.js
const { test, expect } = require('@playwright/test');

test('user can log in', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.getByTestId('login-email').fill('testuser@example.com');
  await page.getByTestId('login-password').fill('Test@1234');
  await page.getByTestId('login-btn').click();

  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByTestId('welcome-message')).toHaveText('Welcome, Test User!');
});
```

### Selenium (Python)

```python
# test_context_menu.py
from selenium import webdriver
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait


def test_choose_delete_from_context_menu():
    driver = webdriver.Chrome()
    try:
        driver.get("http://localhost:3000/elements/context-menu")
        area = driver.find_element(By.ID, "context-area")
        ActionChains(driver).context_click(area).perform()

        delete = WebDriverWait(driver, 5).until(
            EC.element_to_be_clickable((By.ID, "context-delete"))
        )
        delete.click()

        assert driver.find_element(By.ID, "context-result").text == "Delete"
    finally:
        driver.quit()
```

## Configuration

Both settings are optional environment variables, and both work with Node.js and Docker.

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | Port the app runs on |
| `SESSION_SECRET` | A development value | Key used to sign session cookies |

To use another port:

```bash
PORT=4000 npm start                  # macOS and Linux
$env:PORT=4000; npm start            # Windows PowerShell
```

**Reset the data:** with Docker, run `docker compose down -v`. Without it, stop the app, delete `data/users.json` and start it again. The demo account is created again automatically. Uploaded files are kept in `uploads/` and can be deleted at any time.

## Project structure

```
index.js                 starts the server
src/app.js               Express setup, sessions, error pages
src/db.js                user accounts, stored in a JSON file
src/pages.js             list of practice pages (sidebar, home page and routes)
src/routes/auth.js       sign-up, login, logout, dashboard
src/routes/elements.js   practice pages, uploads, downloads, helper endpoints
views/                   EJS templates
public/                  CSS, images and sample files
Dockerfile, compose.yaml Docker setup
```

Built with Express 5, EJS, express-session, bcryptjs and multer. The browser code is plain JavaScript, so there is no build step.

## Contributing

Ideas and fixes are welcome: open an issue or a pull request.

To add a practice page:

1. Add an entry to `src/pages.js`.
2. Create `views/elements/<slug>.ejs`. The sidebar, home page and route pick it up automatically.
3. Give each interactive element an `id` and a matching `data-testid`.

Use `npm run dev` while you work: the server restarts when you change its code.

## License

[MIT](LICENSE)
