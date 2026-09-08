export const API_KEY = "g5RtHxaMjHQaPWwUw1dXcBAUQubfsVr9fXeKsrPW";

const uiMapping = {
  mercury: { color: "#eab308", type: "Terrestrial", badgeBg: "#f9731680", badgeText: "#fb923c" },
  venus: { color: "#f97316", type: "Terrestrial", badgeBg: "#f9731680", badgeText: "#fb923c" },
  earth: { color: "#3b82f6", type: "Terrestrial", badgeBg: "#f9731680", badgeText: "#fb923c" },
  mars: { color: "#ef4444", type: "Terrestrial", badgeBg: "#f9731680", badgeText: "#fb923c" },
  jupiter: { color: "#fb923c", type: "Gas Giant", badgeBg: "#a855f780", badgeText: "#c084fc" },
  saturn: { color: "#facc15", type: "Gas Giant", badgeBg: "#a855f780", badgeText: "#c084fc" },
  uranus: { color: "#06b6d4", type: "Ice Giant", badgeBg: "#3b82f680", badgeText: "#60a5fa" },
  neptune: { color: "#2563eb", type: "Ice Giant", badgeBg: "#3b82f680", badgeText: "#60a5fa" }
};

function showLoader(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  
  Array.from(section.children).forEach(child => {
    if (child.id !== `${sectionId}-full-loader`) {
      child.style.display = "none";
    }
  });
  
  let loader = document.getElementById(`${sectionId}-full-loader`);
  if (!loader) {
    loader = document.createElement("div");
    loader.id = `${sectionId}-full-loader`;
    loader.className = "flex items-center justify-center w-full min-h-[60vh]";
    loader.innerHTML = `<i class="fas fa-spinner fa-spin text-5xl text-blue-400"></i>`;
    section.appendChild(loader);
  }
  loader.style.display = "flex";
}

function hideLoader(sectionId) {
  let loader = document.getElementById(`${sectionId}-full-loader`);
  if (loader) {
    loader.style.display = "none";
  }
  
  const section = document.getElementById(sectionId);
  if (section) {
    Array.from(section.children).forEach(child => {
      if (child.id !== `${sectionId}-full-loader`) {
        child.style.display = "";
      }
    });
  }
}

export function fetchAPOD(date) {
  showLoader("today-in-space");
  
  let url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;
  if (date) {
    url += `&date=${date}`;
  }

  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("Failed to load");
      return res.json();
    })
    .then(data => {
      const container = document.getElementById("apod-content-container");
      
      const mediaType = data.media_type === "video" ? "Video" : "Image";
      const dateFormatted = data.date || "Invalid Date";
      const title = data.title || "";
      const explanation = data.explanation || "";
      const copyrightStr = data.copyright ? `<div id="apod-copyright" class="text-xs text-slate-400 italic mb-4">&copy; Copyright: ${data.copyright.trim()}</div>` : `<div id="apod-copyright" class="text-xs text-slate-400 italic mb-4 hidden"></div>`;
      
      let hdurlButton = "";
      if (data.hdurl) {
        hdurlButton = `
          <div class="absolute bottom-6 left-6 right-6">
            <a href="${data.hdurl}" target="_blank" class="block w-full py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-colors text-center">
              <i class="fas fa-expand mr-2"></i>View Full Resolution
            </a>
          </div>
        `;
      }
      
      let mediaBlock = "";
      if (data.media_type === "video") {
        mediaBlock = `<iframe src="${data.url}" class="w-full h-full" frameborder="0" allowfullscreen></iframe>`;
      } else {
        mediaBlock = `
          <img id="apod-image" class="w-full h-full object-cover" src="${data.url}" alt="${title}" />
          <div class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            ${hdurlButton}
          </div>
        `;
      }

      container.innerHTML = `
        <div class="xl:col-span-2">
          <div id="apod-image-container" class="relative rounded-2xl overflow-hidden group h-[300px] md:h-[400px] lg:h-[600px] bg-slate-800/50 flex items-center justify-center">
            ${mediaBlock}
          </div>
        </div>
        <div class="space-y-4 md:space-y-6">
          <div class="bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6">
            <h3 id="apod-title" class="text-lg md:text-2xl font-semibold mb-3 md:mb-4">${title}</h3>
            <div class="flex items-center space-x-4 mb-4 text-sm text-slate-400">
              <span id="apod-date-detail"><i class="far fa-calendar mr-2"></i>${dateFormatted}</span>
            </div>
            <p id="apod-explanation" class="text-slate-300 leading-relaxed mb-4">${explanation}</p>
            ${copyrightStr}
          </div>
          <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
            <h4 class="font-semibold mb-3 flex items-center">
              <i class="fas fa-info-circle text-blue-400 mr-2"></i>
              Image Details
            </h4>
            <div class="space-y-3 text-sm">
              <div class="flex justify-between">
                <span class="text-slate-400">Date</span>
                <span id="apod-date-info" class="font-medium">${dateFormatted}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Media Type</span>
                <span id="apod-media-type" class="font-medium">${mediaType}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Source</span>
                <span class="font-medium">NASA APOD</span>
              </div>
            </div>
          </div>
        </div>
      `;

      if (data.date) {
        const dateInput = document.getElementById("apod-date-input");
        const dateLabel = document.querySelector("#apod-date span") || document.getElementById("apod-date");
        const dateWrapper = document.querySelector(".date-input-wrapper");
        
        if (dateInput) dateInput.value = data.date;
        
        const d = new Date(data.date + "T00:00:00");
        if (!isNaN(d.getTime())) {
          const formatted = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
          if (dateLabel) dateLabel.textContent = `Astronomy Picture of the Day - ${formatted}`;
          else if (document.getElementById("apod-date")) document.getElementById("apod-date").textContent = `Astronomy Picture of the Day - ${formatted}`;
          
          if (dateWrapper) dateWrapper.setAttribute("data-date", formatted);
        }
      }
      hideLoader("today-in-space");
    })
    .catch(err => {
      console.error("APOD Error:", err);
      const container = document.getElementById("apod-content-container");
      container.innerHTML = `
        <div class="xl:col-span-3 flex flex-col items-center justify-center p-12 bg-slate-800/50 rounded-2xl border border-slate-700">
          <i class="fas fa-triangle-exclamation text-4xl text-red-400 mb-4"></i>
          <p class="text-slate-400">Failed to load Astronomy Picture of the Day</p>
        </div>
      `;
      
      const dateLabel = document.querySelector("#apod-date span") || document.getElementById("apod-date");
      if (dateLabel) dateLabel.textContent = "Astronomy Picture of the Day - Error";
      hideLoader("today-in-space");
    });
}

let savedPlanets = [];

export function fetchPlanets() {
  showLoader("planets");

  fetch("https://solar-system-opendata-proxy.vercel.app/api/planets")
    .then(res => {
      if (!res.ok) throw new Error("Planets failed");
      return res.json();
    })
    .then(data => {
      const bodies = data.bodies.filter(b => b.isPlanet).sort((a, b) => a.semimajorAxis - b.semimajorAxis);
      savedPlanets = bodies;
      buildPlanetsUI(bodies);
      
      let earth = bodies.find(b => b.englishName === "Earth") || bodies[0];
      if (earth) updatePlanetDetail(earth);
      
      hideLoader("planets");
    })
    .catch(err => {
      console.log(err);
      hideLoader("planets");
    });
}

function buildPlanetsUI(planets) {
  const gridHtml = planets.map(p => {
    const key = p.englishName ? p.englishName.toLowerCase() : "";
    const ui = uiMapping[key] || { color: "#6b7280", type: "Planet", badgeBg: "#374151", badgeText: "#9ca3af" };
    const au = p.semimajorAxis ? (p.semimajorAxis / 149597870).toFixed(2) : "N/A";
    
    return `
      <div class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group" 
           data-name="${p.englishName}" 
           style="border-color: #334155;" 
           onmouseover="this.style.borderColor='${ui.color}80'" 
           onmouseout="this.style.borderColor='#334155'">
        <div class="relative mb-3 h-24 flex items-center justify-center">
          <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform" 
               src="./assets/images/${key}.png" 
               onerror="this.src='./assets/images/placeholder.webp'" 
               alt="${p.englishName}" />
        </div>
        <h4 class="font-semibold text-center text-sm">${p.englishName}</h4>
        <p class="text-xs text-slate-400 text-center">${au} AU</p>
      </div>
    `;
  }).join('');
  
  const tableHtml = planets.map(p => {
    const key = p.englishName ? p.englishName.toLowerCase() : "";
    const ui = uiMapping[key] || { color: "#6b7280", type: "Planet", badgeBg: "#374151", badgeText: "#9ca3af" };
    const au = p.semimajorAxis ? (p.semimajorAxis / 149597870).toFixed(2) : "N/A";
    const diameter = p.equaRadius ? (p.equaRadius * 2).toLocaleString() : "N/A";
    const earthMass = p.mass ? (p.mass.massValue * Math.pow(10, p.mass.massExponent) / 5.972e24).toFixed(3) : "N/A";
    let period = "N/A";
    if (p.sideralOrbit) {
      period = p.sideralOrbit < 365 ? `${p.sideralOrbit.toFixed(1)} days` : `${(p.sideralOrbit / 365.25).toFixed(1)} years`;
    }
    let moons = p.moons ? p.moons.length : 0;
    const rowClass = p.englishName === "Earth" ? "hover:bg-slate-800/30 transition-colors bg-blue-500/5" : "hover:bg-slate-800/30 transition-colors";
    
    return `
      <tr class="${rowClass}">
        <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
          <div class="flex items-center space-x-2 md:space-x-3">
            <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0" style="background-color: ${ui.color}"></div>
            <span class="font-semibold text-sm md:text-base whitespace-nowrap">${p.englishName}</span>
          </div>
        </td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${au}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${diameter}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${earthMass}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${period}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">${moons}</td>
        <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
          <span class="px-2 py-1 rounded text-xs" style="background-color: ${ui.badgeBg}; color: ${ui.badgeText}">${ui.type}</span>
        </td>
      </tr>
    `;
  }).join('');
  
  document.getElementById("planets-grid").innerHTML = gridHtml;
  document.getElementById("planet-comparison-tbody").innerHTML = tableHtml;
  
  document.querySelectorAll(".planet-card").forEach(card => {
    card.addEventListener("click", function() {
      const pName = this.getAttribute("data-name");
      const found = savedPlanets.find(k => k.englishName === pName);
      if (found) updatePlanetDetail(found);
    });
  });
}


function updatePlanetDetail(planet) {
  const key = planet.englishName?.toLowerCase() || "";
  const ui = uiMapping[key] || { type: "Planet" };

  let distance = "N/A";
  if (planet.semimajorAxis) {
    const distanceInMillions = planet.semimajorAxis / 1e6;
    distance =
      distanceInMillions >= 1
        ? `${distanceInMillions.toFixed(1)}M km`
        : `${planet.semimajorAxis.toLocaleString()} km`;
  }

  const radius = planet.meanRadius
    ? `${planet.meanRadius.toLocaleString()} km`
    : "N/A";

  const mass = planet.mass
    ? `${planet.mass.massValue.toFixed(2)} × 10^${planet.mass.massExponent} kg`
    : "N/A";

  const density = planet.density
    ? `${planet.density} g/cm³`
    : "N/A";

  let orbitalPeriod = "N/A";
  if (planet.sideralOrbit) {
    orbitalPeriod =
      planet.sideralOrbit < 365
        ? `${planet.sideralOrbit.toFixed(1)} days`
        : `${(planet.sideralOrbit / 365.25).toFixed(1)} years`;
  }

  let rotationPeriod = "N/A";
  if (planet.sideralRotation) {
    const hours = Math.abs(planet.sideralRotation);

    rotationPeriod =
      hours >= 24
        ? `${(hours / 24).toFixed(1)} days`
        : `${hours.toFixed(2)} hours`;
  }

  const moons = planet.moons?.length || 0;

  const gravity = planet.gravity
    ? `${planet.gravity} m/s²`
    : "N/A";

  const discoverer = planet.discoveredBy || "Known since antiquity";
  const discoveryDate = planet.discoveryDate || "Ancient";

  const volume = planet.vol
    ? `${planet.vol.volValue.toFixed(2)} × 10^${planet.vol.volExponent} km³`
    : "N/A";

  const perihelion = planet.perihelion
    ? `${(planet.perihelion / 1e6).toFixed(1)}M km`
    : "N/A";

  const aphelion = planet.aphelion
    ? `${(planet.aphelion / 1e6).toFixed(1)}M km`
    : "N/A";

  const eccentricity =
    planet.eccentricity !== null && planet.eccentricity !== undefined
      ? planet.eccentricity
      : "N/A";

  const inclination =
    planet.inclination !== null && planet.inclination !== undefined
      ? `${planet.inclination.toFixed(2)}°`
      : "N/A";

  const axialTilt =
    planet.axialTilt !== null && planet.axialTilt !== undefined
      ? `${planet.axialTilt.toFixed(2)}°`
      : "N/A";

  const temperature =
    planet.avgTemp !== null && planet.avgTemp !== undefined
      ? `${(planet.avgTemp - 273.15).toFixed(0)}°C`
      : "N/A";

  const escapeVelocity = planet.escape
    ? `${(planet.escape / 1000).toFixed(1)} km/s`
    : "N/A";

  const description =
    planet.description ||
    `${planet.englishName} is a ${ui.type.toLowerCase()} in our solar system.`;

  const container = document.getElementById("planet-detail-container");

  if (!container) return;

  container.innerHTML = `
    <div class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
      <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
        <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
          <img
            class="w-full h-full object-contain"
            src="./assets/images/${key}.png"
            onerror="this.src='./assets/images/placeholder.webp'"
            alt="${planet.englishName}"
          />
        </div>

        <div class="flex-1">
          <div class="flex items-center justify-between mb-3 md:mb-4">
            <h3 class="text-2xl md:text-3xl font-space font-bold">
              ${planet.englishName}
            </h3>

            <button class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>

          <p class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
            ${description}
          </p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
        <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
          <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <i class="fas fa-ruler text-xs"></i>
            <span>Semimajor Axis</span>
          </p>
          <p class="text-sm md:text-lg font-semibold">${distance}</p>
        </div>

        <div class="bg-slate-900/50 rounded-lg p-4">
          <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <i class="fas fa-circle"></i> Mean Radius
          </p>
          <p class="text-lg font-semibold">${radius}</p>
        </div>

        <div class="bg-slate-900/50 rounded-lg p-4">
          <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <i class="fas fa-weight"></i> Mass
          </p>
          <p class="text-lg font-semibold">${mass}</p>
        </div>

        <div class="bg-slate-900/50 rounded-lg p-4">
          <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <i class="fas fa-compress"></i> Density
          </p>
          <p class="text-lg font-semibold">${density}</p>
        </div>

        <div class="bg-slate-900/50 rounded-lg p-4">
          <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <i class="fas fa-sync-alt"></i> Orbital Period
          </p>
          <p class="text-lg font-semibold">${orbitalPeriod}</p>
        </div>

        <div class="bg-slate-900/50 rounded-lg p-4">
          <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <i class="fas fa-redo"></i> Rotation Period
          </p>
          <p class="text-lg font-semibold">${rotationPeriod}</p>
        </div>

        <div class="bg-slate-900/50 rounded-lg p-4">
          <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <i class="fas fa-moon"></i> Moons
          </p>
          <p class="text-lg font-semibold">${moons}</p>
        </div>

        <div class="bg-slate-900/50 rounded-lg p-4">
          <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
            <i class="fas fa-arrows-alt-v"></i> Gravity
          </p>
          <p class="text-lg font-semibold">${gravity}</p>
        </div>
      </div>
    </div>

    <div class="space-y-6">
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
        <h4 class="font-semibold mb-4 flex items-center">
          <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
          Discovery Info
        </h4>

        <div class="space-y-3 text-sm">
          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Discovered By</span>
            <span class="font-semibold text-right">${discoverer}</span>
          </div>

          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Discovery Date</span>
            <span class="font-semibold">${discoveryDate}</span>
          </div>

          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Body Type</span>
            <span class="font-semibold">${ui.type}</span>
          </div>

          <div class="flex justify-between items-center py-2">
            <span class="text-slate-400">Volume</span>
            <span class="font-semibold">${volume}</span>
          </div>
        </div>
      </div>

      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
        <h4 class="font-semibold mb-4 flex items-center">
          <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
          Quick Facts
        </h4>

        <ul class="space-y-3 text-sm">
          <li class="flex items-start">
            <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
            <span class="text-slate-300">Type: ${ui.type}</span>
          </li>

          <li class="flex items-start">
            <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
            <span class="text-slate-300">Surface gravity: ${gravity}</span>
          </li>

          <li class="flex items-start">
            <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
            <span class="text-slate-300">Density: ${density}</span>
          </li>
        </ul>
      </div>

      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
        <h4 class="font-semibold mb-4 flex items-center">
          <i class="fas fa-satellite text-blue-400 mr-2"></i>
          Orbital Characteristics
        </h4>

        <div class="space-y-3 text-sm">
          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Perihelion</span>
            <span class="font-semibold">${perihelion}</span>
          </div>

          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Aphelion</span>
            <span class="font-semibold">${aphelion}</span>
          </div>

          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Eccentricity</span>
            <span class="font-semibold">${eccentricity}</span>
          </div>

          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Inclination</span>
            <span class="font-semibold">${inclination}</span>
          </div>

          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Axial Tilt</span>
            <span class="font-semibold">${axialTilt}</span>
          </div>

          <div class="flex justify-between items-center py-2 border-b border-slate-700">
            <span class="text-slate-400">Avg Temp</span>
            <span class="font-semibold">${temperature}</span>
          </div>

          <div class="flex justify-between items-center py-2">
            <span class="text-slate-400">Escape Velocity</span>
            <span class="font-semibold">${escapeVelocity}</span>
          </div>
        </div>
      </div>
    </div>
  `
}

export function fetchLaunches() {
  showLoader("launches");

  fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10")
    .then(res => {
      if (!res.ok) throw new Error("Launches failed");
      return res.json();
    })
    .then(data => {
      const launches = data.results || [];
      const currentCount = launches.length;
      
      document.getElementById("launches-count").textContent = `${currentCount} Launches`;
      document.getElementById("launches-count-mobile").textContent = currentCount;

      const featuredEl = document.getElementById("featured-launch");
      const gridEl = document.getElementById("launches-grid");

      if (currentCount > 0) {
        buildFeaturedLaunch(launches[0], featuredEl);
        
        gridEl.innerHTML = launches.slice(1).map(l => buildLaunchCard(l)).join('');
      } else {
        featuredEl.innerHTML = `<p class='text-slate-400 text-center p-8'>No upcoming launches.</p>`;
        gridEl.innerHTML = "";
      }
      hideLoader("launches");
    })
    .catch(err => {
      console.log(err);
      hideLoader("launches");
    });
}

function buildFeaturedLaunch(launch, container) {
  let status = (launch.status && launch.status.abbrev) ? launch.status.abbrev : "TBD";
  let provider = (launch.launch_service_provider && launch.launch_service_provider.name) ? launch.launch_service_provider.name : "Unknown";
  let rocket = (launch.rocket && launch.rocket.configuration && launch.rocket.configuration.name) ? launch.rocket.configuration.name : "Unknown Rocket";
  
  let location = "Unknown";
  let country = "";
  if (launch.pad) {
    location = (launch.pad.location && launch.pad.location.name) ? launch.pad.location.name : (launch.pad.name || "Unknown");
    country = (launch.pad.country && launch.pad.country.name) ? launch.pad.country.name : "";
  }
  
  let description = (launch.mission && launch.mission.description) ? launch.mission.description : "Details to be announced.";
  let imgUrl = (launch.image && launch.image.image_url) ? launch.image.image_url : "./assets/images/launch-placeholder.png";
  
  let launchDate = "TBD";
  let launchTime = "TBD";
  let daysDiff = "TBD";
  
  if (launch.net) {
    const d = new Date(launch.net);
    launchDate = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    launchTime = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
    
    const now = new Date();
    const diffDays = Math.ceil((d - now) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) daysDiff = "Launched";
    else if (diffDays === 0) daysDiff = "Today";
    else daysDiff = diffDays;
  }

  let labelText = (daysDiff === "Launched" || daysDiff === "Today") ? "" : "Days Until Launch";
  let cLabel = country ? country : "N/A";

  container.innerHTML = `
    <div class="relative bg-slate-800/30 hover:bg-slate-800/60 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
      <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
        
        <div class="flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"><i class="fas fa-star"></i> Featured Launch</span>
              <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">${status}</span>
            </div>
            <h3 class="text-3xl font-bold mb-3 leading-tight">${launch.name}</h3>
            <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
              <div class="flex items-center gap-2"><i class="fas fa-building"></i><span>${provider}</span></div>
              <div class="flex items-center gap-2"><i class="fas fa-rocket"></i><span>${rocket}</span></div>
            </div>
            
            <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
              <i class="fas fa-clock text-2xl text-blue-400"></i>
              <div>
                <p class="text-2xl font-bold text-blue-400">${daysDiff}</p>
                <p class="text-xs text-slate-400">${labelText}</p>
              </div>
            </div>
            
            <div class="grid xl:grid-cols-2 gap-4 mb-6">
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-calendar"></i> Launch Date</p>
                <p class="font-semibold">${launchDate}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-clock"></i> Launch Time</p>
                <p class="font-semibold">${launchTime}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-location-dot"></i> Location</p>
                <p class="font-semibold text-sm">${location}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-globe"></i> Country</p>
                <p class="font-semibold">${cLabel}</p>
              </div>
            </div>
            
            <p class="text-slate-300 leading-relaxed mb-6">${description}</p>
          </div>
          
          <div class="flex flex-col md:flex-row gap-3">
            <button class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
              <i class="fas fa-circle-info"></i> View Full Details
            </button>
            <div class="icons self-end md:self-center space-x-2">
              <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"><i class="far fa-heart"></i></button>
              <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"><i class="fas fa-bell"></i></button>
            </div>
          </div>
        </div>
        
        <div class="relative">
          <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
            <img src="${imgUrl}" alt="${launch.name}" onerror="this.src='./assets/images/launch-placeholder.png'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>
        </div>
        
      </div>
    </div>
  `;
}

function buildLaunchCard(launch) {
  let status = (launch.status && launch.status.abbrev) ? launch.status.abbrev : "TBD";
  let provider = (launch.launch_service_provider && launch.launch_service_provider.name) ? launch.launch_service_provider.name : "Unknown";
  let rocket = (launch.rocket && launch.rocket.configuration && launch.rocket.configuration.name) ? launch.rocket.configuration.name : "Unknown";
  
  let location = "Unknown";
  if (launch.pad) {
    location = (launch.pad.name) ? launch.pad.name : (launch.pad.location && launch.pad.location.name ? launch.pad.location.name : "Unknown");
  }
  
  let thumbUrl = "./assets/images/launch-placeholder.png";
  if (launch.image) {
    thumbUrl = launch.image.thumbnail_url || launch.image.image_url || thumbUrl;
  }
  
  let launchDate = "TBD";
  let launchTime = "TBD";
  if (launch.net) {
    const d = new Date(launch.net);
    launchDate = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    launchTime = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
  }

  return `
    <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 hover:bg-slate-800/70 transition-all duration-300 group cursor-pointer">
      <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">
        <img src="${thumbUrl}" alt="${launch.name}" onerror="this.src='./assets/images/launch-placeholder.png'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div class="absolute top-3 right-3">
          <span class="px-3 py-1 bg-slate-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">${status}</span>
        </div>
      </div>
      
      <div class="p-5">
        <div class="mb-3">
          <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${launch.name}</h4>
          <p class="text-sm text-slate-400 flex items-center gap-2"><i class="fas fa-building text-xs"></i>${provider}</p>
        </div>
        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-2 text-sm"><i class="fas fa-calendar text-slate-500 w-4"></i><span class="text-slate-300">${launchDate}</span></div>
          <div class="flex items-center gap-2 text-sm"><i class="fas fa-clock text-slate-500 w-4"></i><span class="text-slate-300">${launchTime}</span></div>
          <div class="flex items-center gap-2 text-sm"><i class="fas fa-rocket text-slate-500 w-4"></i><span class="text-slate-300">${rocket}</span></div>
          <div class="flex items-center gap-2 text-sm"><i class="fas fa-map-marker-alt text-slate-500 w-4"></i><span class="text-slate-300 line-clamp-1">${location}</span></div>
        </div>
      </div>
    </div>
  `;
}


