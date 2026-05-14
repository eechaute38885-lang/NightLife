const venues = [
  {
    id: "marquee",
    type: "club",
    name: "MARQUEE",
    rank: 1,
    score: 9.4,
    crowd: "Popping",
    density: 9,
    queue: "20 min",
    music: "Electronic",
    price: "$45",
    distance: "0.8 km",
    trend: "+18%",
    event: "Guest DJ at 12:30 AM",
    hero: "linear-gradient(135deg, #3b0764, #7c3aed 52%, #111827)",
    photos: ["Main room packed", "Laser show", "VIP tables"],
    reviews: [
      ["@sienna", "Floor is full but still moving fast. Worth the queue."],
      ["@kai", "Electronic set is actually good tonight."],
      ["@mira", "Best energy before 1 AM."],
    ],
  },
  {
    id: "avenue",
    type: "club",
    name: "Avenue",
    rank: 2,
    score: 8.9,
    crowd: "Popping",
    density: 8,
    queue: "15 min",
    music: "Hip-hop",
    price: "$35",
    distance: "1.1 km",
    trend: "+11%",
    event: "Open format after midnight",
    hero: "linear-gradient(135deg, #1f1147, #be185d 54%, #020617)",
    photos: ["Bar line moving", "Full dance floor", "Birthday tables"],
    reviews: [
      ["@reece", "Hip-hop room is the move right now."],
      ["@talia", "Queue looks long but it is moving."],
      ["@jon", "Crowd is mixed and fun."],
    ],
  },
  {
    id: "zouk",
    type: "club",
    name: "Zouk",
    rank: 3,
    score: 8.4,
    crowd: "Mid",
    density: 7,
    queue: "10 min",
    music: "House",
    price: "$40",
    distance: "1.7 km",
    trend: "+7%",
    event: "House night",
    hero: "linear-gradient(135deg, #111827, #4c1d95 52%, #064e3b)",
    photos: ["House room", "Short queue", "Stage lights"],
    reviews: [
      ["@anya", "Not maxed yet but building quickly."],
      ["@drew", "House room has space to dance."],
      ["@liam", "Good if you want less chaos."],
    ],
  },
  {
    id: "atlas",
    type: "bar",
    name: "Atlas Bar",
    rank: 1,
    score: 8.8,
    crowd: "Popping",
    density: 8,
    queue: "5 min",
    music: "Jazz",
    price: "$28",
    distance: "0.6 km",
    trend: "+9%",
    event: "Late cocktail menu",
    hero: "linear-gradient(135deg, #422006, #6d28d9 52%, #0f172a)",
    photos: ["Cocktail bar", "Seated crowd", "Gold room"],
    reviews: [
      ["@nina", "Busy but calm. Easy date spot."],
      ["@adam", "No real queue right now."],
      ["@maya", "Music is chill, drinks are fast."],
    ],
  },
  {
    id: "potato-head",
    type: "bar",
    name: "Potato Head",
    rank: 2,
    score: 8.2,
    crowd: "Mid",
    density: 6,
    queue: "0 min",
    music: "Afrobeats",
    price: "$22",
    distance: "2.3 km",
    trend: "+5%",
    event: "Rooftop open",
    hero: "linear-gradient(135deg, #14532d, #7e22ce 54%, #020617)",
    photos: ["Rooftop view", "Group tables", "DJ corner"],
    reviews: [
      ["@jo", "Rooftop has space and good music."],
      ["@sam", "No queue. Good pregame stop."],
      ["@elle", "Afrobeats set started."],
    ],
  },
];

const genres = [
  "House",
  "Electronic",
  "Hip-hop",
  "R&B",
  "Afrobeats",
  "Pop",
  "Techno",
  "Bollywood",
  "More",
];

const state = {
  screen: "login",
  venueId: "marquee",
  query: "",
  filter: "all",
  reportStatus: "Popping",
  density: 8,
  selectedGenre: "Electronic",
};

const app = document.querySelector("#app");

function moneySafe(value) {
  return value.replace("$", "S$");
}

function getVenue(id = state.venueId) {
  return venues.find((venue) => venue.id === id) || venues[0];
}

function setScreen(screen) {
  state.screen = screen;
  render();
}

function openVenue(id) {
  state.venueId = id;
  setScreen("detail");
}

function navButton(screen, icon, label) {
  return `
    <button class="nav-btn ${state.screen === screen ? "is-active" : ""}" data-screen="${screen}">
      <span>${icon}</span>
      ${label}
    </button>
  `;
}

function bottomNav() {
  return `
    <nav class="bottom-nav" aria-label="Primary">
      ${navButton("home", "⌂", "Home")}
      ${navButton("search", "⌕", "Search")}
      ${navButton("report", "＋", "Report")}
      ${navButton("profile", "◉", "Profile")}
    </nav>
  `;
}

function shell(content) {
  return `
    <section class="view">
      <div class="content">${content}</div>
      ${bottomNav()}
    </section>
  `;
}

function venueCard(venue) {
  return `
    <button class="venue-card" data-venue="${venue.id}">
      <div>
        <div class="top-row">
          <h3>${venue.name}</h3>
          <span class="verified">Geo live</span>
        </div>
        <div class="meta-line">
          <span class="small-pill">${venue.crowd}</span>
          <span class="small-pill">${venue.queue}</span>
          <span class="small-pill">${venue.music}</span>
          <span class="small-pill">${moneySafe(venue.price)}</span>
        </div>
        <p class="venue-note">${venue.reviews[0][0]}: "${venue.reviews[0][1]}"</p>
      </div>
      <div class="score-ring">
        <div>
          <strong>${venue.score}</strong>
          <span>Live</span>
        </div>
      </div>
      <div class="photo-strip">
        ${venue.photos
          .map(
            (photo, index) =>
              `<span class="photo-tile" style="--tile:${photoColor(index, venue.type)}">${photo}</span>`,
          )
          .join("")}
      </div>
    </button>
  `;
}

function photoColor(index, type) {
  const clubColors = ["#4c1d95", "#7e22ce", "#111827"];
  const barColors = ["#365314", "#422006", "#312e81"];
  return type === "club" ? clubColors[index] : barColors[index];
}

function loginScreen() {
  return `
    <section class="hero">
      <div>
        <span class="brand-mark">N</span>
        <p class="eyebrow">Invite only beta</p>
        <h1>Find the night before it finds you.</h1>
        <p class="subcopy">Live crowd scores, queue time, music, entry price, and geo-verified snaps for Singapore nightlife.</p>

        <div class="hero-card">
          <ul class="hero-stats">
            <li><strong>1.5s</strong><span>Open goal</span></li>
            <li><strong>Top 5</strong><span>Clubs & bars</span></li>
            <li><strong>18+</strong><span>Members</span></li>
          </ul>
        </div>
      </div>

      <div>
        <button class="primary-btn" data-enter>Enter with invite link</button>
        <p class="legal">By signing up, you agree to NightLife's terms and confirm you are 18+.</p>
      </div>
    </section>
  `;
}

function homeScreen() {
  const clubs = venues.filter((venue) => venue.type === "club").slice(0, 5);
  const bars = venues.filter((venue) => venue.type === "bar").slice(0, 5);

  return shell(`
    <div class="top-row">
      <div>
        <p class="eyebrow">Singapore live</p>
        <h1 class="screen-title">Tonight</h1>
      </div>
      <span class="pill">Location on</span>
    </div>

    <div class="hero-card">
      <div class="top-row">
        <div>
          <strong>Best night window</strong>
          <p class="subcopy">Ambassadors are live Wed, Fri, Sat.</p>
        </div>
        <span class="pill">+18%</span>
      </div>
    </div>

    <div class="section-row">
      <h2>Top 5 Clubs</h2>
      <span class="small-pill">Score first</span>
    </div>
    <div class="venue-list">${clubs.map(venueCard).join("")}</div>

    <div class="section-row">
      <h2>Top 5 Bars</h2>
      <span class="small-pill">No dead list</span>
    </div>
    <div class="venue-list">${bars.map(venueCard).join("")}</div>
  `);
}

function searchScreen() {
  const query = state.query.trim().toLowerCase();
  const filtered = venues.filter((venue) => {
    const byType = state.filter === "all" || venue.type === state.filter;
    const haystack = `${venue.name} ${venue.type} ${venue.music} ${venue.crowd} ${venue.queue} ${venue.price}`.toLowerCase();
    return byType && (!query || haystack.includes(query));
  });

  return shell(`
    <p class="eyebrow">Intent search</p>
    <h1 class="screen-title">Find your fit</h1>
    <input class="search-box" data-search-input value="${state.query}" placeholder="Try: house music short queue" />
    <div class="tabs">
      ${["all", "club", "bar"]
        .map(
          (filter) =>
            `<button class="tab ${state.filter === filter ? "is-active" : ""}" data-filter="${filter}">${filter}</button>`,
        )
        .join("")}
    </div>

    <div class="section-row">
      <h2>${filtered.length} best matches</h2>
      <span class="small-pill">Live ranked</span>
    </div>
    <div class="venue-list">
      ${(filtered.length ? filtered : venues).map(venueCard).join("")}
    </div>
  `);
}

function detailScreen() {
  const venue = getVenue();

  return shell(`
    <div class="detail-hero" style="--hero:${venue.hero}">
      <div class="detail-top">
        <button class="back-btn" data-screen="home" aria-label="Back to home">‹</button>
        <span class="rank-pill">#${venue.rank} ${venue.type}</span>
      </div>
      <div>
        <p class="eyebrow">${venue.crowd} now</p>
        <h1>${venue.name}</h1>
        <div class="meta-line">
          <span class="small-pill">${venue.distance}</span>
          <span class="small-pill">${venue.music}</span>
          <span class="small-pill">${venue.event}</span>
        </div>
      </div>
    </div>

    <div class="metric-grid">
      <div class="metric"><span>Crowd level</span><strong>${venue.density}/10</strong></div>
      <div class="metric"><span>Live score</span><strong>${venue.score}</strong></div>
      <div class="metric"><span>Queue</span><strong>${venue.queue}</strong></div>
      <div class="metric"><span>Entry</span><strong>${moneySafe(venue.price)}</strong></div>
    </div>

    <div class="booking-card">
      <div class="top-row">
        <div>
          <strong>Book a table</strong>
          <p class="subcopy">Request a better price through NightLife.</p>
        </div>
        <span class="pill">Beta</span>
      </div>
    </div>

    <div class="manager-card">
      <strong>Manager updates</strong>
      <p class="subcopy">${venue.queue} queue, ${moneySafe(venue.price)} entry, ${venue.event.toLowerCase()}.</p>
    </div>

    <div class="section-row">
      <h2>Live photos</h2>
      <span class="verified">Camera only</span>
    </div>
    <div class="photo-strip">
      ${venue.photos
        .map(
          (photo, index) =>
            `<span class="photo-tile" style="--tile:${photoColor(index, venue.type)}">${photo}</span>`,
        )
        .join("")}
    </div>

    <div class="section-row">
      <h2>Trusted reviews</h2>
      <span class="small-pill">Max 120 chars</span>
    </div>
    ${venue.reviews.map(([user, text]) => `<article class="review"><strong>${user}<span>geo verified</span></strong><p>${text}</p></article>`).join("")}

    <button class="secondary-btn" data-screen="report" style="margin-top:14px">Post live report</button>
  `);
}

function reportScreen() {
  const venue = getVenue();

  return shell(`
    <p class="eyebrow">Geo verified contribution</p>
    <h1 class="screen-title">Report the vibe</h1>
    <p class="subcopy">One report per venue per night. Your username is public; your location is private.</p>

    <div class="notice-card" style="margin:16px 0">
      <span class="verified">Inside geofence</span>
      <div>
        <strong>${venue.name}</strong>
        <p class="subcopy">Small location circle confirmed. Posting is enabled.</p>
      </div>
    </div>

    <div class="form-grid">
      <label>
        <span class="field-label">Crowd status</span>
        <div class="status-options">
          ${["Dead", "Mid", "Popping"]
            .map(
              (status) =>
                `<button class="status-option ${state.reportStatus === status ? "is-active" : ""}" data-status="${status}">${status}</button>`,
            )
            .join("")}
        </div>
      </label>

      <label>
        <span class="field-label">Crowd density</span>
        <div class="density-control">
          <input data-density type="range" min="1" max="10" value="${state.density}" />
          <span class="density-value">${state.density}</span>
        </div>
      </label>

      <label>
        <span class="field-label">Music type</span>
        <div class="chip-row">
          ${genres
            .map(
              (genre) =>
                `<button class="chip ${state.selectedGenre === genre ? "is-active" : ""}" data-genre="${genre}">${genre}</button>`,
            )
            .join("")}
        </div>
      </label>

      <label>
        <span class="field-label">Queue time</span>
        <select class="field">
          <option>0 min</option>
          <option>10 min</option>
          <option selected>20 min</option>
          <option>30+ min</option>
        </select>
      </label>

      <label>
        <span class="field-label">Entry price</span>
        <input class="field" value="${moneySafe(venue.price)}" />
      </label>

      <label>
        <span class="field-label">Short comment</span>
        <textarea class="textarea" maxlength="120" placeholder="Max 120 characters">Packed but queue is moving.</textarea>
      </label>

      <div class="camera-card">
        <span class="camera-icon">▣</span>
        <strong>Add live snap</strong>
        <p class="subcopy">Optional. Opens camera only. Gallery access is disabled.</p>
      </div>

      <button class="primary-btn" data-screen="home">Submit live report</button>
    </div>
  `);
}

function profileScreen() {
  return shell(`
    <p class="eyebrow">Public profile</p>
    <h1 class="screen-title">Your NightLife</h1>

    <section class="profile-card" style="margin-top:18px">
      <div class="avatar">JS</div>
      <h2>@jade.sg</h2>
      <p class="subcopy">Visible username for public reviews. No social feed in MVP.</p>

      <div class="stat-grid">
        <div class="stat"><strong>12</strong><span>Reports</span></div>
        <div class="stat"><strong>3</strong><span>Streak</span></div>
        <div class="stat"><strong>98%</strong><span>Verified</span></div>
      </div>
    </section>

    <div class="section-row">
      <h2>Badges</h2>
      <span class="small-pill">Maybe</span>
    </div>
    <div class="venue-list">
      <article class="review"><strong>City Insider<span>active</span></strong><p>Earned by posting high-quality geo-verified nightlife updates.</p></article>
      <article class="review"><strong>Top Contributor This Weekend<span>locked</span></strong><p>Unlocked by reliable Friday and Saturday reports.</p></article>
      <article class="review"><strong>Ambassador Mode<span>invite</span></strong><p>Seed crowd status updates on best nights.</p></article>
    </div>
  `);
}

function bindEvents() {
  app.querySelectorAll("[data-screen]").forEach((button) => {
    button.addEventListener("click", () => setScreen(button.dataset.screen));
  });

  app.querySelectorAll("[data-venue]").forEach((button) => {
    button.addEventListener("click", () => openVenue(button.dataset.venue));
  });

  const enterButton = app.querySelector("[data-enter]");
  if (enterButton) {
    enterButton.addEventListener("click", () => setScreen("home"));
  }

  const searchInput = app.querySelector("[data-search-input]");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      state.query = event.target.value;
      render();
      const nextInput = app.querySelector("[data-search-input]");
      nextInput.focus();
      nextInput.setSelectionRange(state.query.length, state.query.length);
    });
  }

  app.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      render();
    });
  });

  app.querySelectorAll("[data-status]").forEach((button) => {
    button.addEventListener("click", () => {
      state.reportStatus = button.dataset.status;
      render();
    });
  });

  app.querySelectorAll("[data-genre]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedGenre = button.dataset.genre;
      render();
    });
  });

  const densityInput = app.querySelector("[data-density]");
  if (densityInput) {
    densityInput.addEventListener("input", (event) => {
      state.density = event.target.value;
      app.querySelector(".density-value").textContent = state.density;
    });
  }
}

function render() {
  const screens = {
    login: loginScreen,
    home: homeScreen,
    search: searchScreen,
    detail: detailScreen,
    report: reportScreen,
    profile: profileScreen,
  };

  app.innerHTML = screens[state.screen]();
  bindEvents();
}

render();
