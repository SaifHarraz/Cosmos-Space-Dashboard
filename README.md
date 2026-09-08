# COSMOS Space Dashboard

A beautiful, interactive, single-page application built with HTML, CSS (Tailwind), and vanilla JavaScript. It consumes real-time APIs to provide a comprehensive look into our solar system, current space launches, and NASA's daily celestial highlights.

## Features

- **Today in Space**: Displays NASA's Astronomy Picture of the Day (APOD) with interactive date picking so you can explore historical images and videos.
- **Solar System Explorer**: dynamically fetches and renders detailed facts, properties, and imagery for all celestial bodies. Automatically categorizes planets (Terrestrial, Gas Giants, Ice Giants) and allows deep-dive inspection.
- **Launches**: Connects to the SpaceDevs API to list upcoming global rocket launches, displaying mission details, launch providers, launchpads, rockets, and dynamic countdowns for featured missions.

## Technologies Used

- **HTML5 & CSS3**: Powered by the Tailwind CSS framework via CDN for rapid UI styling and responsiveness.
- **JavaScript (Vanilla)**: Handles the routing via a tab-based system, manages DOM updates natively, and coordinates all asynchronous data fetching utilizing modern ES modules.
- **NASA APOD API**: Provides the daily featured space imagery and information.
- **Solar System OpenData API**: Supplies comprehensive, scientifically accurate data on planetary bodies.
- **TheSpaceDevs API**: Serves up-to-date scheduling and details for worldwide spaceflight launches.

## Setup & Installation

1. Clone or download this repository.
2. Since it relies heavily on ES modules and standard web APIs, it must be served over http or https (not directly from the file system ile://).
3. You can use any local web server. For example, using Python or Node.js:
   - **VS Code**: Use the "Live Server" extension.
   - **Node.js (npx)**: Run 
px serve in the project directory.
   - **Python**: Run python -m http.server 8000 or python3 -m http.server 8000.
4. Open the provided localhost URL in your web browser.

## Customization

The dashboard relies on specific environment APIs. By default, it uses a generic NASA API key. If you plan to heavily use or extend the APOD functionality, you should replace the API_KEY variable inside ssets/js/render.js with your own personal key from [api.nasa.gov](https://api.nasa.gov/).

## File Structure

- index.html: Main application entry point containing layout skeleton and tab containers.
- ssets/css/style.css: Custom CSS styling to complement Tailwind (includes custom scrollbars, animations, and input overrides).
- ssets/images/: Stores planetary assets, branding logos, and image fallbacks.
- ssets/js/index.js: Main application script responsible for sidebar toggling, UI interactions, date logic, and tab routing.
- ssets/js/render.js: Contains all the heavy lifting for API communication, state management, UI mapping, and DOM construction logic.
