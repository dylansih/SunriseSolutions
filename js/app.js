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
    swap: {
      status: 'none', change: 'both', where: 'Near Ann Arbor, MI',
      goodText: 'Sunny apartment, and the front desk staff know everyone by name.',
      moreText: 'Being close to my daughter Sarah. Neighbors who like to cook together.',
    },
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
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  const ICONS = {
    circles: '<circle cx="9" cy="12" r="6.2"/><circle cx="15" cy="12" r="6.2"/>',
    swaps: '<path d="M7 4 3 8l4 4"/><path d="M3 8h13"/><path d="m17 20 4-4-4-4"/><path d="M21 16H8"/>',
    stays: '<path d="M3 11 12 4l9 7"/><path d="M5 9.5V20h5v-5h4v5h5V9.5"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.4-4 4.4-6 8-6s6.6 2 8 6"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M11 11V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 11V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.7-2.3L3.5 16a1.5 1.5 0 0 1 2.3-1.9L8 16"/>',
    door: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h8"/><path d="M10 12h11"/><path d="m18 9 3 3-3 3"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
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
    chev: '<path d="m9 5 7 7-7 7"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    /* circle icons */
    pot: '<path d="M4 11h16v2.5A6.5 6.5 0 0 1 13.5 20h-3A6.5 6.5 0 0 1 4 13.5z"/><path d="M2 11h20"/><path d="M9 7.5c0-1.2 1-1.3 1-2.5M14 7.5c0-1.2 1-1.3 1-2.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    wave: '<circle cx="12" cy="8" r="3"/><path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 19.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5l-8.9 8.9a2.1 2.1 0 0 1-3-3l8.9-8.9a4 4 0 0 0-2-2z" transform="translate(-1 -1)"/><path d="M15 4a4.5 4.5 0 0 1 5 5l-2.5-.5-2-2z"/>',
    paw: '<circle cx="6.5" cy="10.5" r="1.9"/><circle cx="10" cy="6.5" r="1.9"/><circle cx="14.5" cy="6.5" r="1.9"/><circle cx="18" cy="10.5" r="1.9"/><path d="M8 17.2c0-3 2-5.2 4-5.2s4 2.2 4 5.2c0 1.8-1.8 2.3-4 2.3s-4-.5-4-2.3z"/>',
    spool: '<rect x="6.5" y="3" width="11" height="3" rx="1"/><rect x="6.5" y="18" width="11" height="3" rx="1"/><path d="M8.5 6v12M15.5 6v12M8.5 9l7 3M8.5 12l7 3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    tile: '<rect x="6" y="3" width="12" height="18" rx="2.5"/><circle cx="12" cy="9" r="2"/><circle cx="12" cy="15" r="2"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  };
  const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.circles}</svg>`;

  const avatar = (p, size = '') => `<span class="avatar ${size}" style="--c:${p.color}" aria-hidden="true">${esc(p.initials)}</span>`;
  const ctile = (c, size = '') => `<span class="ctile ${size}" style="--c:${c.color}" aria-hidden="true">${icon(c.icon || 'circles')}</span>`;
  const photo = (file, alt, cls = '') => file
    ? `<figure class="ph ${cls}"><img src="assets/photos/${file}" alt="${esc(alt || '')}" loading="lazy" onerror="this.parentNode.classList.add('missing')"></figure>`
    : '';
  const faces = (ids, total) => {
    const ps = ids.map(person).filter(Boolean);
    const names = ps.slice(0, 2).map(firstName);
    const rest = total - names.length;
    return `<span class="faces">
      <span class="stack">${ps.slice(0, 3).map((p) => avatar(p, 'xs')).join('')}</span>
      <span class="faces-txt">${names.join(', ')}${rest > 0 ? ` and ${plural(rest, 'other', 'others')}` : ''}</span>
    </span>`;
  };
  const scopeLine = (c) => c.scope === 'all'
    ? `${plural(c.across.members, 'member', 'members')} across ${plural(c.across.campuses, 'campus', 'campuses')}`
    : `${plural(c.here, 'member', 'members')} at Scottsdale`;
  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  };
  const dateTile = (g, size = '') => `<span class="datetile ${size}" aria-hidden="true"><span class="dt-mon">${g.mon}</span><span class="dt-day">${g.dnum}</span></span>`;

  const backBtn = () => `<button class="back" data-act="back">${icon('back')}<span>Back</span></button>`;
  const header = ({ eyebrow = '', title, sub = '', back = true }) => `
    ${back ? backBtn() : ''}
    <header class="scr-head">
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      <h1>${title}</h1>
      ${sub ? `<p class="sub">${sub}</p>` : ''}
    </header>`;
  const progress = (n, total) => `<div class="progress" aria-label="Step ${n} of ${total}">${Array.from({ length: total }, (_, i) => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</div>`;

  /* ---------- navigation ---------- */
  const FINISHED = ['stay-done'];
  function go(s, p = {}) { stack().push({ s, p }); render(true); }
  function back() { if (stack().length > 1) { stack().pop(); render(true, true); } }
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
    t.innerHTML = `${icon('check')}<span>${esc(msg)}</span>`;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
  }

  /* ---------- shared pieces ---------- */
  function gatheringCard(gid) {
    const g = GATHERINGS[gid];
    const c = circleById(g.circle);
    const away = g.campus !== ME.campus;
    const going = g.going + (state.rsvp[gid] === 'going' ? 1 : 0);
    return `<button class="card gcard" data-go="gathering" data-id="${gid}">
      ${dateTile(g)}
      <span class="grow">
        <span class="card-title">${esc(g.title)}</span>
        <span class="card-meta">${g.time} · ${away ? `<strong class="away">${CAMPUSES[g.campus].name}</strong>` : esc(g.place)}</span>
        <span class="gcard-foot"><span class="pill" style="--c:${c.color}">${esc(c.name)}</span>${faces(g.who || [], going)}</span>
      </span>
    </button>`;
  }

  function postCard(post, cid, i, showCircle) {
    const p = person(post.by);
    const c = circleById(cid);
    const key = `${cid}:${post.by}:${post.text.slice(0, 24)}`;
    const told = state.told.has(key);
    const count = post.more + (told ? 1 : 0);
    return `<article class="card post">
      <div class="post-head">
        <button class="post-by" data-go="person" data-id="${post.by}">${avatar(p)}</button>
        <div class="grow">
          <button class="post-name" data-go="person" data-id="${post.by}">${esc(p.name)}</button>
          <p class="card-meta">${showCircle ? `<button class="in-circle" data-go="circle" data-id="${cid}" style="--c:${c.color}">${esc(c.name)}</button> · ` : ''}${esc(post.ago)}</p>
        </div>
      </div>
      <p class="post-text">${esc(post.text)}</p>
      ${photo(post.photo, post.alt, 'post-photo')}
      ${post.by === 'linda' ? `<p class="card-meta post-foot">Shared with ${esc(c.name)}</p>` : `<div class="post-foot">
        <button class="react ${told ? 'on' : ''}" aria-pressed="${told}" data-act="tellmore" data-key="${esc(key)}" data-name="${esc(firstName(p))}">
          ${told ? icon('check') : icon('hand')}<span>${told ? 'You asked to hear more' : 'Tell me more'}</span>
        </button>
        <span class="react-count">${plural(count, 'person wants', 'people want')} to hear more</span>
      </div>`}
    </article>`;
  }

  const postsFor = (cid) => [...(state.posts[cid] || []), ...(circleById(cid).posts || [])];

  /* ---------- CIRCLES ---------- */
  function scrCircles() {
    const going = Object.entries(state.rsvp).filter(([, v]) => v === 'going').map(([g]) => g);
    const mine = Object.keys(allCircles()).filter((id) => state.joined.has(id));
    const feed = [];
    const maxLen = Math.max(0, ...mine.map((id) => postsFor(id).length));
    for (let i = 0; i < maxLen; i++) mine.forEach((id) => { const p = postsFor(id)[i]; if (p) feed.push([p, id, i]); });
    return `
      <div class="home-hero">
        <p class="eyebrow">Saturday, December 5 · Scottsdale</p>
        <h1>${greeting()}, Linda</h1>
        <p class="sub">Here’s what your circles are up to.</p>
      </div>

      <section class="sec">
        <div class="sec-head"><h2>Coming up</h2></div>
        <div class="list">${going.length ? going.map(gatheringCard).join('') : '<p class="empty">Nothing planned yet. Open a circle to see its next gathering.</p>'}</div>
      </section>

      <section class="sec">
        <div class="sec-head"><h2>Your circles</h2><button class="see-all" data-go="discover">Find more ${icon('chev')}</button></div>
        <div class="grid2">
          ${mine.map((id) => {
            const c = circleById(id);
            return `<button class="card ccard" data-go="circle" data-id="${id}">
              ${ctile(c)}
              <span class="card-title">${esc(c.name)}</span>
              <span class="card-meta">${c.scope === 'all' ? 'Across Sunrise' : 'Scottsdale'}</span>
            </button>`;
          }).join('')}
          <button class="card ccard add" data-go="discover">
            <span class="ctile ghost">${icon('plus')}</span>
            <span class="card-title">Find a circle</span>
            <span class="card-meta">Picked for you</span>
          </button>
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><h2>From your circles</h2></div>
        <div class="list">${feed.slice(0, 5).map(([p, id, i]) => postCard(p, id, i, true)).join('')}</div>
      </section>

      <div class="invite">
        <div>
          <p class="card-title">Don’t see your thing?</p>
          <p class="card-meta">Start a circle. A staff member helps you plan the first gathering.</p>
        </div>
        <button class="btn" data-go="create">${icon('plus')}Start a circle</button>
      </div>`;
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
      ${header({ eyebrow: 'Sunrise Circles', title: 'Find a circle', sub: 'Picked for you based on what you’re into.' })}
      <div class="seg" role="tablist">
        <button role="tab" aria-selected="${scope === 'campus'}" data-act="scope" data-v="campus">At Scottsdale</button>
        <button role="tab" aria-selected="${scope === 'all'}" data-act="scope" data-v="all">Across Sunrise</button>
      </div>
      <div class="list">
        ${list.length ? list.map(([id, c]) => {
          const why = reasonFor(c);
          return `<div class="card disc-card">
            ${why ? `<p class="reason">${icon('star')}${esc(why)}</p>` : ''}
            <button class="disc-main" data-go="circle" data-id="${id}">
              ${ctile(c)}
              <span class="grow">
                <span class="card-title">${esc(c.name)}</span>
                <span class="card-meta">${scopeLine(c)}</span>
              </span>
              <span class="chev">${icon('chev')}</span>
            </button>
            <p class="disc-about">${esc(c.about)}</p>
            ${(c.members || []).length ? `<div class="disc-faces">${faces(c.members, c.scope === 'all' ? c.across.members : c.here)}</div>` : ''}
            <button class="btn primary wide" data-act="join" data-id="${id}">${icon('plus')}Join ${esc(c.name)}</button>
          </div>`;
        }).join('') : '<p class="empty">You’ve joined every circle here. Why not start one?</p>'}
      </div>`;
  }

  function scrCircle({ id }) {
    const c = circleById(id);
    const member = state.joined.has(id);
    const posts = postsFor(id);
    const members = c.members || [];
    const total = c.scope === 'all' ? c.across.members : c.here;
    return `
      ${backBtn()}
      <div class="cover" style="--c:${c.color}">
        ${c.cover ? `<img src="assets/photos/${c.cover}" alt="" onerror="this.remove()">` : ''}
        <span class="cover-icon">${icon(c.icon || 'circles')}</span>
      </div>
      <header class="circle-head">
        <p class="eyebrow">${c.scope === 'all' ? 'Across Sunrise' : 'Sunrise of Scottsdale'}</p>
        <h1>${esc(c.name)}</h1>
        <p class="sub">${esc(c.about)}</p>
        ${members.length ? `<div class="head-faces">${faces(member ? ['linda', ...members] : members, total)}</div>` : `<p class="card-meta">${scopeLine(c)}</p>`}
      </header>
      ${member
        ? `<p class="member-note">${icon('check')}You’re in this circle</p>`
        : `<button class="btn primary wide big" data-act="join" data-id="${id}">${icon('plus')}Join ${esc(c.name)}</button>`}

      ${c.gathering ? `<section class="sec">
        <div class="sec-head"><h2>Next gathering</h2></div>
        ${gatheringCard(c.gathering)}
      </section>` : ''}

      <section class="sec">
        <div class="sec-head"><h2>Stories</h2></div>
        ${member ? `<button class="compose" data-go="share" data-id="${id}">
          ${avatar(ME)}<span class="compose-fake">Share a story with ${esc(c.name)}…</span>${icon('photo')}
        </button>` : `<p class="empty">Join to share your own stories.</p>`}
        <div class="list">
          ${posts.length ? posts.map((p, i) => postCard(p, id, i, false)).join('') : '<p class="empty">No stories yet. Be the first.</p>'}
        </div>
      </section>

      <section class="sec">
        <div class="sec-head"><h2>Who’s in it</h2></div>
        <div class="card list-card">
          ${member ? `<button class="lrow" data-go="person" data-id="linda">${avatar(ME)}<span class="grow"><span class="card-title">You</span><span class="card-meta">${esc(ME.pastLife)}</span></span>${icon('chev', 'chev')}</button>` : ''}
          ${members.map((m) => {
            const p = PEOPLE[m];
            return `<button class="lrow" data-go="person" data-id="${m}">
              ${avatar(p)}
              <span class="grow">
                <span class="card-title">${esc(p.name)}</span>
                <span class="card-meta">${esc(p.pastLife)}${p.campus !== ME.campus ? ` · ${CAMPUSES[p.campus].name.replace('Sunrise of ', '')}` : ''}</span>
              </span>${icon('chev', 'chev')}
            </button>`;
          }).join('')}
          ${!members.length && member ? '<p class="empty pad">Just you so far. Mention it at the next gathering, or ask the front desk to post it on the board.</p>' : ''}
        </div>
      </section>
      ${member ? `<p class="center"><button class="link" data-act="leave" data-id="${id}">Leave this circle</button></p>` : ''}`;
  }

  function scrGathering({ id }) {
    const g = GATHERINGS[id];
    const c = circleById(g.circle);
    const host = PEOPLE[g.host];
    const away = g.campus !== ME.campus;
    const r = state.rsvp[id];
    const going = g.going + (r === 'going' ? 1 : 0);
    return `
      ${backBtn()}
      <header class="g-head">
        ${dateTile(g, 'lg')}
        <div>
          <p class="eyebrow">${esc(c.name)}</p>
          <h1>${esc(g.title)}</h1>
        </div>
      </header>
      <div class="card facts">
        <div class="fact">${icon('clock')}<span><strong class="block">${g.day}</strong>${g.time}</span></div>
        <div class="fact">${icon('pin')}<span><strong class="block">${CAMPUSES[g.campus].name}</strong>${esc(g.place)}</span></div>
        <button class="fact fact-btn" data-go="person" data-id="${g.host}">${avatar(host, 'sm')}<span class="grow">Hosted by <strong>${esc(host.name)}</strong></span>${icon('chev', 'chev')}</button>
        <div class="fact">${icon('people')}<span class="grow">${faces(r === 'going' ? ['linda', ...(g.who || [])] : (g.who || []), going)}</span></div>
      </div>
      ${g.note ? `<p class="lede">${esc(g.note)}</p>` : ''}
      ${away ? `<div class="callout">
        <p class="card-title">Make a trip of it?</p>
        <p>This is at ${CAMPUSES[g.campus].name}. Your daughter Sarah lives 12 minutes away.</p>
        <button class="btn primary wide" data-act="stay-for-gathering" data-id="${id}">${icon('bed')}Plan a stay for this</button>
      </div>` : ''}
      <section class="sec">
        <div class="sec-head"><h2>Are you coming?</h2></div>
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
        <div class="sec-head"><h2>Past life</h2></div>
        <div class="card">
          <p class="card-title">${esc(p.pastLife)}</p>
          ${p.pastLifeMore ? `<p class="card-meta">${esc(p.pastLifeMore)}</p>` : ''}
        </div>
      </section>
      <section class="sec">
        <div class="sec-head"><h2>Into</h2></div>
        <div class="chips">${p.into.map((t) => `<span class="chip ${!self && ME.into.includes(t) ? 'match' : ''}">${!self && ME.into.includes(t) ? icon('star') : ''}${esc(t)}</span>`).join('')}</div>
      </section>
      <section class="sec">
        <div class="sec-head"><h2>Ask ${self ? 'me' : firstName(p)} about</h2></div>
        <ul class="ask">${p.askMeAbout.filter(([a]) => a).map(([a, b]) => `<li>${icon('chat')}<span><strong>${esc(a)}</strong> ${esc(b)}</span></li>`).join('')}</ul>
      </section>`;
  }

  function scrPerson({ id }) {
    if (id === 'linda') return scrMe(true);
    const p = PEOPLE[id];
    const pc = (p.circles || []).filter((c) => circleById(c));
    return `
      ${backBtn()}
      <header class="person-head">
        ${avatar(p, 'xl')}
        <h1>${esc(p.name)}</h1>
        <p class="card-meta">${esc(p.where)}${p.campus !== ME.campus ? '' : ' · Scottsdale'} · From ${esc(p.from)}</p>
        <button class="btn primary" data-act="hello" data-name="${esc(firstName(p))}">${icon('hand')}Say hello</button>
      </header>
      ${profileBody(p)}
      <section class="sec">
        <div class="sec-head"><h2>${firstName(p)}’s circles</h2></div>
        <div class="card list-card">${pc.map((cid) => {
          const c = circleById(cid);
          return `<button class="lrow" data-go="circle" data-id="${cid}">${ctile(c, 'sm')}<span class="grow"><span class="card-title">${esc(c.name)}</span>${state.joined.has(cid) ? '<span class="card-meta">You’re in this too</span>' : `<span class="card-meta">${c.scope === 'all' ? 'Across Sunrise' : 'Scottsdale'}</span>`}</span>${icon('chev', 'chev')}</button>`;
        }).join('')}</div>
      </section>`;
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
      <button class="btn primary wide big" data-act="post" data-id="${id}">Share with the circle</button>`;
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
      <button class="btn primary wide big" data-act="create">Start the circle</button>`;
  }

  /* ---------- SWAPS ---------- */
  function scrSwaps() {
    const st = state.swap.status;
    if (st === 'pool') return scrSwapPool();
    if (st === 'match') return scrSwapMatch();
    if (st === 'done') return scrSwapDone();
    return `
      <div class="hero-art swap-art" aria-hidden="true">
        <span class="house a">${icon('stays')}</span>
        <span class="swap-arrows">${icon('swaps')}</span>
        <span class="house b">${icon('stays')}</span>
      </div>
      ${header({ back: false, eyebrow: 'Sunrise Swaps', title: 'Not the right fit?', sub: 'If where you live isn’t working, because of the location or the people around you, you can look for a swap with residents who want a change too.' })}
      <div class="card assure">
        <div class="assure-row"><span class="assure-ic">${icon('lock')}</span><p><strong class="block">It’s private</strong>Your neighbors won’t know you’re looking.</p></div>
        <div class="assure-row"><span class="assure-ic">${icon('check')}</span><p><strong class="block">Nothing changes until you say yes</strong>Everyone in a swap has to agree.</p></div>
        <div class="assure-row"><span class="assure-ic">${icon('door')}</span><p><strong class="block">Stop whenever you like</strong>Leave the swap list at any time.</p></div>
      </div>
      <button class="btn primary wide big" data-go="swap-1">Look for a swap</button>
      <p class="muted center small">Most residents never use this. It’s here so you always have the option.</p>`;
  }

  const SWAP_STARTERS = {
    goodText: ['Sunny apartment', 'Friendly staff', 'Great walking paths', 'Quiet at night', 'Warm winters', 'A neighbor I’d miss'],
    moreText: ['Being near family', 'Neighbors who cook', 'More outdoor people', 'A quieter floor', 'Cooler summers', 'More dog people'],
  };
  const starters = (field) => `<p class="label small-label">Need a starting point? Tap to add.</p>
    <div class="chips">${SWAP_STARTERS[field].map((t) => `<button class="chip btn-chip" data-act="starter" data-f="${field}" data-v="${esc(t)}">${icon('plus')}${esc(t)}</button>`).join('')}</div>`;

  function scrSwap1() {
    const s = state.swap;
    return `
      ${header({ eyebrow: 'Sunrise Swaps · Step 1 of 3', title: 'What would you like to change?' })}
      ${progress(1, 3)}
      <div class="choice-stack">
        ${[['place', 'Where I live', 'The location or the community'], ['people', 'Who’s around me', 'My neighbors or my hall'], ['both', 'Both', '']].map(([v, l, d]) => `
          <button class="choice ${s.change === v ? 'on' : ''}" aria-pressed="${s.change === v}" data-act="swapchange" data-v="${v}">
            <span class="radio"></span><span><strong class="block">${l}</strong>${d ? `<span class="card-meta">${d}</span>` : ''}</span>
          </button>`).join('')}
      </div>
      <label class="label" for="swhere">Where would you like to be?</label>
      <input id="swhere" type="text" data-bind="where" value="${esc(s.where)}" placeholder="A city, or near someone">
      <button class="btn primary wide big" data-go="swap-2">Next</button>`;
  }

  function scrSwap2() {
    return `
      ${header({ eyebrow: 'Sunrise Swaps · Step 2 of 3', title: 'What’s good about where you are now?', sub: 'Be honest. It helps the next person who might live there.' })}
      ${progress(2, 3)}
      <label class="sr" for="sgood">What’s good about where you are now</label>
      <textarea id="sgood" rows="5" data-bind="goodText" placeholder="For example: the morning light, or a neighbor who always says hello.">${esc(state.swap.goodText)}</textarea>
      ${starters('goodText')}
      <button class="btn primary wide big" data-go="swap-3">Next</button>`;
  }

  function scrSwap3() {
    return `
      ${header({ eyebrow: 'Sunrise Swaps · Step 3 of 3', title: 'What would you like more of?', sub: 'The more specific, the better the match.' })}
      ${progress(3, 3)}
      <label class="sr" for="smore">What would you like more of</label>
      <textarea id="smore" rows="5" data-bind="moreText" placeholder="For example: being closer to my grandkids, or neighbors who garden.">${esc(state.swap.moreText)}</textarea>
      ${starters('moreText')}
      <p class="label">Monthly budget</p>
      <div class="card budget"><strong class="block">Same as now</strong><span class="card-meta">$5,800 – $6,400 a month</span></div>
      <button class="btn primary wide big" data-act="joinpool">Join the swap list</button>
      <p class="muted center small">Nothing changes until you say yes.</p>`;
  }

  function scrSwapPool() {
    const s = state.swap;
    return `
      ${header({ back: false, eyebrow: 'Sunrise Swaps', title: 'You’re on the swap list', sub: 'We’ll let you know when there’s a good match. It usually takes a few weeks.' })}
      <div class="card status-card">
        <p class="status-line"><span class="pulse"></span>Looking for a match</p>
        <p class="label tight">Where</p>
        <p class="card-title">${esc(s.where)}</p>
        <p class="label tight">You’d like more of</p>
        <p>${esc(s.moreText)}</p>
      </div>
      <p class="assure-inline">${icon('lock')}Your neighbors can’t see that you joined.</p>
      <div class="proto-box">
        <p><strong class="block">Prototype shortcut</strong>Skip the wait and see what a match looks like.</p>
        <button class="btn primary wide" data-act="showmatch">Show me a match</button>
      </div>
      <button class="btn wide" data-go="swap-1">${icon('edit')}Change what I’m looking for</button>
      <p class="center"><button class="link" data-act="leavepool">Leave the swap list</button></p>`;
  }

  function scrSwapMatch() {
    const link = (color, title, meta, you) => `<li class="${you ? 'you' : ''}"><span class="dot" style="--c:${color}"></span><div><p class="card-title">${title}</p><p class="card-meta">${meta}</p></div></li>`;
    return `
      ${header({ back: false, eyebrow: 'Sunrise Swaps', title: 'We found a swap', sub: 'A 3-way swap where everyone gets what they asked for.' })}
      <div class="card">
        <ol class="chain">
          ${link('#1F5E8C', 'You → Sunrise of Ann Arbor', '12 min from Sarah · a cooking group on your floor', true)}
          ${link('#C2571A', 'An Ann Arbor resident → La Jolla', 'Wants to be near grandkids')}
          ${link('#2C7449', 'A La Jolla resident → Scottsdale', 'Wants your warmer, quieter building')}
        </ol>
        <p class="badge-ok">${icon('check')}Same price bracket. No change to your monthly cost.</p>
      </div>

      <section class="sec">
        <div class="sec-head"><h2>Your new place</h2></div>
        <div class="card place-card">
          ${photo('apt-304.jpg', 'A bright one-bedroom apartment with a window onto a snowy courtyard', 'place-photo')}
          <div class="pad">
            <p class="card-title">Building A, Apartment 304</p>
            <p class="card-meta">One bedroom · third floor · courtyard view</p>
          </div>
        </div>
        <figure class="quote">
          ${icon('quote')}
          <blockquote>“Morning light is lovely up here. The neighbors on this hall cook together on Sundays: loud, but kind. Winters are long, so the courtyard fire pit is the heart of things.”</blockquote>
          <figcaption class="card-meta">The resident who lives there now</figcaption>
        </figure>
      </section>

      <section class="sec">
        <div class="sec-head"><h2>Circles there</h2></div>
        <div class="card list-card">
          <button class="lrow" data-go="circle" data-id="road">${ctile(CIRCLES.road, 'sm')}<span class="grow"><span class="card-title">Road Stories</span><span class="card-meta">You’re already in it. Marion hosts there.</span></span>${icon('chev', 'chev')}</button>
          <button class="lrow" data-go="circle" data-id="greatlakes">${ctile(CIRCLES.greatlakes, 'sm')}<span class="grow"><span class="card-title">Great Lakes People</span><span class="card-meta">Matches something you listed</span></span>${icon('chev', 'chev')}</button>
        </div>
      </section>

      <div class="btn-stack">
        <button class="btn primary wide big" data-act="acceptswap">Accept swap</button>
        <button class="btn wide" data-act="trystay">${icon('bed')}Try it first: stay a few nights</button>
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
      <div class="hero-art stay-art" aria-hidden="true">
        <span class="house a">${icon('stays')}</span>
        <span class="trail"></span>
        <span class="house b">${icon('people')}</span>
      </div>
      ${header({ back: false, eyebrow: 'Sunrise Stays', title: 'Plan a visit', sub: 'Stay at a Sunrise near the people you want to see. You plan it, and you head home when it’s time.' })}
      ${state.stays.length ? `<section class="sec"><div class="sec-head"><h2>Your upcoming visits</h2></div><div class="list">${state.stays.map((s) => `
        <div class="card ticket">
          ${icon('bed')}
          <div class="grow">
            <p class="card-title">${s.who ? `Visiting ${esc(FAMILY[s.who].name)}` : 'Trying out a campus'}</p>
            <p class="card-meta">${esc(CAMPUSES[s.campus].name)}</p>
            <p class="card-meta">${esc(s.dates)}</p>
          </div>
          <span class="pill ok">Booked</span>
        </div>`).join('')}</div></section>` : ''}
      <section class="sec">
        <div class="sec-head"><h2>Who would you like to see?</h2></div>
        <div class="card list-card">
          ${Object.entries(FAMILY).map(([id, f]) => `
            <button class="lrow" data-act="newstay" data-who="${id}">
              <span class="avatar" style="--c:#7A6A58">${f.name[0]}</span>
              <span class="grow"><span class="card-title">${esc(f.name)}</span><span class="card-meta">${esc(f.rel)} · ${esc(f.city)}</span></span>
              <span class="go-label">Plan ${icon('chev')}</span>
            </button>`).join('')}
        </div>
      </section>
      <button class="btn wide" data-act="newstay">${icon('plus')}Someone else</button>`;
  }

  const stepHead = (n, title, sub = '') => `${header({ eyebrow: `Plan a visit · Step ${n} of 4`, title, sub })}${progress(n, 4)}`;

  function scrPlanWho() {
    const d = state.draft;
    return `
      ${stepHead(1, 'Who are you visiting?')}
      <div class="choice-stack">
        ${Object.entries(FAMILY).map(([id, f]) => `
          <button class="choice ${d.who === id ? 'on' : ''}" data-act="pick" data-f="who" data-v="${id}">
            <span class="radio"></span><span><strong class="block">${esc(f.name)}</strong><span class="card-meta">${esc(f.rel)} · ${esc(f.city)}</span></span>
          </button>`).join('')}
      </div>
      <p class="muted small center">To add someone new, ask the front desk. They’ll save them for next time.</p>`;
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
            <span class="thumb">${o.photo ? `<img src="assets/photos/${o.photo}" alt="" onerror="this.remove()">` : ''}${icon(o.room.startsWith('RV') ? 'car' : 'bed')}</span>
            <span class="grow">
              <strong class="block">${CAMPUSES[o.campus].name}</strong>
              <span class="card-meta">${o.dist} · ${o.room}</span>
              <span class="price">${o.price}</span>${o.note ? `<span class="card-meta small">${o.note}</span>` : ''}
            </span>
            <span class="radio"></span>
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
    const row = (ic, label, value, step) => `<div class="review-row">${icon(ic)}<div class="grow"><p class="label tight">${label}</p><p class="card-title">${value}</p></div><button class="link" data-act="change" data-v="${step}">Change</button></div>`;
    return `
      ${header({ eyebrow: d.trial ? 'Try before you swap' : 'Plan a visit', title: 'Check your visit' })}
      <div class="card review">
        ${row('people', 'Visiting', who ? `${esc(who.name)} · ${esc(who.city)}` : 'Just me', 'plan-who')}
        ${row('cal', 'Dates', `${date.label}<span class="card-meta">${date.nights} nights</span>`, 'plan-when')}
        ${row('bed', 'Staying at', `${CAMPUSES[opt.campus].name}<span class="card-meta">${opt.room} · ${opt.price}</span>`, 'plan-where')}
        ${row('car', 'Getting there', ride.title, 'plan-ride')}
      </div>
      ${who ? `<button class="toggle ${d.notify ? 'on' : ''}" aria-pressed="${!!d.notify}" data-act="notify">
        <span class="box">${icon('check')}</span><span>Send ${esc(who.name)} my plan so ${who.pron} knows I’m coming</span>
      </button>` : ''}
      <p class="assure-inline">${icon('door')}Head home early or stay longer any time. No charge for changing your plans.</p>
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
        <div class="sec-head"><h2>While you’re there</h2></div>
        <p class="hint">Your circles are meeting at ${esc(campus.name)} during your visit.</p>
        <div class="list">${during.map(([gid]) => gatheringCard(gid)).join('')}</div>
      </section>` : ''}
      <section class="sec">
        <div class="sec-head"><h2>Circles at ${esc(campus.name.replace('Sunrise of ', ''))}</h2></div>
        <div class="card list-card">
          <button class="lrow" data-go="circle" data-id="road">${ctile(CIRCLES.road, 'sm')}<span class="grow"><span class="card-title">Road Stories</span><span class="card-meta">You’re a member</span></span>${icon('chev', 'chev')}</button>
          <button class="lrow" data-go="circle" data-id="greatlakes">${ctile(CIRCLES.greatlakes, 'sm')}<span class="grow"><span class="card-title">Great Lakes People</span><span class="card-meta">3 members there</span></span>${icon('chev', 'chev')}</button>
        </div>
      </section>
      <button class="btn primary wide" data-act="staysdone">Done</button>`;
  }

  /* ---------- ME ---------- */
  function scrMe(asPerson = false) {
    const mine = Object.keys(allCircles()).filter((id) => state.joined.has(id));
    return `
      ${asPerson ? backBtn() : ''}
      <header class="person-head">
        ${avatar(ME, 'xl')}
        <p class="eyebrow">${asPerson ? 'That’s you' : 'My profile'}</p>
        <h1>${esc(ME.name)}</h1>
        <p class="card-meta">${CAMPUSES[ME.campus].name} · ${esc(ME.arrived)}</p>
        ${asPerson ? '' : `<button class="btn" data-act="edit">${icon('edit')}Edit my profile</button>`}
      </header>
      ${asPerson ? '' : `<section class="sec">
        <div class="sec-head"><h2>Text size</h2></div>
        <div class="seg three size-seg">
          ${['Regular', 'Large', 'Largest'].map((l, i) => `<button aria-selected="${state.textSize === i}" data-act="textsize" data-v="${i}"><span style="font-size:${1 + i * 0.18}em">A</span>${l}</button>`).join('')}
        </div>
      </section>`}
      ${profileBody(ME, true)}
      <section class="sec">
        <div class="sec-head"><h2>Places I’ve been</h2></div>
        <div class="card map-card"><p class="big-num">${esc(ME.places)}</p><p class="card-meta">Pinned by Linda</p></div>
      </section>
      <section class="sec">
        <div class="sec-head"><h2>My circles</h2></div>
        <div class="card list-card">${mine.map((id) => {
          const c = circleById(id);
          return `<button class="lrow" data-go="circle" data-id="${id}">${ctile(c, 'sm')}<span class="grow"><span class="card-title">${esc(c.name)}</span></span>${icon('chev', 'chev')}</button>`;
        }).join('')}</div>
      </section>
      ${asPerson ? '' : `<button class="btn primary wide" data-act="concierge">${icon('phone')}Call the front desk for help</button>`}`;
  }

  /* ---------- render ---------- */
  const SCREENS = {
    circles: scrCircles, discover: scrDiscover, circle: scrCircle, gathering: scrGathering,
    person: scrPerson, share: scrShare, create: scrCreate,
    swaps: scrSwaps, 'swap-1': scrSwap1, 'swap-2': scrSwap2, 'swap-3': scrSwap3,
    stays: scrStays, 'plan-who': scrPlanWho, 'plan-when': scrPlanWhen, 'plan-where': scrPlanWhere,
    'plan-ride': scrPlanRide, 'plan-review': scrPlanReview, 'stay-done': scrStayDone,
    me: () => scrMe(false),
  };

  function noteKey() {
    const t = top();
    if (t.s === 'swaps') return { pool: 'swap-pool', match: 'swap-match', done: 'swap-done' }[state.swap.status] || 'swaps';
    if (/^swap-\d$/.test(t.s)) return 'swap-form';
    return t.s;
  }

  function render(navigated = false, backward = false) {
    const scr = $('#screen');
    const keep = scr.scrollTop;
    const t = top();
    scr.innerHTML = `<div class="screen-inner ${navigated ? (backward ? 'enter-back' : 'enter') : ''}">${SCREENS[t.s](t.p || {})}</div>`;
    scr.scrollTop = navigated ? 0 : keep;
    $('#app').classList.toggle('scrolled', scr.scrollTop > 6);
    document.querySelectorAll('.tabbar button').forEach((b) => {
      const on = b.dataset.tab === state.tab;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    $('#app').dataset.size = state.textSize;
    renderNotes();
    if (navigated) {
      $('#toast').classList.remove('show');
      const h = $('#screen h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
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
  function popAnim(el) {
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  }

  const ACTIONS = {
    back,
    scope: (el) => { state.discoverScope = el.dataset.v; render(); },
    join: (el) => {
      const c = circleById(el.dataset.id);
      state.joined.add(el.dataset.id);
      render();
      toast(`You joined ${c.name}`);
    },
    leave: (el) => {
      const c = circleById(el.dataset.id);
      state.joined.delete(el.dataset.id);
      render();
      toast(`You left ${c.name}. You can rejoin any time.`);
    },
    tellmore: (el) => {
      const k = el.dataset.key;
      const adding = !state.told.has(k);
      if (adding) state.told.add(k); else state.told.delete(k);
      render();
      if (adding) {
        const btn = document.querySelector(`[data-key="${CSS.escape(k)}"]`);
        if (btn) popAnim(btn);
        toast(`${el.dataset.name} will see you’d like to hear more`);
      }
    },
    rsvp: (el) => {
      state.rsvp[el.dataset.id] = el.dataset.v;
      const g = GATHERINGS[el.dataset.id];
      if (el.dataset.v === 'going') state.joined.add(g.circle);
      render();
      if (el.dataset.v === 'going') toast('See you there! It’s on your home screen.');
    },
    hello: (el) => toast(`${el.dataset.name} will get your hello and can wave back`),
    prompt: (el) => {
      const ta = $('#story');
      ta.value = `${el.dataset.v.replace('…', '')}: `;
      ta.focus();
    },
    photo: () => toast('In the real app, this opens your photos'),
    post: (el) => {
      const text = $('#story').value.trim();
      if (!text) { toast('Write a few words first'); $('#story').focus(); return; }
      const id = el.dataset.id;
      (state.posts[id] = state.posts[id] || []).unshift({ by: 'linda', ago: 'Just now', text, more: 0 });
      back();
      toast(`Shared with ${circleById(id).name}`);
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
      if (!name) { toast('Give your circle a name first'); $('#cname').focus(); return; }
      const about = $('#cabout').value.trim() || 'A new circle. Come say hello.';
      const scope = $('#cscope .choice.on').dataset.v;
      const id = `u${Date.now()}`;
      state.userCircles[id] = {
        name, about, scope, color: '#C2571A', icon: 'circles', cover: null,
        here: 1, across: scope === 'all' ? { members: 1, campuses: 1 } : null,
        members: [], tag: '', gathering: null, posts: [],
      };
      state.joined.add(id);
      stack().pop();
      go('circle', { id });
      toast('Your circle is started. Staff will help plan the first gathering.');
    },
    swapchange: (el) => { state.swap.change = el.dataset.v; render(); },
    starter: (el) => {
      const f = el.dataset.f;
      const ta = document.querySelector(`[data-bind="${f}"]`);
      const cur = (ta ? ta.value : state.swap[f]).trim();
      const add = el.dataset.v;
      state.swap[f] = cur ? `${cur.replace(/[.,\s]+$/, '')}. ${add}.` : `${add}.`;
      if (ta) { ta.value = state.swap[f]; ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
      popAnim(el);
    },
    joinpool: () => {
      state.swap.status = 'pool';
      state.stacks.swaps = [{ s: 'swaps' }];
      render(true);
      toast('You’re on the list. Nothing changes until you say yes.');
    },
    showmatch: () => { state.swap.status = 'match'; render(true); },
    leavepool: () => { state.swap.status = 'none'; render(true); toast('You’ve left the swap list'); },
    keeplooking: () => { state.swap.status = 'pool'; render(true); toast('We’ll keep looking'); },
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
        render(true, true);
      } else {
        el.classList.add('on');
        setTimeout(() => go(next), 160);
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
    staysdone: () => { state.stacks.stays = [{ s: 'stays' }]; render(true, true); },
    textsize: (el) => { state.textSize = Number(el.dataset.v); render(); },
    edit: () => toast('In the real app, you can edit your profile here, or ask the front desk to help'),
    concierge: () => toast('Calling the Scottsdale front desk…'),
  };

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { switchTab(tab.dataset.tab); return; }
    const jump = e.target.closest('[data-jump]');
    if (jump) { switchTab(jump.dataset.jump, true); return; }
    if (e.target.closest('[data-reset]')) {
      state = initialState(); render(true); toast('Prototype reset'); return;
    }
    const g = e.target.closest('[data-go]');
    if (g && $('#app').contains(g)) { go(g.dataset.go, { id: g.dataset.id }); return; }
    const a = e.target.closest('[data-act]');
    if (a && $('#app').contains(a) && ACTIONS[a.dataset.act]) ACTIONS[a.dataset.act](a);
  });
  $('#screen').addEventListener('scroll', (e) => {
    $('#app').classList.toggle('scrolled', e.target.scrollTop > 6);
  }, { passive: true });
  document.addEventListener('input', (e) => {
    const f = e.target.dataset && e.target.dataset.bind;
    if (f) state.swap[f] = e.target.value;
  });

  const params = new URLSearchParams(location.search);
  if (params.has('embed')) document.body.classList.add('embed');
  const startTab = params.get('tab');
  if (startTab && state.stacks[startTab]) state.tab = startTab;

  render();
})();
