/* ============================================================
   Demo data — single source of truth.
   All dates are computed relative to "today" so the demo
   always looks current. Session-only: refresh = reset.
   ============================================================ */
(function () {
  const now = new Date();
  // D(offsetDays, hour, min) -> Date relative to today
  function D(off, h, m) {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + off, h == null ? 9 : h, m || 0);
  }
  function minsAgo(mins) { return new Date(Date.now() - mins * 60000); }
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // last n month labels ending this month
  function monthLabels(n) {
    const out = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      out.push(MONTHS[d.getMonth()]);
    }
    return out;
  }

  const DB = {};
  DB.now = now;
  DB.D = D;
  DB.minsAgo = minsAgo;
  DB.monthLabels = monthLabels;

  /* ---------- Agency + locations ---------- */
  DB.agency = { name: 'Mahadev', tagline: 'Automations & Marketing' };
  DB.locations = [
    { id: 'loc1', name: 'Radiance Dental & Med Spa', city: 'Austin, TX', color: '#e0538f', initial: 'R' },
    { id: 'loc2', name: 'Iron Tribe Fitness Co.', city: 'Denver, CO', color: '#e58f0d', initial: 'I' },
    { id: 'loc3', name: 'Skyline Realty Group', city: 'Miami, FL', color: '#0ea5a5', initial: 'S' },
    { id: 'loc4', name: 'ProFlow Plumbing & HVAC', city: 'Phoenix, AZ', color: '#7c5cff', initial: 'P' },
    { id: 'loc5', name: 'Lotus Wellness Spa', city: 'San Diego, CA', color: '#149e60', initial: 'L' }
  ];
  DB.activeLocation = DB.locations[0];

  DB.users = [
    { id: 'u1', name: 'Rounak Singh', role: 'Agency Admin', color: '#0d74d6' },
    { id: 'u2', name: 'Priya Sharma', role: 'Front Desk', color: '#e0538f' },
    { id: 'u3', name: 'Jake Turner', role: 'Treatment Coordinator', color: '#149e60' },
    { id: 'u4', name: 'Maria Lopez', role: 'Practice Manager', color: '#7c5cff' }
  ];
  DB.me = DB.users[0];

  /* ---------- Contacts ---------- */
  DB.contacts = [
    { id: 'c01', name: 'Amelia Brooks',   email: 'amelia.brooks@gmail.com',   phone: '(512) 555-0142', tags: ['hot-lead', 'invisalign'],        source: 'Facebook Ads',   type: 'Lead',     created: D(-2, 11, 5),  owner: 'Priya Sharma' },
    { id: 'c02', name: 'Marcus Reid',     email: 'marcus.reid@outlook.com',   phone: '(512) 555-0187', tags: ['new-lead', 'implants'],          source: 'Google Ads',     type: 'Lead',     created: D(-1, 9, 40),  owner: 'Jake Turner' },
    { id: 'c03', name: 'Sofia Hernandez', email: 'sofia.hz@gmail.com',        phone: '(512) 555-0129', tags: ['customer', 'vip', 'membership'], source: 'Referral',       type: 'Customer', created: D(-210),       owner: 'Priya Sharma' },
    { id: 'c04', name: 'Daniel Kim',      email: 'daniel.kim@yahoo.com',      phone: '(512) 555-0173', tags: ['customer', 'whitening'],         source: 'Google Organic', type: 'Customer', created: D(-95),        owner: 'Jake Turner' },
    { id: 'c05', name: 'Priyanka Mehta',  email: 'priyanka.m@gmail.com',      phone: '(512) 555-0114', tags: ['hot-lead', 'botox'],             source: 'Instagram',      type: 'Lead',     created: D(-3, 15, 20), owner: 'Priya Sharma' },
    { id: 'c06', name: 'Tyler Nguyen',    email: 'tyler.ng@gmail.com',        phone: '(512) 555-0166', tags: ['new-lead'],                      source: 'Website Form',   type: 'Lead',     created: D(0, 8, 25),   owner: 'Priya Sharma' },
    { id: 'c07', name: 'Grace Coleman',   email: 'grace.coleman@gmail.com',   phone: '(512) 555-0158', tags: ['customer', 'membership'],        source: 'Walk-in',        type: 'Customer', created: D(-320),       owner: 'Maria Lopez' },
    { id: 'c08', name: 'Hassan Ali',      email: 'hassan.ali@hotmail.com',    phone: '(512) 555-0191', tags: ['follow-up', 'veneers'],          source: 'GMB Call',       type: 'Lead',     created: D(-6, 13, 10), owner: 'Jake Turner' },
    { id: 'c09', name: 'Lily Thompson',   email: 'lily.t@gmail.com',          phone: '(512) 555-0135', tags: ['customer', 'hydrafacial'],       source: 'Instagram',      type: 'Customer', created: D(-64),        owner: 'Priya Sharma' },
    { id: 'c10', name: 'Robert Castillo', email: 'r.castillo@gmail.com',      phone: '(512) 555-0107', tags: ['reactivation'],                  source: 'Database',       type: 'Lead',     created: D(-400),       owner: 'Maria Lopez' },
    { id: 'c11', name: 'Emma Wilson',     email: 'emma.wilson@gmail.com',     phone: '(512) 555-0148', tags: ['hot-lead', 'smile-makeover'],    source: 'Facebook Ads',   type: 'Lead',     created: D(-4, 10, 45), owner: 'Jake Turner' },
    { id: 'c12', name: 'Noah Patel',      email: 'noah.patel@gmail.com',      phone: '(512) 555-0122', tags: ['new-lead', 'whitening'],         source: 'Google Ads',     type: 'Lead',     created: D(-1, 16, 30), owner: 'Priya Sharma' },
    { id: 'c13', name: 'Olivia Bennett',  email: 'olivia.b@gmail.com',        phone: '(512) 555-0176', tags: ['customer', 'vip'],               source: 'Referral',       type: 'Customer', created: D(-540),       owner: 'Maria Lopez' },
    { id: 'c14', name: 'Ethan Ross',      email: 'ethan.ross@gmail.com',      phone: '(512) 555-0119', tags: ['no-show', 'follow-up'],          source: 'Facebook Ads',   type: 'Lead',     created: D(-12),        owner: 'Jake Turner' },
    { id: 'c15', name: 'Ava Mitchell',    email: 'ava.mitchell@gmail.com',    phone: '(512) 555-0183', tags: ['customer', 'botox'],             source: 'Instagram',      type: 'Customer', created: D(-150),       owner: 'Priya Sharma' },
    { id: 'c16', name: 'Vikram Rao',      email: 'vikram.rao@gmail.com',      phone: '(512) 555-0161', tags: ['hot-lead', 'implants'],          source: 'GMB Call',       type: 'Lead',     created: D(-5, 12, 15), owner: 'Jake Turner' },
    { id: 'c17', name: 'Chloe Adams',     email: 'chloe.adams@gmail.com',     phone: '(512) 555-0139', tags: ['new-lead', 'laser'],             source: 'Website Form',   type: 'Lead',     created: D(-2, 14, 50), owner: 'Priya Sharma' },
    { id: 'c18', name: 'James Okafor',    email: 'james.okafor@gmail.com',    phone: '(512) 555-0195', tags: ['customer'],                      source: 'Walk-in',        type: 'Customer', created: D(-88),        owner: 'Maria Lopez' },
    { id: 'c19', name: 'Mia Sanders',     email: 'mia.sanders@gmail.com',     phone: '(512) 555-0111', tags: ['follow-up', 'invisalign'],       source: 'Google Ads',     type: 'Lead',     created: D(-9),         owner: 'Jake Turner' },
    { id: 'c20', name: 'Lucas Ferreira',  email: 'lucas.f@gmail.com',         phone: '(512) 555-0153', tags: ['new-lead'],                      source: 'Facebook Ads',   type: 'Lead',     created: D(0, 7, 55),   owner: 'Priya Sharma' },
    { id: 'c21', name: 'Zoe Richardson',  email: 'zoe.r@gmail.com',           phone: '(512) 555-0168', tags: ['customer', 'membership'],        source: 'Referral',       type: 'Customer', created: D(-260),       owner: 'Maria Lopez' },
    { id: 'c22', name: 'Aiden Murphy',    email: 'aiden.murphy@gmail.com',    phone: '(512) 555-0126', tags: ['hot-lead', 'veneers'],           source: 'Instagram',      type: 'Lead',     created: D(-7, 11, 35), owner: 'Jake Turner' },
    { id: 'c23', name: 'Isabella Cruz',   email: 'isabella.cruz@gmail.com',   phone: '(512) 555-0144', tags: ['customer', 'hydrafacial'],       source: 'Google Organic', type: 'Customer', created: D(-120),       owner: 'Priya Sharma' },
    { id: 'c24', name: 'Kabir Singh',     email: 'kabir.singh@gmail.com',     phone: '(512) 555-0179', tags: ['new-lead', 'whitening'],         source: 'GMB Call',       type: 'Lead',     created: D(-1, 13, 5),  owner: 'Priya Sharma' },
    { id: 'c25', name: 'Harper Lewis',    email: 'harper.lewis@gmail.com',    phone: '(512) 555-0132', tags: ['reactivation'],                  source: 'Database',       type: 'Lead',     created: D(-380),       owner: 'Maria Lopez' },
    { id: 'c26', name: 'Leo Martinez',    email: 'leo.martinez@gmail.com',    phone: '(512) 555-0197', tags: ['customer', 'root-canal'],        source: 'Walk-in',        type: 'Customer', created: D(-45),        owner: 'Jake Turner' },
    { id: 'c27', name: 'Nora Fitzgerald', email: 'nora.f@gmail.com',          phone: '(512) 555-0105', tags: ['hot-lead', 'smile-makeover'],    source: 'Facebook Ads',   type: 'Lead',     created: D(-3, 9, 20),  owner: 'Priya Sharma' },
    { id: 'c28', name: 'Dev Sharma',      email: 'dev.sharma@gmail.com',      phone: '(512) 555-0150', tags: ['new-lead', 'laser'],             source: 'Instagram',      type: 'Lead',     created: D(0, 10, 10),  owner: 'Jake Turner' }
  ];
  DB.contactById = function (id) { return DB.contacts.find(function (c) { return c.id === id; }); };

  /* ---------- Pipelines & opportunities ---------- */
  DB.pipelines = [
    { id: 'p1', name: 'New Patient Pipeline', stages: [
      { id: 's1', name: 'New Lead' },
      { id: 's2', name: 'Contacted' },
      { id: 's3', name: 'Appointment Booked' },
      { id: 's4', name: 'Consult Completed' },
      { id: 's5', name: 'Won' }
    ]},
    { id: 'p2', name: 'Membership Upsell', stages: [
      { id: 'm1', name: 'Prospect' },
      { id: 'm2', name: 'Offer Sent' },
      { id: 'm3', name: 'Negotiation' },
      { id: 'm4', name: 'Won' }
    ]}
  ];

  DB.opportunities = [
    { id: 'o01', name: 'Invisalign Full Case',       contactId: 'c01', pipelineId: 'p1', stageId: 's3', value: 4800, source: 'Facebook Ads',   created: D(-2),  status: 'open' },
    { id: 'o02', name: 'Dental Implants x2',         contactId: 'c02', pipelineId: 'p1', stageId: 's2', value: 7200, source: 'Google Ads',     created: D(-1),  status: 'open' },
    { id: 'o03', name: 'Botox Package (3 areas)',    contactId: 'c05', pipelineId: 'p1', stageId: 's3', value: 990,  source: 'Instagram',      created: D(-3),  status: 'open' },
    { id: 'o04', name: 'Teeth Whitening — Zoom',     contactId: 'c06', pipelineId: 'p1', stageId: 's1', value: 450,  source: 'Website Form',   created: D(0),   status: 'open' },
    { id: 'o05', name: 'Porcelain Veneers x6',       contactId: 'c08', pipelineId: 'p1', stageId: 's4', value: 8400, source: 'GMB Call',       created: D(-6),  status: 'open' },
    { id: 'o06', name: 'Smile Makeover Consult',     contactId: 'c11', pipelineId: 'p1', stageId: 's2', value: 6500, source: 'Facebook Ads',   created: D(-4),  status: 'open' },
    { id: 'o07', name: 'Zoom Whitening',             contactId: 'c12', pipelineId: 'p1', stageId: 's1', value: 450,  source: 'Google Ads',     created: D(-1),  status: 'open' },
    { id: 'o08', name: 'No-Show Recovery — Exam',    contactId: 'c14', pipelineId: 'p1', stageId: 's2', value: 320,  source: 'Facebook Ads',   created: D(-12), status: 'open' },
    { id: 'o09', name: 'Implant Consult',            contactId: 'c16', pipelineId: 'p1', stageId: 's3', value: 3900, source: 'GMB Call',       created: D(-5),  status: 'open' },
    { id: 'o10', name: 'Laser Hair Removal Pkg',     contactId: 'c17', pipelineId: 'p1', stageId: 's1', value: 1250, source: 'Website Form',   created: D(-2),  status: 'open' },
    { id: 'o11', name: 'Invisalign Consult',         contactId: 'c19', pipelineId: 'p1', stageId: 's4', value: 5200, source: 'Google Ads',     created: D(-9),  status: 'open' },
    { id: 'o12', name: 'New Patient Exam',           contactId: 'c20', pipelineId: 'p1', stageId: 's1', value: 280,  source: 'Facebook Ads',   created: D(0),   status: 'open' },
    { id: 'o13', name: 'Veneers Consult',            contactId: 'c22', pipelineId: 'p1', stageId: 's3', value: 7800, source: 'Instagram',      created: D(-7),  status: 'open' },
    { id: 'o14', name: 'Zoom Whitening',             contactId: 'c24', pipelineId: 'p1', stageId: 's2', value: 450,  source: 'GMB Call',       created: D(-1),  status: 'open' },
    { id: 'o15', name: 'Reactivation — Cleaning',    contactId: 'c25', pipelineId: 'p1', stageId: 's2', value: 180,  source: 'Database',       created: D(-8),  status: 'open' },
    { id: 'o16', name: 'Smile Makeover',             contactId: 'c27', pipelineId: 'p1', stageId: 's4', value: 9200, source: 'Facebook Ads',   created: D(-3),  status: 'open' },
    { id: 'o17', name: 'Laser Pkg — 6 sessions',     contactId: 'c28', pipelineId: 'p1', stageId: 's1', value: 1250, source: 'Instagram',      created: D(0),   status: 'open' },
    { id: 'o18', name: 'Hydrafacial Series',         contactId: 'c09', pipelineId: 'p1', stageId: 's5', value: 780,  source: 'Instagram',      created: D(-20), status: 'won' },
    { id: 'o19', name: 'Root Canal + Crown',         contactId: 'c26', pipelineId: 'p1', stageId: 's5', value: 2400, source: 'Walk-in',        created: D(-15), status: 'won' },
    { id: 'o20', name: 'Botox — Full Face',          contactId: 'c15', pipelineId: 'p1', stageId: 's5', value: 1350, source: 'Instagram',      created: D(-18), status: 'won' },
    { id: 'o21', name: 'Whitening + Cleaning',       contactId: 'c04', pipelineId: 'p1', stageId: 's5', value: 620,  source: 'Google Organic', created: D(-25), status: 'won' },
    { id: 'o22', name: 'Reactivation — Exam',        contactId: 'c10', pipelineId: 'p1', stageId: 's2', value: 280,  source: 'Database',       created: D(-10), status: 'open' },
    { id: 'o23', name: 'Glow Membership — Annual',   contactId: 'c03', pipelineId: 'p2', stageId: 'm4', value: 1188, source: 'Referral',       created: D(-30), status: 'won' },
    { id: 'o24', name: 'Glow Membership — Annual',   contactId: 'c07', pipelineId: 'p2', stageId: 'm2', value: 1188, source: 'Walk-in',        created: D(-6),  status: 'open' },
    { id: 'o25', name: 'Glow Membership — Annual',   contactId: 'c21', pipelineId: 'p2', stageId: 'm3', value: 1188, source: 'Referral',       created: D(-9),  status: 'open' },
    { id: 'o26', name: 'Glow Membership — Monthly',  contactId: 'c13', pipelineId: 'p2', stageId: 'm2', value: 1188, source: 'Referral',       created: D(-4),  status: 'open' },
    { id: 'o27', name: 'Glow Membership — Monthly',  contactId: 'c23', pipelineId: 'p2', stageId: 'm1', value: 1188, source: 'Google Organic', created: D(-2),  status: 'open' },
    { id: 'o28', name: 'Glow Membership — Annual',   contactId: 'c18', pipelineId: 'p2', stageId: 'm1', value: 1188, source: 'Walk-in',        created: D(-1),  status: 'open' }
  ];

  /* ---------- Conversations ---------- */
  DB.conversations = [
    { id: 'v01', contactId: 'c01', channel: 'sms', unread: 2, starred: true, msgs: [
      { dir: 'in',  text: 'Hi! I saw your Invisalign ad on Facebook. How much does a full treatment cost?', at: D(-1, 18, 42) },
      { dir: 'out', text: 'Hi Amelia! Great to hear from you 😊 Full Invisalign cases at Radiance start at $3,900 and include all retainers. Would you like a free 3D smile scan this week?', at: D(-1, 18, 44) },
      { dir: 'in',  text: 'That sounds better than I expected. What times do you have?', at: D(-1, 19, 10) },
      { dir: 'out', text: 'We have Thursday 2:30 PM or Friday 11:00 AM open with Dr. Patel. Which works better?', at: D(-1, 19, 12) },
      { dir: 'in',  text: 'Thursday 2:30 works! Do I need to bring anything?', at: minsAgo(38) },
      { dir: 'in',  text: 'Also — do you take Delta Dental?', at: minsAgo(36) }
    ]},
    { id: 'v02', contactId: 'c06', channel: 'fb', unread: 1, starred: false, msgs: [
      { dir: 'in',  text: 'Hey, do you guys do same-day whitening?', at: minsAgo(96) },
      { dir: 'out', text: 'Hi Tyler! Yes — our Zoom whitening session takes about 60 minutes and you leave 4–6 shades brighter. $450 all-in.', at: minsAgo(90) },
      { dir: 'in',  text: 'Nice. Is this Saturday possible?', at: minsAgo(52) }
    ]},
    { id: 'v03', contactId: 'c05', channel: 'ig', unread: 1, starred: false, msgs: [
      { dir: 'in',  text: 'Saw your Botox before/after reel 😍 how much for 3 areas?', at: D(0, 8, 5) },
      { dir: 'out', text: 'Hi Priyanka! 3 areas is $990 this month (normally $1,140). Our injector Nurse Kelly has openings Tue & Wed.', at: D(0, 8, 12) },
      { dir: 'in',  text: 'Wednesday afternoon would be perfect', at: minsAgo(140) }
    ]},
    { id: 'v04', contactId: 'c16', channel: 'call', unread: 0, starred: false, msgs: [
      { dir: 'in',  text: '📞 Missed call (2 attempts)', at: D(-1, 12, 31) },
      { dir: 'out', text: 'Hi Vikram, sorry we missed your call! This is Radiance Dental & Med Spa — how can we help? You can also book directly here: radiance.link/book', at: D(-1, 12, 32) },
      { dir: 'in',  text: 'Thanks for the quick text. I was calling about implant pricing for two front teeth.', at: D(-1, 13, 5) },
      { dir: 'out', text: 'Of course — implant + crown runs $3,400–$3,900 per tooth depending on bone grafting. Dr. Patel does free implant consults; want me to grab you a slot?', at: D(-1, 13, 8) }
    ]},
    { id: 'v05', contactId: 'c03', channel: 'wa', unread: 0, starred: true, msgs: [
      { dir: 'in',  text: 'Hi Priya! Can I move my hydrafacial from Friday to next Monday?', at: D(-1, 10, 15) },
      { dir: 'out', text: 'Of course, Sofia! Moved you to Monday 3:00 PM with Ana. Your Glow membership discount is applied as always 💆‍♀️', at: D(-1, 10, 21) },
      { dir: 'in',  text: 'You guys are the best ❤️', at: D(-1, 10, 24) }
    ]},
    { id: 'v06', contactId: 'c08', channel: 'sms', unread: 0, starred: false, msgs: [
      { dir: 'out', text: 'Hi Hassan, following up on your veneers consult with Dr. Patel. Your custom treatment plan is ready — 6 porcelain veneers at $8,400 with 12-month 0% financing available. Any questions I can answer?', at: D(-2, 15, 30) },
      { dir: 'in',  text: 'The financing option is interesting. Can you send the breakdown?', at: D(-2, 16, 2) },
      { dir: 'out', text: 'Just emailed it! 12 payments of $700, zero interest, approval takes ~2 minutes online.', at: D(-2, 16, 6) }
    ]},
    { id: 'v07', contactId: 'c11', channel: 'email', unread: 1, starred: false, msgs: [
      { dir: 'out', text: 'Subject: Your Smile Makeover plan from Radiance ✨\n\nHi Emma,\n\nThank you for your interest! Attached is your personalized smile makeover plan including whitening, contouring and two veneers. Total investment: $6,500 with flexible payment plans.\n\nWarmly,\nJake Turner', at: D(-3, 11, 0) },
      { dir: 'in',  text: 'Subject: RE: Your Smile Makeover plan\n\nThis looks great. Could we do the whitening first and stage the rest over 3 months?', at: D(0, 7, 45) }
    ]},
    { id: 'v08', contactId: 'c19', channel: 'sms', unread: 0, starred: false, msgs: [
      { dir: 'out', text: 'Hi Mia! Reminder: your Invisalign consult is tomorrow at 11:00 AM with Dr. Patel. Reply C to confirm or R to reschedule.', at: D(-1, 11, 0) },
      { dir: 'in',  text: 'C', at: D(-1, 11, 14) },
      { dir: 'out', text: 'Confirmed ✅ See you tomorrow, Mia!', at: D(-1, 11, 15) }
    ]},
    { id: 'v09', contactId: 'c22', channel: 'ig', unread: 0, starred: false, msgs: [
      { dir: 'in',  text: 'Your veneer transformations are unreal. I have a wedding in June — is that enough time?', at: D(-4, 20, 12) },
      { dir: 'out', text: 'Congratulations Aiden! 🎉 June is perfect — veneers take 2–3 visits over about 3 weeks. Let’s get you a consult this week so you’re camera-ready with time to spare.', at: D(-4, 20, 30) },
      { dir: 'in',  text: 'Booked the Thursday slot from your link 👍', at: D(-3, 9, 2) }
    ]},
    { id: 'v10', contactId: 'c04', channel: 'sms', unread: 0, starred: false, msgs: [
      { dir: 'out', text: 'Hi Daniel! Thanks for visiting Radiance today. It would mean the world if you left us a quick Google review: radiance.link/review 🙏', at: D(-5, 17, 5) },
      { dir: 'in',  text: 'Done! Dr. Patel and the team were awesome.', at: D(-5, 18, 40) },
      { dir: 'out', text: 'You’re the best — see you at your 6-month cleaning!', at: D(-5, 18, 44) }
    ]},
    { id: 'v11', contactId: 'c27', channel: 'sms', unread: 1, starred: false, msgs: [
      { dir: 'in',  text: 'Hi, I filled out the smile makeover form. When could I come in?', at: D(0, 6, 58) },
      { dir: 'out', text: 'Hi Nora! Lightning fast — love it. We can see you today at 4:15 PM or tomorrow 9:30 AM. Which do you prefer?', at: D(0, 7, 0) },
      { dir: 'in',  text: 'Tomorrow 9:30 please!', at: minsAgo(210) }
    ]},
    { id: 'v12', contactId: 'c07', channel: 'email', unread: 0, starred: false, msgs: [
      { dir: 'out', text: 'Subject: Your Glow Membership offer inside 💎\n\nHi Grace,\n\nAs one of our favorite regulars, you qualify for the Glow Annual Membership: 12 facials, 2 whitening sessions and 15% off all injectables — $99/month.\n\nShall I reserve your spot?', at: D(-6, 9, 30) },
      { dir: 'in',  text: 'Subject: RE: Your Glow Membership offer\n\nTempting! Does it cover dermaplaning add-ons too?', at: D(-5, 14, 12) },
      { dir: 'out', text: 'Subject: RE: RE: Your Glow Membership offer\n\nIt does — add-ons are 20% off for members. I’ll hold the intro rate until Friday for you.', at: D(-5, 15, 0) }
    ]}
  ];

  /* ---------- Calendars & appointments ---------- */
  DB.calendars = [
    { id: 'cal1', name: 'New Patient Consults', color: '#188bf6' },
    { id: 'cal2', name: 'Treatments', color: '#7c5cff' },
    { id: 'cal3', name: 'Follow-ups & Cleanings', color: '#149e60' },
    { id: 'cal4', name: 'Med Spa Sessions', color: '#e0538f' }
  ];

  DB.appointments = [
    { id: 'a01', title: 'Invisalign Consult — Amelia Brooks',   contactId: 'c01', calendarId: 'cal1', start: D(2, 14, 30),  dur: 45, status: 'confirmed' },
    { id: 'a02', title: 'Implant Consult — Vikram Rao',         contactId: 'c16', calendarId: 'cal1', start: D(1, 10, 0),   dur: 60, status: 'confirmed' },
    { id: 'a03', title: 'Botox 3 Areas — Priyanka Mehta',       contactId: 'c05', calendarId: 'cal4', start: D(1, 15, 0),   dur: 30, status: 'new' },
    { id: 'a04', title: 'Smile Makeover Consult — Nora F.',     contactId: 'c27', calendarId: 'cal1', start: D(1, 9, 30),   dur: 45, status: 'confirmed' },
    { id: 'a05', title: 'Hydrafacial — Sofia Hernandez',        contactId: 'c03', calendarId: 'cal4', start: D(4, 15, 0),   dur: 50, status: 'confirmed' },
    { id: 'a06', title: 'Veneers Prep — Hassan Ali',            contactId: 'c08', calendarId: 'cal2', start: D(5, 11, 0),   dur: 90, status: 'confirmed' },
    { id: 'a07', title: 'Zoom Whitening — Tyler Nguyen',        contactId: 'c06', calendarId: 'cal2', start: D(6, 13, 0),   dur: 60, status: 'new' },
    { id: 'a08', title: 'Invisalign Consult — Mia Sanders',     contactId: 'c19', calendarId: 'cal1', start: D(0, 11, 0),   dur: 45, status: 'confirmed' },
    { id: 'a09', title: '6-mo Cleaning — Olivia Bennett',       contactId: 'c13', calendarId: 'cal3', start: D(0, 15, 30),  dur: 40, status: 'confirmed' },
    { id: 'a10', title: 'Veneers Consult — Aiden Murphy',       contactId: 'c22', calendarId: 'cal1', start: D(3, 14, 0),   dur: 45, status: 'confirmed' },
    { id: 'a11', title: 'Laser Session 1 — Chloe Adams',        contactId: 'c17', calendarId: 'cal4', start: D(7, 16, 0),   dur: 30, status: 'new' },
    { id: 'a12', title: 'Crown Seat — Leo Martinez',            contactId: 'c26', calendarId: 'cal2', start: D(8, 10, 30),  dur: 60, status: 'confirmed' },
    { id: 'a13', title: 'Membership Facial — Zoe Richardson',   contactId: 'c21', calendarId: 'cal4', start: D(9, 12, 0),   dur: 50, status: 'confirmed' },
    { id: 'a14', title: 'Consult — Emma Wilson',                contactId: 'c11', calendarId: 'cal1', start: D(-2, 13, 30), dur: 45, status: 'showed' },
    { id: 'a15', title: 'Exam — Ethan Ross',                    contactId: 'c14', calendarId: 'cal1', start: D(-3, 9, 0),   dur: 30, status: 'no-show' },
    { id: 'a16', title: 'Botox Touch-up — Ava Mitchell',        contactId: 'c15', calendarId: 'cal4', start: D(-4, 14, 0),  dur: 20, status: 'showed' },
    { id: 'a17', title: 'Root Canal — Leo Martinez',            contactId: 'c26', calendarId: 'cal2', start: D(-6, 11, 0),  dur: 90, status: 'showed' },
    { id: 'a18', title: 'Cleaning — James Okafor',              contactId: 'c18', calendarId: 'cal3', start: D(-1, 16, 0),  dur: 40, status: 'showed' },
    { id: 'a19', title: 'Hydrafacial — Isabella Cruz',          contactId: 'c23', calendarId: 'cal4', start: D(-5, 12, 30), dur: 50, status: 'showed' },
    { id: 'a20', title: 'Whitening — Daniel Kim',               contactId: 'c04', calendarId: 'cal2', start: D(-5, 15, 0),  dur: 60, status: 'showed' },
    { id: 'a21', title: 'Consult — Harper Lewis',               contactId: 'c25', calendarId: 'cal1', start: D(12, 10, 0),  dur: 30, status: 'new' },
    { id: 'a22', title: 'Filling — Marcus Reid',                contactId: 'c02', calendarId: 'cal2', start: D(10, 9, 30),  dur: 45, status: 'new' }
  ];

  /* ---------- Tasks & manual actions ---------- */
  DB.tasks = [
    { id: 't1', title: 'Call Amelia re: Delta Dental coverage', contactId: 'c01', due: D(0, 12, 0),  done: false, assignee: 'Priya Sharma' },
    { id: 't2', title: 'Send financing link to Hassan',         contactId: 'c08', due: D(0, 15, 0),  done: false, assignee: 'Jake Turner' },
    { id: 't3', title: 'Confirm Saturday availability for Tyler', contactId: 'c06', due: D(0, 17, 0), done: false, assignee: 'Priya Sharma' },
    { id: 't4', title: 'Prepare veneer shade guide for Aiden',   contactId: 'c22', due: D(1, 9, 0),  done: false, assignee: 'Jake Turner' },
    { id: 't5', title: 'Follow up on Grace’s membership offer', contactId: 'c07', due: D(1, 11, 0), done: false, assignee: 'Maria Lopez' },
    { id: 't6', title: 'Upload new Botox before/afters to IG',   contactId: null,  due: D(-1, 10, 0), done: true,  assignee: 'Priya Sharma' },
    { id: 't7', title: 'Reconcile May membership invoices',      contactId: null,  due: D(-1, 16, 0), done: true,  assignee: 'Maria Lopez' }
  ];

  DB.manualActions = [
    { id: 'ma1', type: 'call', contactId: 'c02', note: 'Speed-to-lead: new Google Ads implant lead — call within 5 min window' },
    { id: 'ma2', type: 'sms',  contactId: 'c14', note: 'No-show recovery: send day-3 re-booking text' },
    { id: 'ma3', type: 'call', contactId: 'c10', note: 'Reactivation list: 400+ day dormant patient' },
    { id: 'ma4', type: 'sms',  contactId: 'c12', note: 'Whitening quote requested — send price + booking link' }
  ];

  /* ---------- Payments ---------- */
  DB.products = [
    { id: 'pr1', name: 'Zoom Teeth Whitening',        price: 450,  type: 'One-time',  active: true },
    { id: 'pr2', name: 'Invisalign Full Case',        price: 4800, type: 'One-time',  active: true },
    { id: 'pr3', name: 'Botox (per 3 areas)',         price: 990,  type: 'One-time',  active: true },
    { id: 'pr4', name: 'Hydrafacial Series (3)',      price: 780,  type: 'One-time',  active: true },
    { id: 'pr5', name: 'Glow Membership',             price: 99,   type: 'Monthly',   active: true },
    { id: 'pr6', name: 'Laser Hair Removal (6 pk)',   price: 1250, type: 'One-time',  active: true }
  ];

  DB.invoices = [
    { id: 'INV-2087', contactId: 'c26', amount: 2400, issued: D(-15), due: D(-1),  status: 'paid' },
    { id: 'INV-2086', contactId: 'c15', amount: 1350, issued: D(-18), due: D(-4),  status: 'paid' },
    { id: 'INV-2085', contactId: 'c09', amount: 780,  issued: D(-20), due: D(-6),  status: 'paid' },
    { id: 'INV-2084', contactId: 'c04', amount: 620,  issued: D(-25), due: D(-11), status: 'paid' },
    { id: 'INV-2083', contactId: 'c08', amount: 8400, issued: D(-2),  due: D(12),  status: 'due' },
    { id: 'INV-2082', contactId: 'c19', amount: 5200, issued: D(-4),  due: D(10),  status: 'due' },
    { id: 'INV-2081', contactId: 'c25', amount: 180,  issued: D(-22), due: D(-8),  status: 'overdue' },
    { id: 'INV-2080', contactId: 'c23', amount: 260,  issued: D(-30), due: D(-16), status: 'paid' },
    { id: 'INV-2079', contactId: 'c27', amount: 9200, issued: D(0),   due: D(14),  status: 'draft' }
  ];

  DB.transactions = [
    { id: 'txn_9241', contactId: 'c26', amount: 2400, method: 'Card •• 4242',  at: D(-1, 14, 22),  status: 'succeeded', src: 'Invoice INV-2087' },
    { id: 'txn_9238', contactId: 'c15', amount: 1350, method: 'Card •• 8810',  at: D(-4, 11, 5),   status: 'succeeded', src: 'Invoice INV-2086' },
    { id: 'txn_9234', contactId: 'c03', amount: 99,   method: 'Card •• 3377',  at: D(-5, 6, 0),    status: 'succeeded', src: 'Glow Membership' },
    { id: 'txn_9233', contactId: 'c21', amount: 99,   method: 'Card •• 5521',  at: D(-5, 6, 0),    status: 'succeeded', src: 'Glow Membership' },
    { id: 'txn_9231', contactId: 'c09', amount: 780,  method: 'Card •• 9014',  at: D(-6, 16, 40),  status: 'succeeded', src: 'Invoice INV-2085' },
    { id: 'txn_9228', contactId: 'c04', amount: 620,  method: 'ACH transfer',  at: D(-11, 10, 15), status: 'succeeded', src: 'Invoice INV-2084' },
    { id: 'txn_9224', contactId: 'c07', amount: 99,   method: 'Card •• 6203',  at: D(-12, 6, 0),   status: 'succeeded', src: 'Glow Membership' },
    { id: 'txn_9219', contactId: 'c23', amount: 260,  method: 'Card •• 1189',  at: D(-16, 13, 30), status: 'succeeded', src: 'Invoice INV-2080' },
    { id: 'txn_9217', contactId: 'c13', amount: 99,   method: 'Card •• 7745',  at: D(-19, 6, 0),   status: 'succeeded', src: 'Glow Membership' },
    { id: 'txn_9212', contactId: 'c18', amount: 140,  method: 'Card •• 2216',  at: D(-21, 15, 50), status: 'succeeded', src: 'POS — front desk' },
    { id: 'txn_9209', contactId: 'c25', amount: 180,  method: 'Card •• 4470',  at: D(-24, 9, 20),  status: 'refunded',  src: 'Invoice INV-2078' },
    { id: 'txn_9205', contactId: 'c05', amount: 200,  method: 'Card •• 9902',  at: D(-27, 12, 10), status: 'succeeded', src: 'Botox deposit — funnel' }
  ];

  DB.subscriptions = [
    { id: 'sub1', contactId: 'c03', plan: 'Glow Membership', amount: 99, interval: 'Monthly', started: D(-210), status: 'active',   renews: D(20) },
    { id: 'sub2', contactId: 'c21', plan: 'Glow Membership', amount: 99, interval: 'Monthly', started: D(-260), status: 'active',   renews: D(25) },
    { id: 'sub3', contactId: 'c07', plan: 'Glow Membership', amount: 99, interval: 'Monthly', started: D(-320), status: 'active',   renews: D(18) },
    { id: 'sub4', contactId: 'c13', plan: 'Glow Membership', amount: 99, interval: 'Monthly', started: D(-540), status: 'active',   renews: D(11) },
    { id: 'sub5', contactId: 'c23', plan: 'Glow Membership', amount: 99, interval: 'Monthly', started: D(-120), status: 'past_due', renews: D(-2) },
    { id: 'sub6', contactId: 'c18', plan: 'Glow Membership', amount: 99, interval: 'Monthly', started: D(-88),  status: 'cancelled', renews: null }
  ];

  DB.revenueByMonth = { labels: monthLabels(8), values: [18400, 21150, 19800, 24600, 27350, 25900, 31200, 34580] };

  /* ---------- Marketing ---------- */
  DB.emailCampaigns = [
    { id: 'em1', name: 'June Whitening Flash Sale',        status: 'sent',      at: D(-8, 9, 0),  recipients: 2140, delivered: 2094, opened: 987, clicked: 214 },
    { id: 'em2', name: 'Glow Membership Launch',           status: 'sent',      at: D(-21, 9, 0), recipients: 1980, delivered: 1942, opened: 1123, clicked: 341 },
    { id: 'em3', name: 'Invisalign Open House Invite',     status: 'sent',      at: D(-35, 9, 0), recipients: 2210, delivered: 2168, opened: 856, clicked: 189 },
    { id: 'em4', name: 'Reactivation — We Miss You',       status: 'sent',      at: D(-14, 9, 0), recipients: 640,  delivered: 618,  opened: 302, clicked: 97 },
    { id: 'em5', name: 'July 4th Med Spa Specials',        status: 'scheduled', at: D(2, 9, 0),   recipients: 2260, delivered: 0,    opened: 0,   clicked: 0 },
    { id: 'em6', name: 'Post-Visit Care Tips (Automated)', status: 'draft',     at: null,         recipients: 0,    delivered: 0,    opened: 0,   clicked: 0 }
  ];

  DB.socialPosts = [
    { dayOffset: -3, time: '10:30 AM', platforms: ['ig', 'fb'], text: 'Before & after: 6 veneers, 3 weeks, one unstoppable smile ✨', status: 'published' },
    { dayOffset: -3, time: '4:00 PM',  platforms: ['gmb'],      text: 'Now booking July whitening appointments — save $75 this week only.', status: 'published' },
    { dayOffset: -2, time: '11:00 AM', platforms: ['ig'],       text: 'POV: your lunch-break Botox appointment takes 19 minutes 💉', status: 'published' },
    { dayOffset: -1, time: '9:15 AM',  platforms: ['fb', 'gmb'], text: 'Meet Nurse Kelly — 2,400+ injectable treatments and counting.', status: 'published' },
    { dayOffset: 0,  time: '12:30 PM', platforms: ['ig', 'fb'], text: '5 signs you might be grinding your teeth at night 😬 (thread)', status: 'published' },
    { dayOffset: 0,  time: '6:00 PM',  platforms: ['ig'],       text: 'Glow Membership: 12 facials a year for less than your streaming bills.', status: 'scheduled' },
    { dayOffset: 1,  time: '10:00 AM', platforms: ['fb'],       text: 'Patient story: how Maria fixed her smile before her wedding 💍', status: 'scheduled' },
    { dayOffset: 1,  time: '3:30 PM',  platforms: ['gmb'],      text: 'Same-day crowns now available — one visit, zero temporaries.', status: 'scheduled' },
    { dayOffset: 2,  time: '11:45 AM', platforms: ['ig', 'fb'], text: 'Hydrafacial ASMR — 40 seconds of pure skin satisfaction 🧖‍♀️', status: 'scheduled' },
    { dayOffset: 3,  time: '9:00 AM',  platforms: ['ig'],       text: 'Q&A Friday: drop your Invisalign questions below 👇', status: 'scheduled' },
    { dayOffset: 4,  time: '1:00 PM',  platforms: ['fb', 'gmb'], text: 'July 4th special: $200 off laser packages booked this week 🎆', status: 'scheduled' },
    { dayOffset: 5,  time: '10:30 AM', platforms: ['ig'],       text: 'Team spotlight: 10 rapid-fire questions with Dr. Patel 🎤', status: 'scheduled' }
  ];

  DB.templates = [
    { name: 'Flash Sale Announcement', kind: 'Email',  g: ['#188bf6', '#7c5cff'] },
    { name: 'Appointment Reminder',    kind: 'SMS',    g: ['#149e60', '#0ea5a5'] },
    { name: 'Review Request',          kind: 'SMS',    g: ['#e58f0d', '#e0538f'] },
    { name: 'Monthly Newsletter',      kind: 'Email',  g: ['#0d74d6', '#0ea5a5'] },
    { name: 'Before/After Showcase',   kind: 'Social', g: ['#dd2a7b', '#8134af'] },
    { name: 'New Patient Welcome',     kind: 'Email',  g: ['#14355e', '#188bf6'] },
    { name: 'Win-back Offer',          kind: 'SMS',    g: ['#e5484d', '#e58f0d'] },
    { name: 'Holiday Promo',           kind: 'Social', g: ['#7c5cff', '#e0538f'] }
  ];

  /* ---------- Automation workflows ---------- */
  DB.workflows = [
    { id: 'w1', name: 'New Lead Speed-to-Lead', active: true, trigger: { label: 'Form Submitted', sub: 'Facebook Lead Form — "Invisalign 2026"' },
      enrolled: 1284, running: 63, completed: 1198, steps: [
        { icon: 'sms',    label: 'Send SMS instantly',       sub: '"Hi {{contact.first_name}}! Thanks for reaching out…"' },
        { icon: 'clock',  label: 'Wait 2 minutes',           sub: 'Give them a moment to reply' },
        { icon: 'mail',   label: 'Send intro email',         sub: 'Template: New Patient Welcome' },
        { icon: 'branch', label: 'If / Else — replied?',     sub: 'Yes → notify staff · No → keep nurturing' },
        { icon: 'bell',   label: 'Notify assigned user',     sub: 'Push + email to Priya Sharma' },
        { icon: 'tag',    label: 'Add tag "hot-lead"',       sub: 'Feeds the Hot Leads smart list' },
        { icon: 'target', label: 'Create opportunity',       sub: 'New Patient Pipeline → New Lead' }
      ]},
    { id: 'w2', name: 'Missed Call Text-Back', active: true, trigger: { label: 'Call Missed', sub: 'Any location number' },
      enrolled: 862, running: 4, completed: 851, steps: [
        { icon: 'sms',   label: 'Send text-back SMS',   sub: '"Sorry we missed you! How can we help?"' },
        { icon: 'tag',   label: 'Add tag "missed-call"', sub: '' },
        { icon: 'bell',  label: 'Create manual call task', sub: 'Assigned to front desk' }
      ]},
    { id: 'w3', name: 'Appointment Reminder Sequence', active: true, trigger: { label: 'Appointment Booked', sub: 'All calendars' },
      enrolled: 2210, running: 38, completed: 2145, steps: [
        { icon: 'mail',  label: 'Confirmation email',      sub: 'Instant, with calendar invite' },
        { icon: 'clock', label: 'Wait until 24h before',   sub: '' },
        { icon: 'sms',   label: 'Reminder SMS (24h)',      sub: '"Reply C to confirm or R to reschedule"' },
        { icon: 'clock', label: 'Wait until 1h before',    sub: '' },
        { icon: 'sms',   label: 'Reminder SMS (1h)',       sub: 'With parking + arrival instructions' }
      ]},
    { id: 'w4', name: 'Review Request Machine', active: true, trigger: { label: 'Appointment Status → Showed', sub: 'All calendars' },
      enrolled: 1631, running: 12, completed: 1590, steps: [
        { icon: 'clock', label: 'Wait 3 hours',            sub: 'Let the visit glow settle in' },
        { icon: 'sms',   label: 'Send review request SMS', sub: 'Direct Google review link' },
        { icon: 'branch', label: 'If / Else — clicked?',   sub: 'No → gentle email nudge after 2 days' },
        { icon: 'star',  label: 'Track review received',   sub: 'Updates Reputation dashboard' }
      ]},
    { id: 'w5', name: 'Database Reactivation — 90 Day', active: false, trigger: { label: 'Smart List Entry', sub: 'No activity in 90+ days' },
      enrolled: 640, running: 0, completed: 611, steps: [
        { icon: 'sms',  label: 'Win-back SMS with offer', sub: '"$79 new-patient special is back…"' },
        { icon: 'clock', label: 'Wait 3 days', sub: '' },
        { icon: 'mail', label: 'Win-back email', sub: 'Template: We Miss You' }
      ]},
    { id: 'w6', name: 'Birthday Offers', active: true, trigger: { label: 'Contact Birthday', sub: '9:00 AM local time' },
      enrolled: 3120, running: 8, completed: 3098, steps: [
        { icon: 'sms',  label: 'Birthday SMS + gift', sub: 'Free whitening pen with next visit 🎂' }
      ]},
    { id: 'w7', name: 'No-Show Recovery', active: true, trigger: { label: 'Appointment Status → No-Show', sub: 'All calendars' },
      enrolled: 214, running: 6, completed: 201, steps: [
        { icon: 'sms',   label: 'Same-day "life happens" SMS', sub: 'One-tap rebooking link' },
        { icon: 'clock', label: 'Wait 3 days', sub: '' },
        { icon: 'sms',   label: 'Day-3 follow-up', sub: '' },
        { icon: 'bell',  label: 'Create manual call task',   sub: 'If still not rebooked' }
      ]},
    { id: 'w8', name: 'Membership Renewal Nudge', active: false, trigger: { label: 'Subscription Renewal in 14 Days', sub: 'Glow Membership' },
      enrolled: 0, running: 0, completed: 0, steps: [
        { icon: 'mail', label: 'Renewal reminder email', sub: 'Draft — pending offer approval' }
      ]}
  ];

  /* ---------- Sites: funnels, websites, forms ---------- */
  DB.funnels = [
    { id: 'f1', name: 'Invisalign Free Scan Funnel', published: true, updated: D(-3), steps: [
      { name: 'Opt-in — Free 3D Scan', views: 4310, optins: 1122 },
      { name: 'Booking Calendar',      views: 1122, optins: 486 },
      { name: 'Thank You + Prep Video', views: 486,  optins: 486 }
    ]},
    { id: 'f2', name: 'Whitening Flash Sale', published: true, updated: D(-8), steps: [
      { name: 'Sale Landing Page', views: 2860, optins: 743 },
      { name: 'Checkout — $450',   views: 743,  optins: 168 },
      { name: 'Upsell — Add Fluoride', views: 168, optins: 51 }
    ]},
    { id: 'f3', name: 'Botox Lunch-Break Special', published: true, updated: D(-15), steps: [
      { name: 'IG Landing Page', views: 1980, optins: 517 },
      { name: 'Deposit Checkout', views: 517, optins: 121 }
    ]},
    { id: 'f4', name: 'Glow Membership Signup', published: true, updated: D(-21), steps: [
      { name: 'Membership Explainer', views: 1240, optins: 384 },
      { name: 'Plan Picker',          views: 384,  optins: 132 },
      { name: 'Payment',              views: 132,  optins: 78 }
    ]},
    { id: 'f5', name: 'New Patient Special — $79', published: false, updated: D(-1), steps: [
      { name: 'Offer Page', views: 0, optins: 0 },
      { name: 'Booking',    views: 0, optins: 0 }
    ]}
  ];

  DB.websites = [
    { name: 'radiancedental.com', pages: 14, published: true, updated: D(-5), visits30: 12840 },
    { name: 'Med Spa microsite',  pages: 6,  published: true, updated: D(-19), visits30: 4210 }
  ];

  DB.forms = [
    { name: 'Smile Makeover Inquiry', submissions: 214, conv: 38, updated: D(-2) },
    { name: 'New Patient Intake',     submissions: 486, conv: 61, updated: D(-4) },
    { name: 'Insurance Check',        submissions: 156, conv: 44, updated: D(-9) },
    { name: 'Med Spa Consult Request', submissions: 189, conv: 41, updated: D(-6) }
  ];

  DB.surveys = [
    { name: 'Post-Visit NPS', responses: 391, score: '9.2 avg', updated: D(-3) },
    { name: 'Smile Goals Quiz', responses: 264, score: '72% completion', updated: D(-12) }
  ];

  /* ---------- Memberships (courses) ---------- */
  DB.courses = [
    { title: 'Post-Op Care Program',        members: 148, completion: 82, revenue: 0,     lessons: 12, g: ['#188bf6', '#0d74d6'] },
    { title: 'Glow Members Portal',         members: 96,  completion: 64, revenue: 9504,  lessons: 18, g: ['#e0538f', '#8134af'] },
    { title: '6-Week Smile Transformation', members: 61,  completion: 47, revenue: 5490,  lessons: 24, g: ['#149e60', '#0ea5a5'] },
    { title: 'Team Onboarding Academy',     members: 12,  completion: 91, revenue: 0,     lessons: 15, g: ['#14355e', '#188bf6'] }
  ];

  /* ---------- Reputation ---------- */
  DB.reviewStats = {
    avg: 4.8, total: 327, last30: 42, invitesSent30: 118,
    monthly: { labels: monthLabels(8), values: [18, 22, 19, 28, 31, 34, 38, 42] },
    breakdown: [
      { stars: 5, count: 271 }, { stars: 4, count: 38 }, { stars: 3, count: 11 },
      { stars: 2, count: 4 },   { stars: 1, count: 3 }
    ]
  };

  DB.reviews = [
    { id: 'r1', source: 'google',   rating: 5, author: 'Daniel Kim',      at: D(-5),  text: 'Dr. Patel and the team were awesome. Whitening took an hour and the results are unreal. The text reminders made it impossible to forget my appointment.', reply: 'Thank you Daniel! Enjoy that bright smile — see you at your 6-month cleaning! 😁' },
    { id: 'r2', source: 'google',   rating: 5, author: 'Sofia H.',        at: D(-7),  text: 'Been a Glow member for 7 months. Booking is instant, they answer texts in minutes, and Ana gives the best hydrafacials in Austin.', reply: 'Sofia, you make our day every visit. Thank you! 💙' },
    { id: 'r3', source: 'facebook', rating: 5, author: 'Marcus T.',       at: D(-9),  text: 'Chipped a tooth Sunday night, texted them, had a crown Monday afternoon. Same-day crowns are witchcraft.', reply: null },
    { id: 'r4', source: 'google',   rating: 4, author: 'Rebecca Liu',     at: D(-12), text: 'Great work on my veneers. Only reason for 4 stars is parking can be tight at lunch hour.', reply: 'Thanks Rebecca! Pro tip: the garage on 5th validates for patients — we’ll remind you at your next visit.' },
    { id: 'r5', source: 'google',   rating: 5, author: 'Ava M.',          at: D(-14), text: 'Nurse Kelly is an artist with Botox. Natural results, zero bruising, in and out on my lunch break.', reply: null },
    { id: 'r6', source: 'facebook', rating: 5, author: 'James Okafor',    at: D(-17), text: 'Cleanest practice I’ve ever visited. They even texted me a parking spot heads-up before my appointment.', reply: 'That’s the goal, James — thank you! 🙌' },
    { id: 'r7', source: 'google',   rating: 3, author: 'Anonymous',       at: D(-20), text: 'Good dentistry but I waited 20 minutes past my appointment time.', reply: 'We’re sorry about the wait — we’ve since added buffer time between treatments so this doesn’t happen again. We’d love another chance to wow you.' },
    { id: 'r8', source: 'google',   rating: 5, author: 'Priya R.',        at: D(-23), text: 'The free 3D scan sold me instantly. Seeing my future smile before paying a dime? Genius. 10 weeks into Invisalign and thrilled.', reply: null },
    { id: 'r9', source: 'google',   rating: 5, author: 'Leo Martinez',    at: D(-26), text: 'Root canal with zero pain and they financed it in-house. This is how healthcare should work.', reply: 'Thanks for trusting us with it, Leo. Heal up fast!' },
    { id: 'r10', source: 'facebook', rating: 5, author: 'Grace C.',       at: D(-29), text: 'The membership pays for itself in two visits. Facials, whitening, injectable discounts — no-brainer.', reply: null }
  ];

  /* ---------- Reporting ---------- */
  DB.reporting = {
    googleAds: {
      spend: 4320, clicks: 3184, impressions: 96400, conversions: 214, ctr: 3.3, cpc: 1.36, costPerConv: 20.19, roas: 4.6,
      series: { labels: monthLabels(8), spend: [2850, 3120, 2980, 3540, 3890, 4010, 4150, 4320], conv: [128, 141, 136, 168, 182, 195, 203, 214] },
      campaigns: [
        { name: 'Search — "dentist near me"',      spend: 1680, clicks: 1240, cpc: 1.35, conv: 96, cpa: 17.50 },
        { name: 'Search — Invisalign Austin',      spend: 1240, clicks: 820,  cpc: 1.51, conv: 61, cpa: 20.33 },
        { name: 'PMax — Med Spa Services',         spend: 890,  clicks: 760,  cpc: 1.17, conv: 38, cpa: 23.42 },
        { name: 'Search — Emergency Dental',       spend: 510,  clicks: 364,  cpc: 1.40, conv: 19, cpa: 26.84 }
      ]
    },
    fbAds: {
      spend: 3150, impressions: 412000, reach: 148000, leads: 186, cpl: 16.94, ctr: 1.8,
      series: { labels: monthLabels(8), spend: [2100, 2340, 2280, 2650, 2810, 2960, 3040, 3150], leads: [102, 118, 111, 139, 151, 164, 172, 186] },
      campaigns: [
        { name: 'Invisalign Lead Form — Lookalike', spend: 1450, leads: 92, cpl: 15.76, ctr: 2.1 },
        { name: 'Botox Reel Retargeting',           spend: 980,  leads: 58, cpl: 16.90, ctr: 1.9 },
        { name: 'Whitening Flash Sale',             spend: 720,  leads: 36, cpl: 20.00, ctr: 1.4 }
      ]
    },
    attribution: [
      { source: 'Google Ads',      leads: 214, deals: 61, revenue: 48200 },
      { source: 'Facebook Ads',    leads: 186, deals: 44, revenue: 39800 },
      { source: 'Google Organic',  leads: 98,  deals: 31, revenue: 21400 },
      { source: 'Instagram',       leads: 84,  deals: 26, revenue: 19750 },
      { source: 'GMB Profile',     leads: 76,  deals: 29, revenue: 17300 },
      { source: 'Referrals',       leads: 52,  deals: 24, revenue: 26900 },
      { source: 'Database Reactivation', leads: 41, deals: 12, revenue: 6400 },
      { source: 'Walk-in / Direct', leads: 28, deals: 15, revenue: 9800 }
    ],
    calls: {
      total: 342, answered: 291, missed: 51, avgDuration: '3m 42s', firstTime: 128,
      list: [
        { name: 'Vikram Rao',      dir: 'in',  duration: '4m 12s', at: D(-1, 13, 5),  status: 'answered' },
        { name: '(512) 555-0177',  dir: 'in',  duration: '—',      at: D(-1, 12, 31), status: 'missed' },
        { name: 'Amelia Brooks',   dir: 'out', duration: '6m 03s', at: D(-1, 11, 20), status: 'answered' },
        { name: 'Harper Lewis',    dir: 'out', duration: '2m 44s', at: D(-2, 15, 10), status: 'answered' },
        { name: '(512) 555-0163',  dir: 'in',  duration: '—',      at: D(-2, 12, 2),  status: 'missed' },
        { name: 'Hassan Ali',      dir: 'in',  duration: '8m 51s', at: D(-2, 10, 45), status: 'answered' },
        { name: 'Marcus Reid',     dir: 'out', duration: '3m 17s', at: D(-3, 16, 30), status: 'answered' },
        { name: 'Nora Fitzgerald', dir: 'in',  duration: '5m 09s', at: D(-3, 9, 15),  status: 'answered' }
      ]
    },
    appts: {
      booked: 164, confirmed: 141, showed: 121, noShow: 18, cancelled: 25, showRate: 74,
      byCalendar: [
        { calendar: 'New Patient Consults',   booked: 58, showed: 44, noShow: 8 },
        { calendar: 'Treatments',             booked: 46, showed: 39, noShow: 4 },
        { calendar: 'Follow-ups & Cleanings', booked: 38, showed: 27, noShow: 4 },
        { calendar: 'Med Spa Sessions',       booked: 22, showed: 11, noShow: 2 }
      ]
    },
    agents: [
      { user: 'Priya Sharma', calls: 148, sms: 612, emails: 184, appts: 74, won: 28, revenue: 31400 },
      { user: 'Jake Turner',  calls: 121, sms: 488, emails: 246, appts: 58, won: 24, revenue: 42800 },
      { user: 'Maria Lopez',  calls: 73,  sms: 291, emails: 158, appts: 32, won: 11, revenue: 15200 }
    ]
  };

  /* ---------- App marketplace ---------- */
  DB.apps = [
    { name: 'QuickBooks Sync',     cat: 'Accounting',     desc: 'Two-way sync of invoices, payments and customers.', installs: '48k', color: '#2ca01c', initial: 'Q', installed: true },
    { name: 'Shopify Connector',   cat: 'E-commerce',     desc: 'Sync orders and customers into your CRM pipelines.', installs: '31k', color: '#95bf47', initial: 'S', installed: false },
    { name: 'Zoom Meetings',       cat: 'Scheduling',     desc: 'Auto-create Zoom links for booked appointments.', installs: '92k', color: '#2d8cff', initial: 'Z', installed: true },
    { name: 'Slack Notifications', cat: 'Team',           desc: 'Pipe new leads, bookings and payments into Slack.', installs: '27k', color: '#611f69', initial: 'S', installed: false },
    { name: 'CallRail',            cat: 'Call Tracking',  desc: 'Import call tracking data and recordings.', installs: '19k', color: '#0a9e88', initial: 'C', installed: false },
    { name: 'Google Sheets',       cat: 'Productivity',   desc: 'Push contacts and opportunities to spreadsheets.', installs: '104k', color: '#0f9d58', initial: 'G', installed: true },
    { name: 'WooCommerce',         cat: 'E-commerce',     desc: 'Trigger automations on store purchases.', installs: '22k', color: '#7f54b3', initial: 'W', installed: false },
    { name: 'Print & Mail',        cat: 'Direct Mail',    desc: 'Send postcards from workflows automatically.', installs: '11k', color: '#e58f0d', initial: 'P', installed: false },
    { name: 'AI Content Writer',   cat: 'AI',             desc: 'Generate emails, SMS and social captions in-app.', installs: '86k', color: '#7c5cff', initial: 'A', installed: true },
    { name: 'Voicemail Drops',     cat: 'Calling',        desc: 'Leave pre-recorded voicemails without ringing.', installs: '15k', color: '#e0538f', initial: 'V', installed: false },
    { name: 'Zapier',              cat: 'Integrations',   desc: 'Connect 6,000+ apps with triggers and actions.', installs: '138k', color: '#ff4a00', initial: 'Z', installed: true },
    { name: 'DocuSign',            cat: 'Documents',      desc: 'Send treatment plans and contracts for e-signature.', installs: '33k', color: '#4c00ff', initial: 'D', installed: false }
  ];

  /* ---------- Notifications ---------- */
  DB.notifications = [
    { kind: 'lead',    title: 'New lead: Dev Sharma',            text: 'Instagram — Laser Hair Removal inquiry', at: minsAgo(12) },
    { kind: 'msg',     title: '2 new messages from Amelia Brooks', text: 'SMS — asking about Delta Dental',      at: minsAgo(36) },
    { kind: 'pay',     title: 'Payment received — $2,400',        text: 'Leo Martinez · Invoice INV-2087',       at: minsAgo(95) },
    { kind: 'appt',    title: 'Appointment booked',               text: 'Nora Fitzgerald · tomorrow 9:30 AM',    at: minsAgo(205) },
    { kind: 'review',  title: 'New 5★ Google review',             text: '"Same-day crowns are witchcraft."',     at: minsAgo(1440) },
    { kind: 'wf',      title: 'Workflow milestone',               text: 'Speed-to-Lead crossed 1,200 completions', at: minsAgo(2100) }
  ];

  /* ---------- Launchpad checklist ---------- */
  DB.launchpad = [
    { id: 'gmb',     icon: 'map',    color: '#34a853', title: 'Connect Google Business Profile', desc: 'Sync reviews, GMB messages and call tracking.', done: true },
    { id: 'fb',      icon: 'fb',     color: '#1877f2', title: 'Connect Facebook & Instagram',    desc: 'Pull in lead forms, DMs and comments.', done: true },
    { id: 'phone',   icon: 'phone',  color: '#188bf6', title: 'Set up business phone number',    desc: 'Calls, SMS and missed-call text-back from (512) 555-0100.', done: true },
    { id: 'stripe',  icon: 'card',   color: '#635bff', title: 'Connect Stripe payments',         desc: 'Invoices, subscriptions and text-to-pay.', done: true },
    { id: 'email',   icon: 'mail',   color: '#e58f0d', title: 'Verify sending domain',           desc: 'mail.radiancedental.com — DKIM & SPF.', done: true },
    { id: 'import',  icon: 'users',  color: '#149e60', title: 'Import contacts',                 desc: '3,120 contacts imported from your old system.', done: true },
    { id: 'wa',      icon: 'wa',     color: '#25d366', title: 'Connect WhatsApp Business',       desc: 'Reply to WhatsApp right from Conversations.', done: false },
    { id: 'app',     icon: 'phone2', color: '#7c5cff', title: 'Get the mobile app',              desc: 'Run your business from your pocket — iOS & Android.', done: false }
  ];

  window.DB = DB;
})();
