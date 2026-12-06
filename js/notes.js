/* "Behind this screen" notes shown beside the phone on wide screens.
   Findings, needs and principles are quoted word for word from the final presentation. */

const P = {
  p1: 'Help people bring and share personal belongings, so new places feel familiar and they don’t feel out of place.',
  p2: 'Make hobbies, past careers, and interests visible, so people can find what they share and have easy conversation starters.',
  p3: 'Let residents organize visits to family and friends, so they feel they’re doing their part in contributing to the relationship.',
  p4: 'Give residents a way to physically relocate to stop them from worrying about getting stuck with people they don’t want to be around.',
};
const N = {
  n1: 'To build and maintain relationships',
  n2: 'To leave social situations when necessary',
  n3: 'To bring home with them wherever they go to feel more comfortable meeting new people',
  n4: 'To quickly learn about someone new without asking questions that feel too personal or invasive',
  n5: 'To have temporary neighbors so there is less pressure to set good/perfect impressions',
};
const F = {
  f1: 'When asked about their favorite or most memorable trips, most told stories about places they “stumbled upon” and spontaneously decided to stay for a few weeks or even months.',
  f2: 'They visit family and friends often, but almost never stay under the same roof, opting to sleep in their RV at night.',
  f3: 'Despite emphasizing they dislike being “stuck in one place”, almost all RV travelers also shared that coming back to their RV at the end of every day regardless of where they are is an important feeling.',
};

const NOTES = {
  circles: {
    solution: 'Sunrise Circles', facet: 'Build',
    lead: 'Circles is the front door, not the profile list. A resident’s first question in a new community is “where do I fit?”, so the home screen answers with groups to belong to and gatherings to show up at.',
    needs: ['n1', 'n3'], principles: ['p1'],
    real: 'Resident-led interest groups on every campus, plus groups that span the whole Sunrise network. Staff help circles book kitchens, rooms and vans for gatherings.',
    extra: 'Principle 01, read broadly: what residents bring into a new place isn’t only furniture. It’s their interests, experiences and stories, and a circle is where they share them.',
  },
  discover: {
    solution: 'Sunrise Circles', facet: 'Build',
    lead: 'Circles are sorted by what the resident already listed about themselves, so the first few always come with a reason to walk in the door.',
    needs: ['n4'], principles: ['p2'],
    real: 'Both campus circles and circles across Sunrise. A resident who moves or visits another campus keeps the same groups.',
  },
  circle: {
    solution: 'Sunrise Circles', facet: 'Build',
    lead: 'A circle is a small, familiar “home” inside a big, unfamiliar community. It’s easier to meet new people from somewhere you already feel you belong.',
    needs: ['n3', 'n1'], principles: ['p1', 'p2'],
    real: 'Each circle has a host resident, a regular gathering and a place on campus. Members can be on this campus or anywhere in the network.',
    extra: '“Tell me more” replaces likes. It invites the next conversation instead of keeping score.',
  },
  share: {
    solution: 'Sunrise Circles', facet: 'Build',
    lead: 'The prompts come from what opened people up in our interviews: stories about trips, places they stumbled upon, and what they used to do.',
    findings: ['f1'], principles: ['p1'],
    real: 'Stories stay inside the circle. Nothing is posted publicly.',
  },
  gathering: {
    solution: 'Sunrise Circles → Stays', facet: 'Build',
    lead: 'Groups within and even across campuses can grow into real gatherings. A gathering at another campus links straight into a short stay there.',
    needs: ['n1'], principles: ['p2', 'p3'],
    real: 'Cross-campus gatherings use the same guest rooms as Sunrise Stays, so getting there is part of the plan, not a separate problem.',
  },
  person: {
    solution: 'Sunrise Circles', facet: 'Build',
    lead: 'Profiles live inside circles rather than in a directory of neighbors. What they have in common shows first, then “ask me about” prompts that make starting a conversation easy.',
    needs: ['n4'], principles: ['p2'],
    real: 'Residents choose what goes on their profile. Nothing about health, finances or family is shown.',
  },
  create: {
    solution: 'Sunrise Circles', facet: 'Build',
    lead: 'Any resident can start a circle. Three questions, no setup.',
    needs: ['n1'], principles: ['p2'],
    real: 'A life-enrichment staff member checks in with every new circle host and helps book a space for the first gathering.',
  },
  swaps: {
    solution: 'Sunrise Swaps', facet: 'Maintain',
    lead: 'Most residents will never use swaps. The benefit comes from knowing they could, which lowers the pressure to perform for neighbors. There is also a sense of discomfort when grappling with the idea that a retirement home is the last place that a resident will ever see, and simply having the ability to move – regardless of whether or not they use it – addresses that fear and makes moving in feel more comfortable.',
    needs: ['n2', 'n5'], principles: ['p4'],
    real: 'A transfer program across Sunrise communities. Residents who want a change join a private pool and a matching model looks for swaps, including multi-way swaps.',
    extra: 'For Sunrise, this targets the hardest part: getting people to move in earlier, not getting them to stay.',
  },
  'swap-form': {
    solution: 'Sunrise Swaps', facet: 'Maintain',
    lead: 'Residents describe, in their own words, what is and isn’t working where they live now. That honest feedback is what makes a swap better than guessing at an empty apartment. Tap-to-add starters help anyone unsure where to begin, without limiting what they can say.',
    needs: ['n2'], principles: ['p4'],
    real: 'Matching considers location, neighbors, circles nearby and price bracket. Notes are shared only with a matched resident, and never with neighbors.',
  },
  'swap-pool': {
    solution: 'Sunrise Swaps', facet: 'Maintain',
    lead: 'Being in the pool changes nothing. Residents can leave at any time, and nobody on their hall can see they joined.',
    needs: ['n2', 'n5'], principles: ['p4'],
    real: 'Swaps are batched across the network. Most matches would take weeks, not days.',
  },
  'swap-match': {
    solution: 'Sunrise Swaps → Stays', facet: 'Maintain',
    lead: 'The match shows the people and circles at the new place, plus words from the person who lives there now. Residents can try it first with a short stay before saying yes.',
    needs: ['n2', 'n1'], principles: ['p4'],
    real: 'Everyone in the swap has to say yes. A move coordinator handles the rest. If a swap changes price brackets, the difference is shown before anyone agrees.',
  },
  'swap-done': {
    solution: 'Sunrise Swaps', facet: 'Maintain',
    lead: 'Circles that span Sunrise come along. The relationships a resident has built don’t reset when they move.',
    needs: ['n1'], principles: ['p4'],
    real: 'Move coordinators, movers and a welcome from circle members at the new campus.',
  },
  stays: {
    solution: 'Sunrise Stays', facet: 'Maintain',
    lead: 'In senior living, family visits happen on the family’s schedule. Stays lets residents be the ones who visit, so the relationship isn’t one-sided.',
    findings: ['f2'], needs: ['n1'], principles: ['p3'],
    real: 'A few rooms set aside at each campus for short stays, and Sunrise drivers who help with transportation between communities.',
  },
  'plan-who': {
    solution: 'Sunrise Stays', facet: 'Maintain',
    lead: 'The visit starts with the person, not the place. The resident plans it.',
    needs: ['n1'], principles: ['p3'],
    real: 'Family and friends are saved once and reused for every visit.',
  },
  'plan-when': {
    solution: 'Sunrise Stays', facet: 'Maintain',
    lead: 'A few ready-made date choices instead of a calendar picker. Simpler for older hands and eyes.',
    needs: ['n1'], principles: ['p3'],
    real: 'Dates shown are ones when a guest room is open at a nearby campus.',
  },
  'plan-where': {
    solution: 'Sunrise Stays', facet: 'Maintain',
    lead: 'Stay nearby, not under the same roof. Residents get their own room and their own routine, and family gets their space back at night.',
    findings: ['f2', 'f3'], needs: ['n2'], principles: ['p3'],
    real: 'Guest suites at nearby campuses, and RV pads where a campus has them.',
  },
  'plan-ride': {
    solution: 'Sunrise Stays', facet: 'Maintain',
    lead: 'Getting there is often the hardest part. Sunrise already has drivers on campus; Stays extends them to airports and nearby communities.',
    needs: ['n1'], principles: ['p3'],
    real: 'Drivers and pickups are coordinated by the home campus and the host campus.',
  },
  'plan-review': {
    solution: 'Sunrise Stays', facet: 'Maintain',
    lead: 'One screen to check everything, with plain “Change” links instead of going back step by step.',
    needs: ['n1'], principles: ['p3'],
    real: 'Booking holds the guest room and schedules the rides.',
  },
  'stay-done': {
    solution: 'Sunrise Stays + Circles', facet: 'Maintain',
    lead: 'They stay nearby, not under the same roof, and head home when it’s time. Ending early is free, and the trip links back to circles meeting at that campus.',
    needs: ['n1', 'n2'], principles: ['p3'],
    real: 'The family member gets the plan, so they know a visit is coming rather than having to organize one.',
  },
  me: {
    solution: 'Profile & settings', facet: 'Build',
    lead: 'The profile is what other circle members see. Text size is on the main settings screen because many residents will need it right away.',
    needs: ['n4'], principles: ['p2'],
    real: 'A concierge at every campus can help set up a profile in person.',
  },
};
