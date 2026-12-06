/* Sunrise Circles, Swaps & Stays: interactive prototype.
   Plain JS, no build step. Each tab keeps its own screen stack. */

(() => {
  'use strict';

  /* ---------- state ---------- */
  const initialState = () => ({
    tab: 'circles',
    stacks: {
      circles: [{ s: 'circles' }],
      swaps: [{ s: 'swaps' }],
      stays: [{ s: 'stays' }],
      me: [{ s: 'me' }],
    },
    joined: new Set(['supper', 'road']),
    rsvp: { 'g-potluck': 'going' },
    told: new Set(),
    posts: {},
    userCircles: {},
    discoverScope: 'campus',
    swap: { status: 'none', change: 'both', good: ['Sunny apartment', 'Friendly front desk'], more: ['Near family', 'Neighbors who cook'], where: 'Near Ann Arbor, MI' },
    draft: null,
    stays: [],
    textSize: 0,
  });
  let state = initialState();

  /* ---------- helpers ---------- */
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const allCircles = () => ({ ...CIRCLES, ...state.userCircles });
  const circleById = (id) => allCircles()[id];
  const person = (id) => (id === 'linda' ? ME : PEOPLE[id]);
  const firstName = (p) => p.name.split(' ')[0];
  const stack = () => state.stacks[state.tab];
  const top = () => stack()[stack().length - 1];

  const ICONS = {
    circles: '<circle cx="8.5" cy="10" r="5"/><circle cx="15.5" cy="10" r="5"/><circle cx="12" cy="15.5" r="5"/>',
    swaps: '<path d="M7 4 3 8l4 4"/><path d="M3 8h13"/><path d="m17 20 4-4-4-4"/><path d="M21 16H8"/>',
    stays: '<path d="M3 11 12 4l9 7"/><path d="M5 9.5V20h5v-5h4v5h5V9.5"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.4-4 4.4-6 8-6s6.6 2 8 6"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M11 11V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 11V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.7-2.3L3.5 16a1.5 1.5 0 0 1 2.3-1.9L8 16"/>',
    door: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h8"/><path d="M10 12h11"/><path d="m18 9 3 3-3 3"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.8"/><path d="M16 14.6c2.6 0 4.6 1.6 5.5 4.4"/>',
    car: '<path d="M5 16V12l2-5h10l2 5v4"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    star: '<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',
    chat: '<path d="M5 18.5 3.5 21l.5-4A8 8 0 1 1 7 19.5"/>',
    bed: '<path d="M3 18V7"/><path d="M3 14h18v4"/><path d="M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
    phone: '<path d="M6 3h3l1.5 5-2 1.5a12 12 0 0 0 6 6l1.5-2 5 1.5v3a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 8"/>',
    quote: '<path d="M9 7H5v6h4v4l-2 2M19 7h-4v6h4v4l-2 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  };
  const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  const avatar = (p, size = '') => `<span class="avatar ${size}" style="background:${p.color}" aria-hidden="true">${esc(p.initials)}</span>`;
  const tile = (c, size = '') => `<span class="tile ${size}" style="background:${c.color}" aria-hidden="true">${esc(c.letter)}</span>`;
  const scopeLine = (c) => c.scope === 'all'
    ? `${c.across.members} ${c.across.members === 1 ? 'member' : 'members'} across ${c.across.campuses} ${c.across.campuses === 1 ? 'campus' : 'campuses'}`
    : `${c.here} ${c.here === 1 ? 'member' : 'members'} at Scottsdale`;
  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  };

  const header = ({ eyebrow = '', title, sub = '', back = true }) => `
    ${back ? `<button class="back" data-act="back">${icon('back')}<span>Back</span></button>` : ''}
    <header class="scr-head">
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      <h1>${title}</h1>
      ${sub ? `<p class="sub">${sub}</p>` : ''}
    </header>`;

  /* ---------- navigation ---------- */
  function go(s, p = {}) { stack().push({ s, p }); render(true); }
  function back() { if (stack().length > 1) { stack().pop(); render(true); } }
  const FINISHED = ['stay-done'];
  function switchTab(tab, reset = false) {
    const cur = state.stacks[state.tab];
    if (FINISHED.includes(cur[cur.length - 1].s)) state.stacks[state.tab] = [cur[0]];
    if (state.tab === tab || reset) state.stacks[tab] = [state.stacks[tab][0]];
    state.tab = tab;
    render(true);
  }
  function popTo(s) {
    const st = stack();
    while (st.length > 1 && st[st.length - 1].s !== s) st.pop();
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- CIRCLES ---------- */
  function scrCircles() {
    const going = Object.entries(state.rsvp).filter(([, v]) => v === 'going').map(([g]) => g);
    const mine = Object.keys(allCircles()).filter((id) => state.joined.has(id));
    return `
      ${header({ back: false, eyebrow: 'Sunrise of Scottsdale', title: `${greeting()}, Linda`, sub: 'Your circles are the people who share what you love, here and at every Sunrise.' })}
      <section class="sec">
        <h2>Coming up</h2>
        ${going.length ? going.map((g) => gatheringCard(g)).join('') : '<p class="muted">Nothing yet. Open a circle to see its next gathering.</p>'}
      </section>
      <section class="sec">
        <h2>Your circles</h2>
        <div class="list">
          ${mine.map((id) => {
            const c = circleById(id);
            const latest = [...(state.posts[id] || []), ...(c.posts || [])][0];
            return `<button class="card row-card" data-go="circle" data-id="${id}">
              ${tile(c)}
              <span class="grow">
                <span class="card-title">${esc(c.name)}</span>
                <span class="card-meta">${scopeLine(c)}</span>
                ${latest ? `<span class="card-snip">${esc(firstName(person(latest.by)))}: ${esc(latest.text)}</span>` : ''}
              </span>
            </button>`;
          }).join('')}
        </div>
      </section>
      <section class="sec btn-stack">
        <button class="btn primary" data-go="discover">${icon('circles')}Find more circles</button>
        <button class="btn" data-go="create">${icon('plus')}Start a circle</button>
      </section>`;
  }

  function gatheringCard(gid) {
    const g = GATHERINGS[gid];
    const c = circleById(g.circle);
    const away = g.campus !== ME.campus;
    return `<button class="card gathering-card" data-go="gathering" data-id="${gid}">
      <span class="g-date">${icon('cal')}<span>${g.day} · ${g.time}</span></span>
      <span class="card-title">${esc(g.title)}</span>
      <span class="card-meta">${esc(c.name)} · ${away ? `<strong>${CAMPUSES[g.campus].name}</strong>` : esc(g.place)}</span>
    </button>`;
  }

  function reasonFor(c) {
    if (ME.into.includes(c.tag)) return `You listed ${c.tag}`;
    const friend = (c.members || []).find((m) => PEOPLE[m] && PEOPLE[m].campus === ME.campus);
    return friend ? `${firstName(PEOPLE[friend])} is a member` : '';
  }

  function scrDiscover() {
    const scope = state.discoverScope;
    const list = Object.entries(allCircles())
      .filter(([id, c]) => !state.joined.has(id) && c.scope === scope)
      .sort(([, a], [, b]) => (ME.into.includes(b.tag) ? 1 : 0) - (ME.into.includes(a.tag) ? 1 : 0));
    return `
      ${header({ eyebrow: 'Sunrise Circles', title: 'Find a circle', sub: 'Circles that match what you’re into are shown first.' })}
      <div class="seg" role="tablist">
        <button role="tab" aria-selected="${scope === 'campus'}" data-act="scope" data-v="campus">At Scottsdale</button>
        <button role="tab" aria-selected="${scope === 'all'}" data-act="scope" data-v="all">Across Sunrise</button>
      </div>
      <div class="list">
        ${list.length ? list.map(([id, c]) => {
          const why = reasonFor(c);
          return `<div class="card disc-card">
            <button class="disc-main" data-go="circle" data-id="${id}">
              ${tile(c)}
              <span class="grow">
                <span class="card-title">${esc(c.name)}</span>
                <span class="card-meta">${scopeLine(c)}</span>
              </span>
            </button>
            <p class="disc-about">${esc(c.about)}</p>
            ${why ? `<p class="reason">${icon('star')}${esc(why)}</p>` : ''}
            <div class="row-btns">
              <button class="btn small" data-go="circle" data-id="${id}">Look inside</button>
              <button class="btn small primary" data-act="join" data-id="${id}">Join</button>
            </div>
          </div>`;
        }).join('') : '<p class="muted">You’ve joined every circle here. Why not start one?</p>'}
      </div>`;
  }

  function scrCircle({ id }) {
    const c = circleById(id);
    const member = state.joined.has(id);
    const posts = [...(state.posts[id] || []), ...(c.posts || [])];
    const g = c.gathering ? GATHERINGS[c.gathering] : null;
    const members = c.members || [];
    const others = (c.scope === 'all' ? c.across.members : c.here) - members.length - (member ? 1 : 0);
    return `
      <button class="back" data-act="back">${icon('back')}<span>Back</span></button>
      <header class="circle-head">
        ${tile(c, 'lg')}
        <div>
          <p class="eyebrow">${c.scope === 'all' ? 'Across Sunrise' : 'Sunrise of Scottsdale'}</p>
          <h1>${esc(c.name)}</h1>
          <p class="card-meta">${scopeLine(c)}</p>
        </div>
      </header>
      <p class="lede">${esc(c.about)}</p>
      ${member
        ? `<p class="member-note">${icon('check')}You’re in this circle</p>`
        : `<button class="btn primary wide" data-act="join" data-id="${id}">Join ${esc(c.name)}</button>`}

      ${g ? `<section class="sec">
        <h2>Next gathering</h2>
        ${gatheringCard(c.gathering)}
      </section>` : ''}

      <section class="sec">
        <div class="sec-row"><h2>Stories</h2></div>
        ${member ? `<button class="btn wide" data-go="share" data-id="${id}">${icon('chat')}Share a story</button>` : ''}
        <div class="list">
          ${posts.length ? posts.map((post, i) => {
            const p = person(post.by);
            const key = `${id}:${i}:${post.by}`;
            const told = state.told.has(key);
            return `<article class="card post">
              <button class="post-by" data-go="person" data-id="${post.by}">
                ${avatar(p)}<span><span class="card-title">${esc(p.name)}</span><span class="card-meta">${esc(post.ago)}</span></span>
              </button>
              <p class="post-text">${esc(post.text)}</p>
              ${post.by === 'linda' ? '' : `<button class="btn small ${told ? 'done' : ''}" data-act="tellmore" data-key="${key}" data-name="${esc(firstName(p))}" ${told ? 'aria-pressed="true"' : ''}>
                ${told ? icon('check') : icon('hand')}${told ? 'You asked to hear more' : 'Tell me more'}<span class="count">${post.more + (told ? 1 : 0)}</span>
              </button>`}
            </article>`;
          }).join('') : '<p class="muted">No stories yet. Be the first.</p>'}
        </div>
      </section>

      <section class="sec">
        <h2>Who’s in it</h2>
        <div class="list">
          ${member ? `<button class="card row-card" data-go="person" data-id="linda">${avatar(ME)}<span class="grow"><span class="card-title">You</span><span class="card-meta">${esc(ME.pastLife)}</span></span></button>` : ''}
          ${members.map((m) => {
            const p = PEOPLE[m];
            return `<button class="card row-card" data-go="person" data-id="${m}">
              ${avatar(p)}
              <span class="grow">
                <span class="card-title">${esc(p.name)}</span>
                <span class="card-meta">${esc(p.pastLife)}${p.campus !== ME.campus ? ` · ${CAMPUSES[p.campus].name}` : ''}</span>
              </span>
            </button>`;
          }).join('')}
        </div>
        ${others > 0 ? `<p class="muted center">and ${others} others</p>` : ''}
        ${!members.length && member ? '<p class="muted">Just you so far. Share your circle with people at the next gathering, or ask the front desk to post it on the board.</p>' : ''}
      </section>
      ${member ? `<p class="center"><button class="link" data-act="leave" data-id="${id}">Leave this circle</button></p>` : ''}`;
  }

  function scrGathering({ id }) {
    const g = GATHERINGS[id];
    const c = circleById(g.circle);
    const host = PEOPLE[g.host];
    const away = g.campus !== ME.campus;
    const r = state.rsvp[id];
    return `
      ${header({ eyebrow: esc(c.name), title: esc(g.title) })}
      <div class="card facts">
        <div class="fact">${icon('cal')}<span><strong>${g.day}</strong><br>${g.time}</span></div>
        <div class="fact">${icon('pin')}<span><strong>${CAMPUSES[g.campus].name}</strong><br>${esc(g.place)}</span></div>
        <button class="fact fact-btn" data-go="person" data-id="${g.host}">${avatar(host, 'sm')}<span>Hosted by <strong>${esc(host.name)}</strong></span></button>
        <div class="fact">${icon('people')}<span>${g.going + (r === 'going' ? 1 : 0)} going</span></div>
      </div>
      ${g.note ? `<p class="lede">${esc(g.note)}</p>` : ''}
      ${away ? `<div class="callout">
        <p><strong>This is at ${CAMPUSES[g.campus].name}.</strong> Your daughter Sarah lives 12 minutes away. Make a trip of it?</p>
        <button class="btn primary wide" data-act="stay-for-gathering" data-id="${id}">${icon('bed')}Plan a stay for this</button>
      </div>` : ''}
      <section class="sec">
        <h2>Are you coming?</h2>
        <div class="choice-stack">
          ${[['going', 'I’ll be there'], ['maybe', 'Maybe'], ['no', 'Can’t make it']].map(([v, l]) =>
            `<button class="choice ${r === v ? 'on' : ''}" aria-pressed="${r === v}" data-act="rsvp" data-id="${id}" data-v="${v}">
              <span class="radio" aria-hidden="true"></span>${l}</button>`).join('')}
        </div>
      </section>`;
  }

  function profileBody(p, self = false) {
    return `
      ${!self && p.common ? `<div class="common">${icon('star')}<p><strong>In common:</strong> ${esc(p.common)}</p></div>` : ''}
      <section class="sec">
        <h2>Past life</h2>
        <div class="card">
          <p class="card-title">${esc(p.pastLife)}</p>
          ${p.pastLifeMore ? `<p class="card-meta">${esc(p.pastLifeMore)}</p>` : ''}
        </div>
      </section>
      <section class="sec">
        <h2>Into</h2>
        <div class="chips">${p.into.map((t) => `<span class="chip ${!self && ME.into.includes(t) ? 'match' : ''}">${esc(t)}</span>`).join('')}</div>
      </section>
      <section class="sec">
        <h2>Ask ${self ? 'me' : firstName(p)} about</h2>
        <ul class="ask">${p.askMeAbout.filter(([a]) => a).map(([a, b]) => `<li><strong>${esc(a)}</strong> ${esc(b)}</li>`).join('')}</ul>
      </section>`;
  }

  function scrPerson({ id }) {
    if (id === 'linda') return scrMe(true);
    const p = PEOPLE[id];
    const pc = (p.circles || []).filter((c) => circleById(c));
    return `
      <button class="back" data-act="back">${icon('back')}<span>Back</span></button>
      <header class="person-head">
        ${avatar(p, 'xl')}
        <div>
          <h1>${esc(p.name)}</h1>
          <p class="card-meta">${esc(p.where)}${p.campus !== ME.campus ? '' : ' · Scottsdale'}</p>
          <p class="card-meta">From ${esc(p.from)}</p>
        </div>
      </header>
      ${profileBody(p)}
      <section class="sec">
        <h2>${firstName(p)}’s circles</h2>
        <div class="list">${pc.map((cid) => {
          const c = circleById(cid);
          return `<button class="card row-card" data-go="circle" data-id="${cid}">${tile(c, 'sm')}<span class="grow"><span class="card-title">${esc(c.name)}</span>${state.joined.has(cid) ? '<span class="card-meta">You’re in this too</span>' : ''}</span></button>`;
        }).join('')}</div>
      </section>
      <button class="btn primary wide" data-act="hello" data-name="${esc(firstName(p))}">${icon('hand')}Say hello</button>`;
  }

  const PROMPTS = ['A place I stumbled upon', 'Something I used to do for work', 'Ask me about…', 'A photo from the road'];

  function scrShare({ id }) {
    const c = circleById(id);
    return `
      ${header({ eyebrow: `Share with ${esc(c.name)}`, title: 'Share a story', sub: 'Only members of this circle will see it.' })}
      <p class="label">Need an idea? Tap one to start.</p>
      <div class="chips">${PROMPTS.map((t) => `<button class="chip btn-chip" data-act="prompt" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      <label class="label" for="story">Your story</label>
      <textarea id="story" rows="6" placeholder="Write it the way you’d tell it over dinner."></textarea>
      <button class="btn wide" data-act="photo">${icon('photo')}Add a photo</button>
      <button class="btn primary wide" data-act="post" data-id="${id}">Share with the circle</button>`;
  }

  function scrCreate() {
    return `
      ${header({ eyebrow: 'Sunrise Circles', title: 'Start a circle', sub: 'Three quick questions. A staff member will help you plan the first gathering.' })}
      <label class="label" for="cname">1. What’s it called?</label>
      <input id="cname" type="text" placeholder="For example: Sunday Bakers">
      <label class="label" for="cabout">2. What’s it about?</label>
      <textarea id="cabout" rows="3" placeholder="One or two sentences is plenty."></textarea>
      <p class="label">3. Who can join?</p>
      <div class="choice-stack" id="cscope">
        <button class="choice on" aria-pressed="true" data-act="cscope" data-v="campus"><span class="radio"></span><span>People at Sunrise of Scottsdale</span></button>
        <button class="choice" aria-pressed="false" data-act="cscope" data-v="all"><span class="radio"></span><span>Anyone at any Sunrise</span></button>
      </div>
      <button class="btn primary wide" data-act="create">Start the circle</button>`;
  }

  /* ---------- SWAPS ---------- */
  function scrSwaps() {
    const st = state.swap.status;
    if (st === 'pool') return scrSwapPool();
    if (st === 'match') return scrSwapMatch();
    if (st === 'done') return scrSwapDone();
    return `
      ${header({ back: false, eyebrow: 'Sunrise Swaps', title: 'Not the right fit?', sub: 'If where you live isn’t working, because of the location or the people around you, you can look for a swap with residents who want a change too.' })}
      <div class="assure">
        <div class="assure-row">${icon('lock')}<p><strong>It’s private.</strong> Your neighbors won’t know you’re looking.</p></div>
        <div class="assure-row">${icon('check')}<p><strong>Nothing changes until you say yes.</strong> Everyone in a swap has to agree.</p></div>
        <div class="assure-row">${icon('door')}<p><strong>Stop whenever you like.</strong> Leave the swap list at any time.</p></div>
      </div>
      <button class="btn primary wide" data-go="swap-form">Look for a swap</button>
      <p class="muted center small">Most residents never use this. It’s here so you always have the option.</p>`;
  }

  function multiChips(field, options) {
    const sel = state.swap[field];
    return `<div class="chips">${options.map((o) => `<button class="chip btn-chip ${sel.includes(o) ? 'on' : ''}" aria-pressed="${sel.includes(o)}" data-act="swapchip" data-f="${field}" data-v="${esc(o)}">${sel.includes(o) ? icon('check') : ''}${esc(o)}</button>`).join('')}</div>`;
  }

  function scrSwapForm() {
    const s = state.swap;
    return `
      ${header({ eyebrow: 'Sunrise Swaps', title: 'Tell us what would help', sub: 'Your answers are private. They’re only shared with a resident you’re matched with.' })}
      <p class="label">1. What would you like to change?</p>
      <div class="seg three">
        ${[['place', 'Where I live'], ['people', 'Who’s around me'], ['both', 'Both']].map(([v, l]) => `<button aria-selected="${s.change === v}" data-act="swapchange" data-v="${v}">${l}</button>`).join('')}
      </div>
      <p class="label">2. What’s good about where you are now?</p>
      <p class="hint">This helps the next person who might live there.</p>
      ${multiChips('good', ['Sunny apartment', 'Friendly front desk', 'Great walking paths', 'Quiet at night', 'Warm winters'])}
      <p class="label">3. What would you like more of?</p>
      ${multiChips('more', ['Near family', 'Neighbors who cook', 'Outdoor people', 'Quieter floor', 'Cooler summers', 'More dog people'])}
      <label class="label" for="swhere">4. Where would you like to be?</label>
      <input id="swhere" type="text" value="${esc(s.where)}">
      <p class="label">5. Monthly budget</p>
      <div class="card budget"><strong>Same as now</strong><span class="card-meta">$5,800 – $6,400 a month</span></div>
      <button class="btn primary wide" data-act="joinpool">Join the swap list</button>
      <p class="muted center small">Nothing changes until you say yes.</p>`;
  }

  function scrSwapPool() {
    const s = state.swap;
    return `
      ${header({ back: false, eyebrow: 'Sunrise Swaps', title: 'You’re on the swap list', sub: 'We’ll let you know when there’s a good match. It usually takes a few weeks.' })}
      <div class="card">
        <p class="label tight">You’re looking for</p>
        <p class="card-title">${esc(s.where)}</p>
        <div class="chips">${s.more.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      </div>
      <div class="assure">
        <div class="assure-row">${icon('lock')}<p>Your neighbors can’t see that you joined.</p></div>
      </div>
      <div class="proto-box">
        <p><strong>Prototype shortcut</strong><br>Skip the wait and see what a match looks like.</p>
        <button class="btn primary wide" data-act="showmatch">Show me a match</button>
      </div>
      <button class="btn wide" data-go="swap-form">Change what I’m looking for</button>
      <p class="center"><button class="link" data-act="leavepool">Leave the swap list</button></p>`;
  }

  function scrSwapMatch() {
    return `
      ${header({ back: false, eyebrow: 'Sunrise Swaps', title: 'We found a swap', sub: 'A 3-way swap where everyone gets what they asked for.' })}
      <div class="card chain">
        <div class="link-row"><span class="dot" style="background:#1F5E8C"></span><div><p class="card-title">You → Sunrise of Ann Arbor</p><p class="card-meta">12 min from Sarah · a cooking group on your floor</p></div></div>
        <div class="link-row"><span class="dot" style="background:#C2571A"></span><div><p class="card-title">An Ann Arbor resident → La Jolla</p><p class="card-meta">Wants to be near grandkids</p></div></div>
        <div class="link-row"><span class="dot" style="background:#2E7D4F"></span><div><p class="card-title">A La Jolla resident → Scottsdale</p><p class="card-meta">Wants your warmer, quieter building</p></div></div>
      </div>
      <p class="badge-ok">${icon('check')}Same price bracket. No change to your monthly cost.</p>

      <section class="sec">
        <h2>Your new place</h2>
        <div class="card">
          <p class="card-title">Building A, Apartment 304</p>
          <p class="card-meta">One bedroom · third floor · courtyard view</p>
        </div>
        <div class="quote">
          ${icon('quote')}
          <div>
            <p>“Morning light is lovely up here. The neighbors on this hall cook together on Sundays: loud, but kind. Winters are long, so the courtyard fire pit is the heart of things.”</p>
            <p class="card-meta">The resident who lives there now</p>
          </div>
        </div>
      </section>

      <section class="sec">
        <h2>Circles there</h2>
        <div class="list">
          <button class="card row-card" data-go="circle" data-id="road">${tile(CIRCLES.road, 'sm')}<span class="grow"><span class="card-title">Road Stories</span><span class="card-meta">You’re already in it. Marion hosts there.</span></span></button>
          <button class="card row-card" data-go="circle" data-id="greatlakes">${tile(CIRCLES.greatlakes, 'sm')}<span class="grow"><span class="card-title">Great Lakes People</span><span class="card-meta">Matches something you listed</span></span></button>
        </div>
      </section>

      <div class="btn-stack">
        <button class="btn wide" data-act="trystay">${icon('bed')}Try it first: stay a few nights</button>
        <button class="btn primary wide" data-act="acceptswap">Accept swap</button>
        <button class="btn wide ghost" data-act="keeplooking">Not yet, keep looking</button>
      </div>`;
  }

  function scrSwapDone() {
    return `
      <div class="done-mark">${icon('check')}</div>
      ${header({ back: false, eyebrow: 'Sunrise Swaps', title: 'Everyone said yes', sub: 'Here’s what happens next. You can still change your mind until moving day.' })}
      <ol class="steps">
        <li><strong>This week</strong><span>A move coordinator calls to set a date that works for you.</span></li>
        <li><strong>Moving day</strong><span>Movers pack and unpack. A Sunrise driver brings you to Ann Arbor.</span></li>
        <li><strong>Your first evening</strong><span>Marion and the Road Stories circle are expecting you at the fire pit.</span></li>
      </ol>
      <div class="common">${icon('circles')}<p><strong>Your circles come with you.</strong> Road Stories has members at Ann Arbor already. You can stay in Supper Club as a visiting member.</p></div>
      <button class="btn wide" data-act="resetswap">Start over (prototype)</button>`;
  }

  /* ---------- STAYS ---------- */
  function scrStays() {
    return `
      ${header({ back: false, eyebrow: 'Sunrise Stays', title: 'Plan a visit', sub: 'Stay at a Sunrise near the people you want to see. You plan it, and you head home when it’s time.' })}
      <button class="btn primary wide big" data-act="newstay">${icon('plus')}Plan a new visit</button>
      ${state.stays.length ? `<section class="sec"><h2>Your upcoming visits</h2><div class="list">${state.stays.map((s) => `
        <div class="card">
          <p class="card-title">${s.who ? `Visiting ${esc(FAMILY[s.who].name)}` : 'Trying out a campus'}</p>
          <p class="card-meta">${esc(CAMPUSES[s.campus].name)} · ${esc(s.dates)}</p>
        </div>`).join('')}</div></section>` : ''}
      <section class="sec">
        <h2>Your people</h2>
        <div class="list">
          ${Object.entries(FAMILY).map(([id, f]) => `
            <button class="card row-card" data-act="newstay" data-who="${id}">
              <span class="avatar" style="background:#7A8691">${f.name[0]}</span>
              <span class="grow"><span class="card-title">${esc(f.name)}</span><span class="card-meta">${esc(f.rel)} · ${esc(f.city)}</span></span>
              <span class="go-arrow">${icon('arrow')}</span>
            </button>`).join('')}
        </div>
      </section>`;
  }

  const stepHead = (n, title, sub = '') => header({ eyebrow: `Plan a visit · Step ${n} of 4`, title, sub });

  function scrPlanWho() {
    const d = state.draft;
    return `
      ${stepHead(1, 'Who are you visiting?')}
      <div class="choice-stack">
        ${Object.entries(FAMILY).map(([id, f]) => `
          <button class="choice ${d.who === id ? 'on' : ''}" data-act="pick" data-f="who" data-v="${id}">
            <span class="radio"></span><span><strong class="block">${esc(f.name)}</strong><span class="card-meta">${esc(f.rel)} · ${esc(f.city)}</span></span>
          </button>`).join('')}
      </div>`;
  }

  function scrPlanWhen() {
    const d = state.draft;
    return `
      ${stepHead(2, 'When would you like to go?', 'These dates have a guest room open nearby.')}
      <div class="choice-stack">
        ${DATE_OPTIONS.map((o) => `
          <button class="choice ${d.dates === o.id ? 'on' : ''}" data-act="pick" data-f="dates" data-v="${o.id}">
            <span class="radio"></span><span><strong class="block">${o.label}</strong><span class="card-meta">${o.nights} nights</span></span>
          </button>`).join('')}
      </div>`;
  }

  function scrPlanWhere() {
    const d = state.draft;
    const who = d.who ? FAMILY[d.who] : null;
    const opts = STAY_OPTIONS[who ? who.region : 'mi'];
    return `
      ${stepHead(3, 'Where would you like to stay?', who ? `Sunrise campuses near ${esc(who.name)}. You’ll have your own room.` : 'Sunrise campuses with a guest room open.')}
      <div class="choice-stack">
        ${opts.map((o) => `
          <button class="choice stay-opt ${d.campus === o.campus ? 'on' : ''}" data-act="pick" data-f="campus" data-v="${o.campus}">
            <span class="radio"></span>
            <span class="grow">
              <strong class="block">${CAMPUSES[o.campus].name}</strong>
              <span class="card-meta">${o.dist} · ${o.room}</span>
              <span class="price">${o.price}</span>${o.note ? `<span class="card-meta small">${o.note}</span>` : ''}
            </span>
          </button>`).join('')}
      </div>`;
  }

  function scrPlanRide() {
    const d = state.draft;
    return `
      ${stepHead(4, 'How will you get there?')}
      <div class="choice-stack">
        ${RIDE_OPTIONS.map((o) => `
          <button class="choice ${d.ride === o.id ? 'on' : ''}" data-act="pick" data-f="ride" data-v="${o.id}">
            <span class="radio"></span><span><strong class="block">${o.title}</strong><span class="card-meta">${o.text}</span></span>
          </button>`).join('')}
      </div>`;
  }

  function stayOption(d) {
    const region = d.who ? FAMILY[d.who].region : 'mi';
    return STAY_OPTIONS[region].find((o) => o.campus === d.campus) || STAY_OPTIONS[region][0];
  }

  function scrPlanReview() {
    const d = state.draft;
    const who = d.who ? FAMILY[d.who] : null;
    const date = DATE_OPTIONS.find((o) => o.id === d.dates);
    const opt = stayOption(d);
    const ride = RIDE_OPTIONS.find((o) => o.id === d.ride);
    const row = (label, value, step) => `<div class="review-row"><div><p class="label tight">${label}</p><p class="card-title">${value}</p></div><button class="link" data-act="change" data-v="${step}">Change</button></div>`;
    return `
      ${header({ eyebrow: d.trial ? 'Try before you swap' : 'Plan a visit', title: 'Check your visit' })}
      <div class="card review">
        ${row('Visiting', who ? `${esc(who.name)} · ${esc(who.city)}` : 'Just me', 'plan-who')}
        ${row('Dates', `${date.label} · ${date.nights} nights`, 'plan-when')}
        ${row('Staying at', `${CAMPUSES[opt.campus].name}<span class="card-meta">${opt.room} · ${opt.price}</span>`, 'plan-where')}
        ${row('Getting there', ride.title, 'plan-ride')}
      </div>
      ${who ? `<button class="toggle ${d.notify ? 'on' : ''}" aria-pressed="${!!d.notify}" data-act="notify">
        <span class="box">${icon('check')}</span><span>Send ${esc(who.name)} my plan so ${who.pron} knows I’m coming</span>
      </button>` : ''}
      <div class="assure"><div class="assure-row">${icon('door')}<p>Head home early or stay longer any time. No charge for changing your plans.</p></div></div>
      <button class="btn primary wide big" data-act="book">Book ${date.nights} nights</button>`;
  }

  function scrStayDone() {
    const d = state.lastStay;
    const who = d.who ? FAMILY[d.who] : null;
    const campus = CAMPUSES[d.campus];
    const during = Object.entries(GATHERINGS).filter(([, g]) => g.campus === d.campus && d.dates === 'jan14');
    return `
      <div class="done-mark">${icon('check')}</div>
      ${header({ back: false, eyebrow: 'Sunrise Stays', title: 'You’re all set', sub: `${campus.name} · ${DATE_OPTIONS.find((o) => o.id === d.dates).label}` })}
      <div class="card facts">
        <div class="fact">${icon('bed')}<span>${esc(stayOption(d).room)}, held for you</span></div>
        <div class="fact">${icon('car')}<span>${esc(RIDE_OPTIONS.find((o) => o.id === d.ride).title)}</span></div>
        ${who && d.notify ? `<div class="fact">${icon('chat')}<span>We sent ${esc(who.name)} your plan</span></div>` : ''}
      </div>
      ${during.length ? `<section class="sec">
        <h2>While you’re there</h2>
        <p class="hint">Your circles are meeting at ${esc(campus.name)} during your visit.</p>
        ${during.map(([gid]) => gatheringCard(gid)).join('')}
      </section>` : ''}
      <section class="sec">
        <h2>Circles at ${esc(campus.name.replace('Sunrise of ', ''))}</h2>
        <div class="list">
          <button class="card row-card" data-go="circle" data-id="road">${tile(CIRCLES.road, 'sm')}<span class="grow"><span class="card-title">Road Stories</span><span class="card-meta">You’re a member</span></span></button>
          <button class="card row-card" data-go="circle" data-id="greatlakes">${tile(CIRCLES.greatlakes, 'sm')}<span class="grow"><span class="card-title">Great Lakes People</span><span class="card-meta">3 members there</span></span></button>
        </div>
      </section>
      <button class="btn wide" data-act="staysdone">Done</button>`;
  }

  /* ---------- ME ---------- */
  function scrMe(asPerson = false) {
    const mine = Object.keys(allCircles()).filter((id) => state.joined.has(id));
    return `
      ${asPerson ? `<button class="back" data-act="back">${icon('back')}<span>Back</span></button>` : ''}
      <header class="person-head">
        ${avatar(ME, 'xl')}
        <div>
          <p class="eyebrow">${asPerson ? 'That’s you' : 'My profile'}</p>
          <h1>${esc(ME.name)}</h1>
          <p class="card-meta">${CAMPUSES[ME.campus].name} · ${esc(ME.arrived)}</p>
          <p class="card-meta">From ${esc(ME.from)}</p>
        </div>
      </header>
      ${asPerson ? '' : `<section class="sec settings">
        <h2>Text size</h2>
        <div class="seg three size-seg">
          ${['Regular', 'Large', 'Largest'].map((l, i) => `<button aria-selected="${state.textSize === i}" data-act="textsize" data-v="${i}"><span style="font-size:${1 + i * 0.15}em">A</span> ${l}</button>`).join('')}
        </div>
      </section>`}
      ${profileBody(ME, true)}
      <section class="sec">
        <h2>Places I’ve been</h2>
        <div class="card"><p class="card-title">${esc(ME.places)}</p><p class="card-meta">Pinned by Linda</p></div>
      </section>
      <section class="sec">
        <h2>My circles</h2>
        <div class="chips">${mine.map((id) => `<button class="chip btn-chip" data-go="circle" data-id="${id}">${esc(circleById(id).name)}</button>`).join('')}</div>
      </section>
      ${asPerson ? '' : `<button class="btn wide" data-act="edit">Edit my profile</button>
      <button class="btn primary wide" data-act="concierge">${icon('phone')}Call the front desk for help</button>`}`;
  }

  /* ---------- render ---------- */
  const SCREENS = {
    circles: scrCircles, discover: scrDiscover, circle: scrCircle, gathering: scrGathering,
    person: scrPerson, share: scrShare, create: scrCreate,
    swaps: scrSwaps, 'swap-form': scrSwapForm,
    stays: scrStays, 'plan-who': scrPlanWho, 'plan-when': scrPlanWhen, 'plan-where': scrPlanWhere,
    'plan-ride': scrPlanRide, 'plan-review': scrPlanReview, 'stay-done': scrStayDone,
    me: () => scrMe(false),
  };

  function noteKey() {
    const t = top();
    if (t.s === 'swaps') {
      return { pool: 'swap-pool', match: 'swap-match', done: 'swap-done' }[state.swap.status] || 'swaps';
    }
    return t.s;
  }

  function render(navigated = false) {
    const scr = $('#screen');
    const keep = scr.scrollTop;
    const t = top();
    scr.innerHTML = `<div class="screen-inner">${SCREENS[t.s](t.p || {})}</div>`;
    scr.scrollTop = navigated ? 0 : keep;
    document.querySelectorAll('.tabbar button').forEach((b) => {
      const on = b.dataset.tab === state.tab;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    $('#app').dataset.size = state.textSize;
    renderNotes();
    if (navigated) $('#toast').classList.remove('show');
    if (navigated) { const h = $('#screen h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }

  function renderNotes() {
    const panel = $('#notes');
    if (!panel) return;
    const n = NOTES[noteKey()] || NOTES.circles;
    const block = (title, keys, src, cls) => keys && keys.length ? `<div class="n-block ${cls}"><p class="n-label">${title}</p>${keys.map((k) => `<p class="n-quote">${src[k]}</p>`).join('')}</div>` : '';
    panel.innerHTML = `
      <p class="n-sol"><span>${n.solution}</span><span class="n-facet">${n.facet}</span></p>
      <p class="n-lead">${n.lead}</p>
      ${block('Finding', n.findings, F, 'finding')}
      ${block(n.needs && n.needs.length > 1 ? 'Needs it serves' : 'Need it serves', n.needs, N, 'need')}
      ${block('Design principle', n.principles, P, 'principle')}
      <div class="n-block real"><p class="n-label">What Sunrise actually runs</p><p>${n.real}</p></div>
      ${n.extra ? `<p class="n-extra">${n.extra}</p>` : ''}`;
  }

  /* ---------- actions ---------- */
  function startDraft(preset = {}) {
    state.draft = { who: 'sarah', dates: 'jan14', campus: 'annarbor', ride: 'fly', notify: true, ...preset };
  }

  const ACTIONS = {
    back,
    scope: (el) => { state.discoverScope = el.dataset.v; render(); },
    join: (el) => {
      const c = circleById(el.dataset.id);
      state.joined.add(el.dataset.id);
      render();
      toast(`You joined ${c.name}. Say hello in Stories!`);
    },
    leave: (el) => {
      const c = circleById(el.dataset.id);
      state.joined.delete(el.dataset.id);
      render();
      toast(`You left ${c.name}. You can rejoin any time.`);
    },
    tellmore: (el) => {
      const k = el.dataset.key;
      if (state.told.has(k)) state.told.delete(k);
      else { state.told.add(k); toast(`${el.dataset.name} will see you’d like to hear more.`); }
      render();
    },
    rsvp: (el) => {
      state.rsvp[el.dataset.id] = el.dataset.v;
      const g = GATHERINGS[el.dataset.id];
      if (el.dataset.v === 'going') state.joined.add(g.circle);
      render();
      if (el.dataset.v === 'going') toast('See you there! It’s on your Circles page.');
    },
    hello: (el) => toast(`${el.dataset.name} will get your hello and can wave back.`),
    prompt: (el) => {
      const ta = $('#story');
      ta.value = `${el.dataset.v.replace('…', '')}: `;
      ta.focus();
    },
    photo: () => toast('In the real app, this opens your photos.'),
    post: (el) => {
      const text = $('#story').value.trim();
      if (!text) { toast('Write a few words first.'); $('#story').focus(); return; }
      const id = el.dataset.id;
      (state.posts[id] = state.posts[id] || []).unshift({ by: 'linda', ago: 'Just now', text, more: 0 });
      back();
      toast(`Shared with ${circleById(id).name}.`);
    },
    cscope: (el) => {
      document.querySelectorAll('#cscope .choice').forEach((b) => {
        const on = b === el;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on);
      });
    },
    create: () => {
      const name = $('#cname').value.trim();
      if (!name) { toast('Give your circle a name first.'); $('#cname').focus(); return; }
      const about = $('#cabout').value.trim() || 'A new circle. Come say hello.';
      const scope = $('#cscope .choice.on').dataset.v;
      const id = `u${Date.now()}`;
      state.userCircles[id] = {
        name, about, scope, color: '#C2571A', letter: name[0].toUpperCase(),
        here: 1, across: scope === 'all' ? { members: 1, campuses: 1 } : null,
        members: [], tag: '', gathering: null, posts: [],
      };
      state.joined.add(id);
      stack().pop();
      go('circle', { id });
      toast('Your circle is started. A staff member will reach out to help plan the first gathering.');
    },
    swapchange: (el) => { state.swap.change = el.dataset.v; render(); },
    swapchip: (el) => {
      const arr = state.swap[el.dataset.f];
      const i = arr.indexOf(el.dataset.v);
      if (i >= 0) arr.splice(i, 1); else arr.push(el.dataset.v);
      render();
    },
    joinpool: () => {
      state.swap.where = $('#swhere').value.trim() || state.swap.where;
      state.swap.status = 'pool';
      state.stacks.swaps = [{ s: 'swaps' }];
      render(true);
      toast('You’re on the list. Nothing changes until you say yes.');
    },
    showmatch: () => { state.swap.status = 'match'; render(true); },
    leavepool: () => { state.swap.status = 'none'; render(true); toast('You’ve left the swap list.'); },
    keeplooking: () => { state.swap.status = 'pool'; render(true); toast('We’ll keep looking.'); },
    acceptswap: () => { state.swap.status = 'done'; render(true); },
    resetswap: () => { state.swap.status = 'none'; render(true); },
    trystay: () => {
      startDraft({ trial: true });
      state.tab = 'stays';
      state.stacks.stays = [{ s: 'stays' }, { s: 'plan-review' }];
      render(true);
    },
    'stay-for-gathering': () => {
      startDraft({ fromGathering: true });
      state.tab = 'stays';
      state.stacks.stays = [{ s: 'stays' }, { s: 'plan-review' }];
      render(true);
    },
    newstay: (el) => {
      state.draft = { who: el.dataset.who || null, dates: null, campus: null, ride: null, notify: true };
      if (el.dataset.who) go('plan-when'); else go('plan-who');
    },
    pick: (el) => {
      const f = el.dataset.f;
      const d = state.draft;
      d[f] = el.dataset.v;
      if (f === 'who') d.campus = null;
      const next = { who: 'plan-when', dates: 'plan-where', campus: 'plan-ride', ride: 'plan-review' }[f];
      const inReview = stack().some((x) => x.s === 'plan-review');
      if (inReview) {
        if (f === 'who' && !d.campus) { go('plan-where'); return; }
        popTo('plan-review');
        render(true);
      } else {
        go(next);
      }
    },
    change: (el) => go(el.dataset.v),
    notify: () => { state.draft.notify = !state.draft.notify; render(); },
    book: () => {
      const d = state.draft;
      if (!d.campus) d.campus = stayOption(d).campus;
      state.lastStay = { ...d };
      state.stays.push({ who: d.who, campus: d.campus, dates: DATE_OPTIONS.find((o) => o.id === d.dates).label });
      state.stacks.stays = [{ s: 'stays' }, { s: 'stay-done' }];
      render(true);
    },
    staysdone: () => { state.stacks.stays = [{ s: 'stays' }]; render(true); },
    textsize: (el) => { state.textSize = Number(el.dataset.v); render(); },
    edit: () => toast('In the real app, you can edit any part of your profile here, or ask the front desk to help.'),
    concierge: () => toast('Calling the Scottsdale front desk…'),
  };

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { switchTab(tab.dataset.tab); return; }
    const jump = e.target.closest('[data-jump]');
    if (jump) { switchTab(jump.dataset.jump, true); return; }
    if (e.target.closest('[data-reset]')) {
      state = initialState(); render(true); toast('Prototype reset.'); return;
    }
    const g = e.target.closest('[data-go]');
    if (g && $('#app').contains(g)) { go(g.dataset.go, { id: g.dataset.id }); return; }
    const a = e.target.closest('[data-act]');
    if (a && $('#app').contains(a) && ACTIONS[a.dataset.act]) ACTIONS[a.dataset.act](a);
  });

  const params = new URLSearchParams(location.search);
  if (params.has('embed')) document.body.classList.add('embed');
  const startTab = params.get('tab');
  if (startTab && state.stacks[startTab]) state.tab = startTab;

  const clock = $('#clock');
  if (clock) clock.textContent = '9:41';
  render();
})();
