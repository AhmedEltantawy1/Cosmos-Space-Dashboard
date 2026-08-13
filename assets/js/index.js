// async function getTodayInSpace(date) {
//   let response = await fetch(
//     "https://api.nasa.gov/planetary/apod?api_key=joe1tnHhcn1ObLQbL5ky1AeM452cZqQfuTwJhx1s&date=" +
//       date,
//   );
//   response = await response.json();
//   console.log(response);

//   displayTodayInSpace(response)
// }

// const date = new Date().toISOString().split('T')[0];
// getTodayInSpace(date);

// function displayTodayInSpace(data){
//     const date = new Date(data.date)
//     const articleDate = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric'})
//     document.querySelector(".date-el").innerHTML = articleDate

//     //================

//     document.querySelector("#apod-image").setAttribute("src",data.url)
//     document.querySelector("#apod-image").classList.remove("hidden")
//     document.querySelector("#apod-image").setAttribute("alt", data.title)

//     //================

//      document.querySelector("#apod-title").innerHTML = data.title;

//     //====================

//     document.querySelector("#apod-date-detail").innerHTML = data.date;
//     document.querySelector("#apod-date-info").innerHTML = data.date;
//     document.querySelector("#apod-media-type").innerHTML = data.media_type;

//     //================

//     document.querySelector("#apod-explanation").innerHTML = data.explanation;

//     //=============

//     document.querySelector("#apod-copyright").innerHTML = data.copyright;

//     //==============

//     document.querySelector("#apod-date-input").value = data.date;
//     document.querySelector("#span-date").innerHTML = data.date;

//     //===============

//     document.querySelector("#View-Full-Resolution").addEventListener("click", function(){
//         window.open( data.hdurl);
//     })

// }

//     //================

// document.querySelector("#apod-date-input").addEventListener("change", function(e){

//     document.querySelector("#span-date").innerHTML = e.target.value;

// })

//     //============

// document.querySelector("#load-date-btn").addEventListener("click", function(){
//     const selectDate = document.querySelector("#apod-date-input").value;
//     getTodayInSpace(selectDate)
// })

async function getTodayInSpace(date) {
  try {
    let response = await fetch(
      "https://api.nasa.gov/planetary/apod?api_key=joe1tnHhcn1ObLQbL5ky1AeM452cZqQfuTwJhx1s&date=" +
        date,
    );

    if (!response.ok) {
      throw new Error(`NASA API Error: ${response.status}`);
    }

    response = await response.json();

    console.log(response);

    displayTodayInSpace(response);
  } catch (error) {
    console.error("APOD Error:", error);
  }
}

// ========================================
// Get Today's Date
// ========================================

const today = new Date().toISOString().split("T")[0];

getTodayInSpace(today);

// ========================================
// Display Today In Space
// ========================================

function displayTodayInSpace(data) {
  // ================================
  // Date
  // ================================

  const date = new Date(data.date);

  const articleDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  document.querySelector(".date-el").innerHTML = articleDate;

  // ================================
  // Image
  // ================================

  const apodImage = document.querySelector("#apod-image");

  if (data.media_type === "image") {
    apodImage.setAttribute("src", data.url);

    apodImage.classList.remove("hidden");

    apodImage.setAttribute("alt", data.title);
  } else {
    apodImage.classList.add("hidden");
  }

  // ================================
  // Title
  // ================================

  document.querySelector("#apod-title").innerHTML = data.title;

  // ================================
  // Date Details
  // ================================

  document.querySelector("#apod-date-detail").innerHTML = data.date;

  document.querySelector("#apod-date-info").innerHTML = data.date;

  // ================================
  // Media Type
  // ================================

  document.querySelector("#apod-media-type").innerHTML = data.media_type;

  // ================================
  // Explanation
  // ================================

  document.querySelector("#apod-explanation").innerHTML = data.explanation;

  // ================================
  // Copyright
  // ================================

  document.querySelector("#apod-copyright").innerHTML =
    data.copyright || "NASA / Public Domain";

  // ================================
  // Date Input
  // ================================

  document.querySelector("#apod-date-input").value = data.date;

  // ================================
  // Date Button Label
  // ================================

  document.querySelector("#span-date").innerHTML = articleDate;

  // ================================
  // Full Resolution
  // ================================

  const fullResolutionButton = document.querySelector("#View-Full-Resolution");

  fullResolutionButton.onclick = function () {
    window.open(data.hdurl || data.url, "_blank");
  };
}

// ========================================
// Date Input Change
// ========================================

document
  .querySelector("#apod-date-input")
  .addEventListener("change", function (e) {
    const selectedDate = new Date(e.target.value);

    const formattedDate = selectedDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    document.querySelector("#span-date").innerHTML = formattedDate;
  });

// ========================================
// Load Selected Date
// ========================================

document.querySelector("#load-date-btn").addEventListener("click", function () {
  const selectedDate = document.querySelector("#apod-date-input").value;

  if (!selectedDate) {
    return;
  }

  getTodayInSpace(selectedDate);
});

// ========================================
// Today Button
// ========================================

document
  .querySelector("#today-apod-btn")
  .addEventListener("click", function () {
    const today = new Date().toISOString().split("T")[0];

    document.querySelector("#apod-date-input").value = today;

    getTodayInSpace(today);
  });

//============================
//****************************
//=============================
//*****************************
//=============================

// ==========================================
// LAUNCHES
// ==========================================

async function getLaunches() {
  try {
    const response = await fetch(
      "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10&format=json",
    );

    if (!response.ok) {
      throw new Error("Failed to fetch launches");
    }

    const data = await response.json();

    console.log(data);

    displayLaunches(data.results);
  } catch (error) {
    console.error("Error fetching launches:", error);

    document.querySelector("#featured-launch").innerHTML = `
      <div class="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
        <p class="text-red-400">
          Failed to load launches. Please try again later.
        </p>
      </div>
    `;

    document.querySelector("#launches-grid").innerHTML = "";
  }
}

// ==========================================
// DISPLAY LAUNCHES
// ==========================================

function displayLaunches(launches) {
  if (!launches || launches.length === 0) {
    document.querySelector("#featured-launch").innerHTML = `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
        <p class="text-slate-400">No upcoming launches found.</p>
      </div>
    `;

    document.querySelector("#launches-grid").innerHTML = "";

    return;
  }

  // ==========================================
  // UPDATE LAUNCHES COUNT
  // ==========================================

  document.querySelector("#launches-count").innerHTML =
    `${launches.length} Launches`;

  document.querySelector("#launches-count-mobile").innerHTML = launches.length;

  // ==========================================
  // FEATURED LAUNCH
  // ==========================================

  const featuredLaunch = launches[0];

  const launchDate = new Date(featuredLaunch.net);

  const formattedDate = launchDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const formattedTime = launchDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const daysUntil = Math.max(
    0,
    Math.ceil(
      (launchDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
    ),
  );

  const launchStatus = featuredLaunch.status?.name || "Unknown";

  const company =
    featuredLaunch.launch_service_provider?.name || "Unknown Provider";

  const rocket =
    featuredLaunch.rocket?.configuration?.full_name || "Unknown Rocket";

  const location = featuredLaunch.pad?.location?.name || "Unknown Location";

  const country = featuredLaunch.pad?.location?.country?.name || "Unknown";

  const description =
    featuredLaunch.mission?.description || "No mission description available.";

  const image =
    featuredLaunch.image ||
    "https://images-assets.nasa.gov/image/PIA12348/PIA12348~orig.jpg";

  document.querySelector("#featured-launch").innerHTML = `
    <div
      class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
    >

      <div
        class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
      ></div>

      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">

        <!-- LEFT SIDE -->
        <div class="flex flex-col justify-between">

          <div>

            <div class="flex items-center gap-3 mb-4">

              <span
                class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
              >
                <i class="fas fa-star"></i>
                Featured Launch
              </span>

              <span
                class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
              >
                ${launchStatus}
              </span>

            </div>


            <h3 class="text-3xl font-bold mb-3 leading-tight">
              ${featuredLaunch.name}
            </h3>


            <div
              class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
            >

              <div class="flex items-center gap-2">
                <i class="fas fa-building"></i>
                <span>${company}</span>
              </div>

              <div class="flex items-center gap-2">
                <i class="fas fa-rocket"></i>
                <span>${rocket}</span>
              </div>

            </div>


            <!-- DAYS UNTIL -->
            <div
              class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
            >

              <i class="fas fa-clock text-2xl text-blue-400"></i>

              <div>

                <p class="text-2xl font-bold text-blue-400">
                  ${daysUntil}
                </p>

                <p class="text-xs text-slate-400">
                  Days Until Launch
                </p>

              </div>

            </div>


            <!-- DETAILS -->
            <div class="grid xl:grid-cols-2 gap-4 mb-6">

              <div class="bg-slate-900/50 rounded-xl p-4">

                <p
                  class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                >
                  <i class="fas fa-calendar"></i>
                  Launch Date
                </p>

                <p class="font-semibold">
                  ${formattedDate}
                </p>

              </div>


              <div class="bg-slate-900/50 rounded-xl p-4">

                <p
                  class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                >
                  <i class="fas fa-clock"></i>
                  Launch Time
                </p>

                <p class="font-semibold">
                  ${formattedTime} UTC
                </p>

              </div>


              <div class="bg-slate-900/50 rounded-xl p-4">

                <p
                  class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                >
                  <i class="fas fa-map-marker-alt"></i>
                  Location
                </p>

                <p class="font-semibold text-sm">
                  ${location}
                </p>

              </div>


              <div class="bg-slate-900/50 rounded-xl p-4">

                <p
                  class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                >
                  <i class="fas fa-globe"></i>
                  Country
                </p>

                <p class="font-semibold">
                  ${country}
                </p>

              </div>

            </div>


            <p class="text-slate-300 leading-relaxed mb-6">
              ${description}
            </p>

          </div>


          <div class="flex flex-col md:flex-row gap-3">

            <button
              class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
            >
              <i class="fas fa-info-circle"></i>
              View Full Details
            </button>

            <div class="icons self-end md:self-center">

              <button
                class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
              >
                <i class="far fa-heart"></i>
              </button>

              <button
                class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
              >
                <i class="fas fa-bell"></i>
              </button>

            </div>

          </div>

        </div>


        <!-- RIGHT SIDE -->
        <div class="relative">

          <div
            class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
          >

            <img
              src="${image}"
              alt="${featuredLaunch.name}"
              class="w-full h-full min-h-[400px] object-cover"
            />

            <div
              class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
            ></div>

          </div>

        </div>

      </div>

    </div>
  `;

  // ==========================================
  // ALL LAUNCHES
  // ==========================================

  const launchesGrid = document.querySelector("#launches-grid");

  launchesGrid.innerHTML = "";

  launches.forEach(function (launch) {
    const date = new Date(launch.net);

    const launchDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const launchTime = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    });

    const provider = launch.launch_service_provider?.name || "Unknown Provider";

    const rocket = launch.rocket?.configuration?.name || "Unknown Rocket";

    const location = launch.pad?.name || "Unknown Location";

    const status = launch.status?.name || "Unknown";

    const image = launch.image || "";

    const card = document.createElement("div");

    card.className =
      "bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer";

    card.innerHTML = `

      <!-- IMAGE -->

      <div
        class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden"
      >

        ${
          image
            ? `
              <img
                src="${image}"
                alt="${launch.name}"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            `
            : `
              <i class="fas fa-rocket text-5xl text-slate-700"></i>
            `
        }


        <div class="absolute top-3 right-3">

          <span
            class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
          >
            ${status}
          </span>

        </div>

      </div>


      <!-- CONTENT -->

      <div class="p-5">

        <div class="mb-3">

          <h4
            class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
          >
            ${launch.name}
          </h4>


          <p
            class="text-sm text-slate-400 flex items-center gap-2"
          >

            <i class="fas fa-building text-xs"></i>

            ${provider}

          </p>

        </div>


        <div class="space-y-2 mb-4">

          <div class="flex items-center gap-2 text-sm">

            <i class="fas fa-calendar text-slate-500 w-4"></i>

            <span class="text-slate-300">
              ${launchDate}
            </span>

          </div>


          <div class="flex items-center gap-2 text-sm">

            <i class="fas fa-clock text-slate-500 w-4"></i>

            <span class="text-slate-300">
              ${launchTime} UTC
            </span>

          </div>


          <div class="flex items-center gap-2 text-sm">

            <i class="fas fa-rocket text-slate-500 w-4"></i>

            <span class="text-slate-300 line-clamp-1">
              ${rocket}
            </span>

          </div>


          <div class="flex items-center gap-2 text-sm">

            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>

            <span class="text-slate-300 line-clamp-1">
              ${location}
            </span>

          </div>

        </div>


        <div
          class="flex items-center gap-2 pt-4 border-t border-slate-700"
        >

          <button
            class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
          >
            Details
          </button>


          <button
            class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
          >

            <i class="far fa-heart"></i>

          </button>

        </div>

      </div>
    `;

    launchesGrid.appendChild(card);
  });
}

// ==========================================
// NAVIGATION
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll(".app-section");

navLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const sectionId = link.getAttribute("data-section");

    // Hide all sections

    sections.forEach(function (section) {
      section.classList.add("hidden");
    });

    // Show selected section

    document.getElementById(sectionId).classList.remove("hidden");

    // Active link

    navLinks.forEach(function (navLink) {
      navLink.classList.remove("bg-blue-500/10", "text-blue-400");

      navLink.classList.add("text-slate-300");
    });

    link.classList.add("bg-blue-500/10", "text-blue-400");

    link.classList.remove("text-slate-300");
  });
});

// ==========================================
// GET LAUNCHES
// ==========================================

getLaunches();

//============================
//****************************
//=============================
//*****************************
//=============================









// ============================================================
// PLANETS
// ============================================================

// API
const PLANETS_API =
  "https://solar-system-opendata-proxy.vercel.app/api/planets";

// Store planets
let planetsData = [];


// ============================================================
// PLANET COLORS
// ============================================================

const planetColors = {
  Mercury: "#eab308",
  Venus: "#f97316",
  Earth: "#3b82f6",
  Mars: "#ef4444",
  Jupiter: "#fb923c",
  Saturn: "#facc15",
  Uranus: "#06b6d4",
  Neptune: "#2563eb",
};


// ============================================================
// PLANET ORDER
// ============================================================

const planetOrder = [
  "Mercury",
  "Venus",
  "Earth",
  "Mars",
  "Jupiter",
  "Saturn",
  "Uranus",
  "Neptune",
];


// ============================================================
// DOM ELEMENTS - PLANET DETAILS
// ============================================================

const planetCards =
  document.querySelectorAll(".planet-card");

const planetDetailImage =
  document.getElementById("planet-detail-image");

const planetDetailName =
  document.getElementById("planet-detail-name");

const planetDetailDescription =
  document.getElementById("planet-detail-description");

const planetDistance =
  document.getElementById("planet-distance");

const planetRadius =
  document.getElementById("planet-radius");

const planetMass =
  document.getElementById("planet-mass");

const planetDensity =
  document.getElementById("planet-density");

const planetOrbitalPeriod =
  document.getElementById("planet-orbital-period");

const planetRotation =
  document.getElementById("planet-rotation");

const planetMoons =
  document.getElementById("planet-moons");

const planetGravity =
  document.getElementById("planet-gravity");

const planetDiscoverer =
  document.getElementById("planet-discoverer");

const planetDiscoveryDate =
  document.getElementById("planet-discovery-date");

const planetBodyType =
  document.getElementById("planet-body-type");

const planetVolume =
  document.getElementById("planet-volume");

const planetFacts =
  document.getElementById("planet-facts");

const planetPerihelion =
  document.getElementById("planet-perihelion");

const planetAphelion =
  document.getElementById("planet-aphelion");

const planetEccentricity =
  document.getElementById("planet-eccentricity");

const planetInclination =
  document.getElementById("planet-inclination");

const planetAxialTilt =
  document.getElementById("planet-axial-tilt");

const planetTemp =
  document.getElementById("planet-temp");

const planetEscape =
  document.getElementById("planet-escape");


// ============================================================
// DOM ELEMENT - COMPARISON TABLE
// ============================================================

const comparisonTbody =
  document.getElementById(
    "planet-comparison-tbody"
  );


// ============================================================
// CONSTANTS
// ============================================================

const AU_IN_KM = 149597870.7;

const EARTH_MASS_KG = 5.9722e24;


// ============================================================
// FORMAT NUMBER
// ============================================================

function formatNumber(value, decimals = 0) {

  if (
    value === null ||
    value === undefined ||
    value === "" ||
    Number.isNaN(Number(value))
  ) {
    return "Unknown";
  }

  return Number(value).toLocaleString(
    "en-US",
    {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }
  );
}


// ============================================================
// FORMAT MASS
// ============================================================

function formatMass(mass) {

  if (
    !mass ||
    mass.massValue === undefined ||
    mass.massExponent === undefined
  ) {
    return "Unknown";
  }

  return `
    ${mass.massValue} × 10^${mass.massExponent} kg
  `;
}


// ============================================================
// FORMAT VOLUME
// ============================================================

function formatVolume(volume) {

  if (
    !volume ||
    volume.volValue === undefined ||
    volume.volExponent === undefined
  ) {
    return "Unknown";
  }

  return `
    ${volume.volValue} × 10^${volume.volExponent} km³
  `;
}


// ============================================================
// GET MOONS COUNT
// ============================================================

function getMoonCount(planet) {

  if (!Array.isArray(planet.moons)) {
    return 0;
  }

  return planet.moons.length;
}


// ============================================================
// GET ORBITAL PERIOD
// ============================================================

function getOrbitalPeriod(planet) {

  if (
    planet.sideralOrbit === null ||
    planet.sideralOrbit === undefined
  ) {
    return "Unknown";
  }

  const days =
    Number(planet.sideralOrbit);

  if (days < 365.25) {

    return `${days.toFixed(1)} days`;
  }

  return `
    ${(days / 365.25).toFixed(1)} years
  `;
}


// ============================================================
// GET ROTATION
// ============================================================

function getRotation(planet) {

  if (
    planet.sideralRotation === null ||
    planet.sideralRotation === undefined
  ) {
    return "Unknown";
  }

  const rotation =
    Math.abs(Number(planet.sideralRotation));

  if (rotation < 24) {

    return `${rotation.toFixed(1)} hours`;
  }

  return `
    ${(rotation / 24).toFixed(1)} days
  `;
}


// ============================================================
// GET DISTANCE FROM SUN
// ============================================================

function getDistanceFromSun(planet) {

  if (
    planet.semimajorAxis === null ||
    planet.semimajorAxis === undefined
  ) {
    return "Unknown";
  }

  const distanceKm =
    Number(planet.semimajorAxis);

  return `
    ${formatNumber(
      Math.round(distanceKm / 1000000)
    )}M km
  `;
}


// ============================================================
// GET DISTANCE IN AU
// ============================================================

function getDistanceAU(planet) {

  if (
    planet.semimajorAxis === null ||
    planet.semimajorAxis === undefined
  ) {
    return null;
  }

  return (
    Number(planet.semimajorAxis) /
    AU_IN_KM
  );
}


// ============================================================
// GET DIAMETER
// ============================================================

function getDiameter(planet) {

  if (
    planet.meanRadius === null ||
    planet.meanRadius === undefined
  ) {
    return null;
  }

  return Number(planet.meanRadius) * 2;
}


// ============================================================
// GET MASS RELATIVE TO EARTH
// ============================================================

function getMassEarth(planet) {

  if (
    !planet.mass ||
    planet.mass.massValue === undefined ||
    planet.mass.massExponent === undefined
  ) {
    return null;
  }

  const massKg =
    Number(planet.mass.massValue) *
    Math.pow(
      10,
      Number(planet.mass.massExponent)
    );

  return (
    massKg /
    EARTH_MASS_KG
  );
}


// ============================================================
// GET PLANET NAME
// ============================================================

function getPlanetName(planet) {

  return (
    planet.englishName ||
    planet.name ||
    "Unknown"
  );
}


// ============================================================
// FIND PLANET
// ============================================================

function findPlanet(planetId) {

  if (!planetsData.length) {
    return null;
  }

  const id =
    String(planetId).toLowerCase();

  return planetsData.find(
    function (planet) {

      const apiId =
        String(
          planet.id || ""
        ).toLowerCase();

      const englishName =
        String(
          planet.englishName || ""
        ).toLowerCase();

      const name =
        String(
          planet.name || ""
        ).toLowerCase();

      // Mercury API sometimes uses "mercure"
      if (
        id === "mercury" &&
        (
          apiId === "mercure" ||
          englishName === "mercury"
        )
      ) {
        return true;
      }

      return (
        apiId === id ||
        englishName === id ||
        name === id
      );
    }
  );
}


// ============================================================
// UPDATE PLANET DETAILS
// ============================================================

function updatePlanet(planetId) {

  const planet =
    findPlanet(planetId);

  if (!planet) {

    console.error(
      `Planet "${planetId}" not found.`
    );

    return;
  }

  console.log(
    "Selected planet:",
    planet
  );


  // ==========================================================
  // MAIN INFORMATION
  // ==========================================================

  if (planetDetailImage) {

    if (planet.image) {

      planetDetailImage.src =
        planet.image;

      planetDetailImage.classList.remove(
        "hidden"
      );

    } else {

      planetDetailImage.classList.add(
        "hidden"
      );
    }

    planetDetailImage.alt =
      `${getPlanetName(planet)} planet`;
  }


  if (planetDetailName) {

    planetDetailName.textContent =
      getPlanetName(planet);
  }


  if (planetDetailDescription) {

    planetDetailDescription.textContent =
      planet.description ||
      "No description available.";
  }


  // ==========================================================
  // PHYSICAL CHARACTERISTICS
  // ==========================================================

  if (planetDistance) {

    planetDistance.textContent =
      getDistanceFromSun(planet);
  }


  if (planetRadius) {

    planetRadius.textContent =
      planet.meanRadius !== undefined
        ? `${formatNumber(
            planet.meanRadius
          )} km`
        : "Unknown";
  }


  if (planetMass) {

    planetMass.textContent =
      formatMass(planet.mass);
  }


  if (planetDensity) {

    planetDensity.textContent =
      planet.density !== undefined
        ? `${planet.density} g/cm³`
        : "Unknown";
  }


  if (planetOrbitalPeriod) {

    planetOrbitalPeriod.textContent =
      getOrbitalPeriod(planet);
  }


  if (planetRotation) {

    planetRotation.textContent =
      getRotation(planet);
  }


  if (planetMoons) {

    planetMoons.textContent =
      getMoonCount(planet);
  }


  if (planetGravity) {

    planetGravity.textContent =
      planet.gravity !== undefined
        ? `${planet.gravity} m/s²`
        : "Unknown";
  }


  // ==========================================================
  // DISCOVERY INFORMATION
  // ==========================================================

  if (planetDiscoverer) {

    planetDiscoverer.textContent =
      planet.discoveredBy ||
      "Known since antiquity";
  }


  if (planetDiscoveryDate) {

    planetDiscoveryDate.textContent =
      planet.discoveryDate ||
      "Ancient";
  }


  if (planetBodyType) {

    planetBodyType.textContent =
      planet.type ||
      planet.bodyType ||
      "Planet";
  }


  if (planetVolume) {

    planetVolume.textContent =
      formatVolume(
        planet.vol
      );
  }


  // ==========================================================
  // ORBITAL CHARACTERISTICS
  // ==========================================================

  if (planetPerihelion) {

    planetPerihelion.textContent =
      planet.perihelion !== undefined
        ? `${formatNumber(
            Math.round(
              planet.perihelion /
              1000000
            )
          )}M km`
        : "Unknown";
  }


  if (planetAphelion) {

    planetAphelion.textContent =
      planet.aphelion !== undefined
        ? `${formatNumber(
            Math.round(
              planet.aphelion /
              1000000
            )
          )}M km`
        : "Unknown";
  }


  if (planetEccentricity) {

    planetEccentricity.textContent =
      planet.eccentricity !== undefined
        ? planet.eccentricity
        : "Unknown";
  }


  if (planetInclination) {

    planetInclination.textContent =
      planet.inclination !== undefined
        ? `${planet.inclination}°`
        : "Unknown";
  }


  if (planetAxialTilt) {

    planetAxialTilt.textContent =
      planet.axialTilt !== undefined
        ? `${planet.axialTilt}°`
        : "Unknown";
  }


  if (planetTemp) {

    if (
      planet.avgTemp !== undefined
    ) {

      const celsius =
        Number(planet.avgTemp) -
        273.15;

      planetTemp.textContent =
        `${celsius.toFixed(0)}°C`;

    } else {

      planetTemp.textContent =
        "Unknown";
    }
  }


  if (planetEscape) {

    if (
      planet.escape !== undefined
    ) {

      const escapeKm =
        Number(planet.escape) /
        1000;

      planetEscape.textContent =
        `${escapeKm.toFixed(1)} km/s`;

    } else {

      planetEscape.textContent =
        "Unknown";
    }
  }


  // ==========================================================
  // QUICK FACTS
  // ==========================================================

  if (planetFacts) {

    const facts = [];

    const type =
      planet.type ||
      planet.bodyType;

    const moons =
      getMoonCount(planet);


    if (type) {

      facts.push(
        `Type: ${type}`
      );
    }


    facts.push(
      `Has ${moons} known moon${
        moons === 1 ? "" : "s"
      }`
    );


    if (
      planet.meanRadius !== undefined
    ) {

      facts.push(
        `Mean radius: ${formatNumber(
          planet.meanRadius
        )} km`
      );
    }


    if (
      planet.gravity !== undefined
    ) {

      facts.push(
        `Surface gravity: ${
          planet.gravity
        } m/s²`
      );
    }


    if (
      planet.axialTilt !== undefined
    ) {

      facts.push(
        `Axial tilt: ${
          planet.axialTilt
        }°`
      );
    }


    if (planet.description) {

      const shortDescription =
        planet.description
          .replace(/\n/g, " ")
          .split(".")[0]
          .trim();

      if (shortDescription) {

        facts.push(
          shortDescription
        );
      }
    }


    planetFacts.innerHTML =
      facts
        .map(
          function (fact) {

            return `
              <li class="flex items-start">

                <i
                  class="fas fa-check text-green-400 mt-1 mr-2"
                ></i>

                <span class="text-slate-300">
                  ${fact}
                </span>

              </li>
            `;
          }
        )
        .join("");
  }


  // ==========================================================
  // UPDATE SELECTED CARD
  // ==========================================================

  planetCards.forEach(
    function (card) {

      const cardPlanetId =
        card.dataset.planetId;

      if (
        String(cardPlanetId)
          .toLowerCase() ===
        String(planetId)
          .toLowerCase()
      ) {

        card.classList.add(
          "selected"
        );


        const color =
          getComputedStyle(card)
            .getPropertyValue(
              "--planet-color"
            )
            .trim() ||
          planetColors[
            getPlanetName(planet)
          ] ||
          "#3b82f6";


        card.style.borderColor =
          color;

        card.style.boxShadow =
          `0 0 20px ${color}30`;

      } else {

        card.classList.remove(
          "selected"
        );

        card.style.boxShadow =
          "none";

        card.style.borderColor =
          "#334155";
      }
    }
  );
}


// ============================================================
// PLANET CARDS CLICK
// ============================================================

planetCards.forEach(
  function (card) {

    card.addEventListener(
      "click",
      function () {

        const planetId =
          card.dataset.planetId;

        if (!planetId) {

          console.error(
            "Planet card doesn't have data-planet-id."
          );

          return;
        }


        console.log(
          "Selected planet:",
          planetId
        );


        updatePlanet(
          planetId
        );


        // Mobile scroll

        if (
          window.innerWidth < 1280
        ) {

          const details =
            document.getElementById(
              "planet-detail-image"
            );

          if (details) {

            details.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
          }
        }
      }
    );
  }
);


// ============================================================
// COMPARISON - TYPE STYLE
// ============================================================

function getTypeClass(type) {

  switch (type) {

    case "Terrestrial":
      return "bg-orange-500/50 text-orange-200";

    case "Gas Giant":
      return "bg-purple-500/50 text-purple-200";

    case "Ice Giant":
      return "bg-cyan-500/50 text-cyan-200";

    default:
      return "bg-blue-500/50 text-blue-200";
  }
}


// ============================================================
// CREATE COMPARISON ROW
// ============================================================

function createComparisonRow(planet) {

  const name =
    getPlanetName(planet);


  // Distance

  const distanceAU =
    getDistanceAU(planet);


  const distanceText =
    distanceAU !== null
      ? distanceAU.toFixed(2)
      : "Unknown";


  // Diameter

  const diameter =
    getDiameter(planet);


  const diameterText =
    diameter !== null
      ? formatNumber(diameter)
      : "Unknown";


  // Mass

  const massEarth =
    getMassEarth(planet);


  const massText =
    massEarth !== null
      ? massEarth.toFixed(3)
      : "Unknown";


  // Orbital Period

  const orbitalPeriod =
    getOrbitalPeriod(planet);


  // Moons

  const moons =
    getMoonCount(planet);


  // Type

  const type =
    planet.type ||
    planet.bodyType ||
    "Planet";


  // Color

  const color =
    planetColors[name] ||
    "#3b82f6";


  // Type class

  const typeClass =
    getTypeClass(type);


  // Create row

  const row =
    document.createElement("tr");


  row.className =
    "hover:bg-slate-800/30 transition-colors";


  // Highlight Earth

  if (name === "Earth") {

    row.classList.add(
      "bg-blue-500/5"
    );
  }


  row.innerHTML = `

    <td
      class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
    >

      <div
        class="flex items-center space-x-2 md:space-x-3"
      >

        <div
          class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
          style="background-color: ${color}"
        ></div>

        <span
          class="font-semibold text-sm md:text-base whitespace-nowrap"
        >
          ${name}
        </span>

      </div>

    </td>


    <td
      class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
    >
      ${distanceText}
    </td>


    <td
      class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
    >
      ${diameterText}
    </td>


    <td
      class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
    >
      ${massText}
    </td>


    <td
      class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
    >
      ${orbitalPeriod}
    </td>


    <td
      class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
    >
      ${moons}
    </td>


    <td
      class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap"
    >

      <span
        class="px-2 py-1 rounded text-xs ${typeClass}"
      >
        ${type}
      </span>

    </td>

  `;


  return row;
}


// ============================================================
// DISPLAY COMPARISON TABLE
// ============================================================

function displayPlanetComparison(
  planets
) {

  if (!comparisonTbody) {

    console.error(
      "#planet-comparison-tbody not found"
    );

    return;
  }


  // Only planets

  const onlyPlanets =
    planets.filter(
      function (planet) {

        return (
          planet.isPlanet === true
        );
      }
    );


  // Sort

  onlyPlanets.sort(
    function (a, b) {

      const nameA =
        getPlanetName(a);

      const nameB =
        getPlanetName(b);

      return (
        planetOrder.indexOf(nameA) -
        planetOrder.indexOf(nameB)
      );
    }
  );


  // Clear table

  comparisonTbody.innerHTML = "";


  // Add rows

  onlyPlanets.forEach(
    function (planet) {

      comparisonTbody.appendChild(
        createComparisonRow(
          planet
        )
      );
    }
  );


  console.log(
    "Planet comparison loaded:",
    onlyPlanets
  );
}


// ============================================================
// GET PLANETS FROM API
// ============================================================

async function getPlanets() {

  try {

    console.log(
      "Fetching planets..."
    );


    const response =
      await fetch(
        PLANETS_API
      );


    if (!response.ok) {

      throw new Error(
        `Planet API Error: ${response.status}`
      );
    }


    const data =
      await response.json();


    console.log(
      "Planets API:",
      data
    );


    if (
      !data ||
      !Array.isArray(
        data.bodies
      )
    ) {

      throw new Error(
        "Invalid API response"
      );
    }


    // Store only planets

    planetsData =
      data.bodies.filter(
        function (planet) {

          return (
            planet.isPlanet === true
          );
        }
      );


    console.log(
      "Planets loaded:",
      planetsData
    );


    // ========================================================
    // SHOW EARTH BY DEFAULT
    // ========================================================

    updatePlanet(
      "earth"
    );


    // ========================================================
    // LOAD COMPARISON TABLE
    // ========================================================

    displayPlanetComparison(
      planetsData
    );


  } catch (error) {

    console.error(
      "Error fetching planets:",
      error
    );


    // Details error

    if (planetDetailName) {

      planetDetailName.textContent =
        "Failed to load planet";
    }


    if (planetDetailDescription) {

      planetDetailDescription.textContent =
        "Unable to load planet data from API.";
    }


    // Comparison error

    if (comparisonTbody) {

      comparisonTbody.innerHTML = `

        <tr>

          <td
            colspan="7"
            class="px-6 py-10 text-center"
          >

            <p
              class="text-red-400 font-semibold"
            >
              Failed to load planet data
            </p>

            <p
              class="text-slate-500 text-sm mt-2"
            >
              ${error.message}
            </p>

          </td>

        </tr>

      `;
    }
  }
}


// ============================================================
// START PLANETS
// ============================================================

getPlanets();
