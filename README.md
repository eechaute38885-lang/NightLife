# NightLife

NightLife is a mobile app concept for discovering which clubs and bars are active right now. It focuses on live, geo-verified crowd reports, short reviews, queue and entry information, and curated top venue lists for Singapore nightlife.

## iPhone Prototype

This repository includes a no-dependency iPhone-screen prototype:

- `index.html`
- `styles.css`
- `app.js`

Open `index.html` in a browser, or run:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

The prototype includes:

- Invite-only 18+ login screen.
- Home screen with Top 5 Clubs and Top 5 Bars.
- Intent search for genre, queue, crowd, price, and venue type.
- Venue detail screen with live score, music type, queue, entry, photos, reviews, manager updates, and table booking CTA.
- Geo-verified live report screen with Dead/Mid/Popping, 1-10 crowd density, camera-only optional snap, queue time, entry price, and music type.
- Lightweight profile screen without social feed or friend search.

## Product Positioning

NightLife helps Gen Z users decide where to go tonight without relying on stale venue marketing or long social media searches.

Core promise:

- Show the best currently active venues, not every venue.
- Make live reports quick enough for nightlife users.
- Keep updates geo-verified so users cannot post from home.
- Give venues useful demand data and promotion opportunities.

## MVP Market

- Initial city: Singapore.
- Initial venue scope: 5-10 major clubs and bars.
- Later city candidates: Tokyo and Bangkok.

## App Vibe and Visual Direction

- Dark mode by default.
- Black and purple primary color scheme.
- Live ratings, fresh updates, and verified contribution states use green.
- Minimalist layout with simple navigation and readable sections.
- Optional light mode can be added in settings later.
- App should open within 1.5 seconds.

## Authentication and Onboarding

- Keep a login screen.
- Login/legal copy should state users must be 18+.
- First month launch should be invite-only through private invite links.
- Target private launch cohort: 150-250 invited users initially, with room to recruit 200-500 students during private launch.

## Main Navigation

MVP navigation should be focused:

1. Home
2. Search
3. Submit live report
4. Profile

Remove the full social network concept from the MVP. Profiles still exist so public reviews are tied to visible usernames, but users should not need a social feed, social search, or peer-connection system at launch.

The existing "Pulse" concept is not defined in the current brief. Do not include it in the MVP navigation unless it is later renamed or specified as a concrete feature.

## Home Screen

Home should keep the existing top-list structure:

- Top 5 Clubs
- Top 5 Bars

Venues are sorted by live activity score, highest first. Because venues may object to being publicly labeled as inactive, the home screen should emphasize top-rated/top-active venues instead of displaying a public "dead venues" list.

Each venue card should show:

- Venue name.
- Crowd level from 1-10.
- Queue time.
- Music type.
- Entry price.
- Distance from the user when location is enabled.
- 1-3 most recent live photos.
- 1-3 short live reviews, each up to 120 characters.

Remove gender ratio from the overall venue card model. Replace it with music type.

## Search

Search should support intent-based queries. Users can type preferences such as:

- Music genre.
- Queue length.
- Crowd level.
- Entry price.
- Venue type.

The app should return venues that best fit the query.

Example queries:

- `house music short queue`
- `popping club under $40`
- `bar with electronic music nearby`

## Venue Detail Screen

Venue details should include:

- Live activity score.
- Crowd level from 1-10.
- Queue time.
- Entry price.
- Music type.
- Special events.
- Recent verified reports.
- Recent live photos.
- Distance from the user.
- Table booking call-to-action when booking is enabled.

## Live Reports

Users can submit one live report per venue per night.

Required report fields:

- Crowd status: `Dead`, `Mid`, or `Popping`.
- Crowd density: 1-10 scale.
- Queue time.
- Entry price.
- Current music type.

Optional report fields:

- 1-3 short comments, maximum 120 characters each.
- 1-3 live photos.

Live photo rules:

- Photos are optional.
- Photos are not required for ranking.
- Photos must use the camera only.
- The app should not allow gallery uploads for live reports.

Geo-verification rules:

- Users must be inside a small geofence around the venue to post.
- Location is private to the user and should not be exposed to other users.
- Reports should be marked as geo-verified when submitted inside the venue geofence.

Visibility rules:

- Usernames are visible on reviews.
- Reports are not anonymous.
- Live ratings/reviews can expire after venues close, such as 5:00 AM.

## Rating and Ranking Model

Primary ranking metric: live activity score.

Inputs:

- Crowd status: `Dead`, `Mid`, or `Popping`.
- Crowd density: 1-10.
- Recency of reports.
- Geo-verified status.
- Activity from trusted or active contributors.

Rules:

- Calculate averages across all eligible ratings.
- Weight fresh, geo-verified reports higher than older reports.
- Use one report per user per venue per night to reduce spam and drunk duplicate posting.
- Show reviews from active or trusted contributors first.
- Avoid publicly highlighting inactive venues on home; instead, rank and display the strongest current options.

Possible later feature:

- Activity trend, such as `+18% in last 30 minutes`, based on recent user inputs.

## Music Types

Keep mainstream genres visible first and support a "More" option for additional genres.

Suggested genres:

- House
- Electronic
- Hip-hop
- R&B
- Afrobeats
- Pop
- Techno
- Bollywood
- Latin
- Open format
- Other

## Manager Role

Venue managers can update:

- Queue time.
- Entry price.
- Special events.
- Music tonight.

In exchange, managers receive:

- Analytics.
- Promotion opportunities.
- Demand and peak-time insights.

Managers should be pitched with:

> We drive Gen Z traffic and give you live demand data.

Venue value drivers:

- Foot traffic.
- Table bookings.
- Male/female demand insights if added later.
- Peak time insights.
- Promotion and featured placement.

## Revenue Model

Venue revenue opportunities:

- Boosted placement.
- Featured events.
- Daily, weekly, and monthly insights.
- Peak-time analytics.
- Demographic analytics where privacy-safe.
- Table booking partnerships.

User monetization can be decided later.

Potential premium or standard booking feature:

- Users can book tables through the app.
- The app can negotiate better prices or make booking easier than venue websites.

## Profile

Keep a small profile system:

- Username.
- Basic account identity.
- Public attribution for reviews.
- Optional badges and contribution stats.

Remove from MVP:

- Social search.
- Social feed.
- Friend activity graph.
- Peer connection system.

## Gamification Ideas

Potential later badges and rewards:

- City Insider.
- Top Contributor This Weekend.
- Weekend streaks, such as checking in three weekends in a row.
- Venue perks such as free drinks, discounts, or priority entry.

## Ambassador Program

Private launch needs 10-20 ambassadors who actively post on Wednesday, Friday, and Saturday.

Ambassadors should:

- Check in every weekend.
- Post crowd status updates.
- Help seed reliable activity.
- Use referral codes during public launch.

## Launch Plan

### Month 1: Foundation

- Pick 5-10 major Singapore clubs and bars.
- Contact or meet managers personally.
- Offer free listing.
- Pitch future analytics dashboard.
- Position NightLife as a Gen Z traffic and live demand data tool.

### Month 2: Private Launch

- Invite 150-250 initial users through private invite links.
- Recruit 200-500 high school and university students as the private launch expands.
- Maintain invite-only exclusivity.
- Activate 10-20 ambassadors.
- Require ambassadors to post reliable weekend updates.

### Month 3: Public Launch

- Open to Singapore users while still focusing on selected mainstream venues.
- Add inquiry links on social media for new venues.
- Promote through:
  - Instagram Reels.
  - TikTok nightlife content.
  - Ambassador referral codes.
- Goal: 1,000-2,000 active weekend users.

## Existing Figma Demo

Figma:

<https://www.figma.com/design/E24HxPPzgWsoxsVuq2d9YI/NightLife?node-id=0-1&p=f&t=PEjeDJ9IMZftTS74-0>

Designed screens listed in the brief:

1. Login.
2. Home page with Top 5 Clubs and Top 5 Bars.
3. Venue detail screen.
4. Submit live report/vibe screen.
5. Social search screen.
6. Social posts screen.
7. User profile screen.

MVP update: social search and social posts should be removed or replaced with focused search and lightweight profile flows.

## Open Decisions

- Final rating language: `Dead/Mid/Popping` vs. alternatives like `Fire/Mid/Trash`.
- Whether activity trend should be included in MVP.
- Exact trusted-contributor formula.
- Ambassador list.
- Invite-link distribution list.
- Whether table booking launches as standard, premium, or later feature.
- Whether any profile-to-profile connection features return after MVP validation.
