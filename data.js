/* ==========================================================================
   BitByBit Club — VIT Bhopal | Seed Data for Events, Workflows & Playbook
   ========================================================================== */

window.BitByBitData = (function () {
  const futureDate = (daysAhead, hour = 10) => {
    const d = new Date(Date.now() + daysAhead * 86400000);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
  };

  const PILLARS = [
    {
      num: '01',
      title: 'Form Management',
      desc: 'Create, validate, and maintain registration, feedback, and internal Google Forms with backup mirrors and clean Sheets data hygiene.',
      href: '#portal',
      cta: 'Open Registration Ledger →'
    },
    {
      num: '02',
      title: 'Technical Support',
      desc: 'End-to-end live troubleshooting for workshops, hackathons, audio/AV setups, Wi-Fi fallback, and participant onboarding.',
      href: '#playbook',
      cta: 'View Incident Playbook →'
    },
    {
      num: '03',
      title: 'Platform Management',
      desc: 'Administer Google Meet/Zoom links, GitHub submission portals, Discord channels, and shared club documentation smoothly.',
      href: '#portal',
      cta: 'Inspect Platform Stack →'
    },
    {
      num: '04',
      title: 'Workflow Efficiency',
      desc: 'Standardized runbooks keeping digital operations friction-free before, during, and after every club event.',
      href: '#workflow',
      cta: 'Run Event Checklist →'
    },
    {
      num: '05',
      title: 'Team Coordination',
      desc: 'Bridge Technical, Design, PR, and Management teams with clear task owners, frozen links, and live status syncs.',
      href: '#workflow',
      cta: 'See Team Handoffs →'
    },
    {
      num: '06',
      title: 'Quality & Alignment',
      desc: 'Consistent UI standards, accessible forms, verified links, and feedback-driven improvements aligned with club goals.',
      href: '#feedback',
      cta: 'Check Feedback Pulse →'
    },
    {
      num: '07',
      title: 'Flexible Task Allocation',
      desc: 'Agile readiness to step into cross-functional roles—from quick landing pages to live event check-in support and reporting.',
      href: '#roadmap',
      cta: 'View Scaling Plan →'
    },
    {
      num: '08',
      title: 'Cloud-Ready Architecture',
      desc: 'Zero-bloat static hosting today with a smooth upgrade path to serverless APIs, DynamoDB, and automated email confirmations.',
      href: '#roadmap',
      cta: 'Explore Club Stack →'
    }
  ];

  const EVENTS = [
    {
      id: 'evt-bytesprint',
      title: 'ByteSprint Hackathon 2027',
      category: 'Hackathon',
      date: futureDate(18, 9),
      venue: 'AB-1 Auditorium & Hybrid',
      capacity: 160,
      registeredBase: 112,
      platform: 'GitHub + Submission Portal',
      lead: 'Technical + Management',
      flagship: true,
      desc: '24-hour inter-branch campus hackathon covering AI, Cloud, and Full-Stack Web with live mentoring and automated project submissions.'
    },
    {
      id: 'evt-aws-cloud',
      title: 'Zero to Cloud: AWS Serverless Lab',
      category: 'Workshop',
      date: futureDate(6, 14),
      venue: 'LC-204 Computer Lab',
      capacity: 90,
      registeredBase: 64,
      platform: 'AWS Console + Google Meet',
      lead: 'Technical Team',
      flagship: false,
      desc: 'Hands-on workshop building and deploying a real serverless API using API Gateway, Lambda, DynamoDB, and Amplify Hosting.'
    },
    {
      id: 'evt-git-collab',
      title: 'Git, GitHub & Open Source Sprint',
      category: 'Workshop',
      date: futureDate(11, 16),
      venue: 'Online (Google Meet)',
      capacity: 120,
      registeredBase: 79,
      platform: 'Google Meet + Discord',
      lead: 'Technical + PR',
      flagship: false,
      desc: 'Master branches, pull requests, conflict resolution, and README craft so your club projects look recruiter-ready.'
    },
    {
      id: 'evt-ai-career',
      title: 'AI/ML Builders Roundtable',
      category: 'Seminar',
      date: futureDate(25, 17),
      venue: 'Seminar Hall B',
      capacity: 110,
      registeredBase: 51,
      platform: 'Slido Q&A + Feedback Form',
      lead: 'Design + Technical',
      flagship: false,
      desc: 'Senior mentors and student builders share how to go from classroom Python scripts to deployed, portfolio-grade AI apps.'
    }
  ];

  const WORKFLOWS = {
    before: [
      { id: 'bf-1', title: 'Draft & stress-test Registration Form', detail: 'Verify required fields, VIT email validation, duplicate limits, and sheet sync.', owner: 'Technical' },
      { id: 'bf-2', title: 'Create duplicate backup Form & short link', detail: 'Keep a tested mirror form ready in case the primary link hits errors or quotas.', owner: 'Technical' },
      { id: 'bf-3', title: 'Coordinate poster links & QR codes', detail: 'Freeze final URLs before handing over to Design & PR to prevent dead QR scans.', owner: 'Tech + PR' },
      { id: 'bf-4', title: 'Run T-24h dry run on meeting/AV platform', detail: 'Test host permissions, waiting room, recording, screen-share, and backup hotspot.', owner: 'Technical' },
      { id: 'bf-5', title: 'Send automated reminder with checklist', detail: 'Share venue/link, prerequisites, and support Discord channel 24h before start.', owner: 'Management' },
      { id: 'bf-6', title: 'Prepare pre-built Feedback & Certificate forms', detail: 'Lock form fields early so feedback goes live the exact minute the event ends.', owner: 'Technical' }
    ],
    during: [
      { id: 'dr-1', title: 'Monitor live check-in & registration sheet', detail: 'Watch form responses and QR scan desk for delays or missing entries.', owner: 'Technical' },
      { id: 'dr-2', title: 'Staff dedicated helpdesk channel', detail: 'Respond to broken link, login, or GitHub setup queries within 2–3 minutes.', owner: 'Tech Support' },
      { id: 'dr-3', title: 'Keep speaker slides & backup laptop ready', detail: 'Cache offline PDF/PPTX slides locally in case campus Wi-Fi drops mid-session.', owner: 'Technical' },
      { id: 'dr-4', title: 'Log incidents with timestamps in Ops sheet', detail: 'Track any glitch and trigger Incident Playbook swap immediately if unresolved >3m.', owner: 'Tech Lead' },
      { id: 'dr-5', title: 'Capture attendance snapshot & Q&A highlights', detail: 'Cross-verify participant count for certificates and post-event report accuracy.', owner: 'Management' },
      { id: 'dr-6', title: 'Drop Feedback Form QR 5 min before closing', detail: 'Peak response rate happens while attendees are still in the room or call.', owner: 'Tech + PR' }
    ],
    after: [
      { id: 'af-1', title: 'Clean, deduplicate & lock registration/feedback data', detail: 'Remove test entries, standardize roll numbers, and export immutable CSV archive.', owner: 'Technical' },
      { id: 'af-2', title: 'Publish recording, slides & starter code links', detail: 'Share recap bundle cleanly inside GitHub repo and club announcement channels.', owner: 'Tech + Content' },
      { id: 'af-3', title: 'Generate feedback summary & action items', detail: 'Highlight avg rating, top wins, and 3 concrete fixes for the next event.', owner: 'Technical' },
      { id: 'af-4', title: 'Archive forms & revoke temporary host permissions', detail: 'Close expired submissions cleanly and keep shared Drive organized by semester.', owner: 'Security' },
      { id: 'af-5', title: 'Coordinate verified attendee list for certificates', detail: 'Send clean CSV to Design/Management team for batch certificate dispatch.', owner: 'Tech + Design' },
      { id: 'af-6', title: 'Update BitByBit Playbook with lessons learned', detail: 'Document any hiccup so future batches inherit a stronger digital workflow.', owner: 'Core Team' }
    ]
  };

  const PLATFORMS = [
    { name: 'Google Forms + Sheets', role: 'Registrations, attendance & feedback automation', status: 'Operational' },
    { name: 'GitHub Organization', role: 'Club website repo, templates & hackathon submissions', status: 'Operational' },
    { name: 'AWS Amplify / Vercel', role: 'Zero-downtime HTTPS static hosting & previews', status: 'Operational' },
    { name: 'Google Meet / Zoom', role: 'Hybrid workshops, screen-share & session recording', status: 'Operational' },
    { name: 'Discord & WhatsApp', role: 'Real-time helpdesk, announcements & team sync', status: 'Operational' },
    { name: 'Shared Google Drive', role: 'Versioned SOPs, archived CSVs & slide backups', status: 'Operational' }
  ];

  const SCENARIOS = [
    {
      id: 'inc-form',
      title: 'Registration Form Down / Quota Hit',
      severity: 'High',
      eta: '2–4 min recovery',
      summary: 'Google Form stops accepting responses, shows permission lock, or breaks right before registration peak.',
      steps: [
        { title: 'Confirm & Reproduce (30 sec)', desc: 'Open the live link in an Incognito tab to check whether it is a sharing/permission lock, closed toggle, or outage.' },
        { title: 'Switch to Pre-Tested Backup Form (60 sec)', desc: 'Activate the mirror form or point the custom short-link (bit.ly / redirect page) to the backup URL without changing printed QR posters.' },
        { title: 'Notify All Teams & Participants (60 sec)', desc: 'Post a single pinned update via PR/WhatsApp/Discord confirming the active link and reassuring earlier registrants their entries are safe.' },
        { title: 'Capture Offline Queue if Needed', desc: 'At the desk, temporarily log Name + Reg No + Email in a local Sheet/CSV so zero attendees wait at check-in.' },
        { title: 'Merge, Deduplicate & Postmortem', desc: 'Once restored, merge primary + backup sheets using Email/Reg No as unique key, verify counts, and note root cause in Ops log.' }
      ]
    },
    {
      id: 'inc-meet',
      title: 'Online Meeting Link / Audio Failure',
      severity: 'High',
      eta: '1–3 min recovery',
      summary: 'Host permissions break, participant cap is hit, or presenter audio/screen-share freezes during a live workshop.',
      steps: [
        { title: 'Flip to Backup Room Link', desc: 'Every online event keeps a standby Meet/Zoom URL pre-generated with co-host privileges assigned to 2 Tech members.' },
        { title: 'Isolate Network vs Platform Issue', desc: 'Toggle speaker to mobile hotspot if lag occurs; keep a second laptop signed in as co-host to share cached PDF slides.' },
        { title: 'Keep Chat Moderation Calm', desc: 'Pin the backup room link and live status update in chat so attendees move smoothly without spamming questions.' },
        { title: 'Resume Recording & Log Timestamp', desc: 'Confirm local/cloud recording restarts and add a timestamp note for the post-event recap team.' }
      ]
    },
    {
      id: 'inc-checkin',
      title: 'Venue Wi-Fi Drop / Check-in Lag',
      severity: 'Medium',
      eta: '2 min recovery',
      summary: 'Long queue builds at the auditorium desk because live QR scans or Google Sheets fail to load on campus Wi-Fi.',
      steps: [
        { title: 'Switch to Offline Pre-Exported CSV', desc: 'Keep the morning registration list downloaded locally on two laptops for instant Ctrl+F name/Reg No lookup.' },
        { title: 'Split Queue into Fast Lanes', desc: 'Route pre-registered attendees to the rapid check-in lane and walk-ins to a separate mobile-hotspot device.' },
        { title: 'Batch Sync After Rush Clears', desc: 'Mark present rows locally and push the merged attendance update back to the master Sheet once connectivity stabilizes.' }
      ]
    },
    {
      id: 'inc-submit',
      title: 'Hackathon Submission Portal Error',
      severity: 'High',
      eta: '3–5 min recovery',
      summary: 'Teams cannot upload files or submit GitHub links during the final 15 minutes of a hackathon.',
      steps: [
        { title: 'Freeze Clock Transparency', desc: 'Immediately announce a 10-minute grace window so teams stop panicking and focus on clean submissions.' },
        { title: 'Open Fallback Channel', desc: 'Accept emergency submissions via the backup Google Form or timestamped GitHub repo URL inside a locked Discord channel.' },
        { title: 'Verify Integrity & Unify Sheet', desc: 'Check each commit timestamp against the deadline, consolidate all links into one judging Sheet, and notify mentors.' }
      ]
    }
  ];

  const SEED_REGISTRATIONS = [
    {
      ticketId: 'BBB-2026-1042',
      eventId: 'evt-bytesprint',
      eventTitle: 'ByteSprint Hackathon 2027',
      name: 'Rohan Verma',
      regNo: '25BCE10412',
      email: 'rohan.25bce10412@vitbhopal.ac.in',
      branch: 'CSE Core',
      year: '2nd Year',
      note: 'Team CodePulse',
      createdAt: new Date(Date.now() - 3600000 * 14).toISOString()
    },
    {
      ticketId: 'BBB-2026-1089',
      eventId: 'evt-aws-cloud',
      eventTitle: 'Zero to Cloud: AWS Serverless Lab',
      name: 'Ananya Sharma',
      regNo: '26BAI10218',
      email: 'ananya.26bai10218@vitbhopal.ac.in',
      branch: 'CSE (AI & ML)',
      year: '1st Year',
      note: 'Solo',
      createdAt: new Date(Date.now() - 3600000 * 6).toISOString()
    },
    {
      ticketId: 'BBB-2026-1124',
      eventId: 'evt-git-collab',
      eventTitle: 'Git, GitHub & Open Source Sprint',
      name: 'Kabir Mehta',
      regNo: '24BCG10095',
      email: 'kabir.24bcg10095@vitbhopal.ac.in',
      branch: 'CSE (Gaming Tech)',
      year: '3rd Year',
      note: 'Excited for PR workflow',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
    }
  ];

  const SEED_FEEDBACK = [
    {
      id: 'fb-1',
      eventTitle: 'Zero to Cloud: AWS Serverless Lab',
      name: 'Rohan Verma',
      category: 'Technical Support',
      rating: 5,
      comment: 'Backup links and quick helpdesk support saved us 15 minutes during IAM setup. Super smooth workshop!',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
      id: 'fb-2',
      eventTitle: 'Git, GitHub & Open Source Sprint',
      name: 'Ananya Sharma',
      category: 'Form & Check-in Flow',
      rating: 5,
      comment: 'Got the confirmation ticket instantly and check-in took under 10 seconds.',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 'fb-3',
      eventTitle: 'ByteSprint Hackathon 2027',
      name: 'Kabir Mehta',
      category: 'Platform & Audio',
      rating: 4,
      comment: 'Great organization overall! Adding a quick starter checklist email a day before will make it even better.',
      createdAt: new Date(Date.now() - 3600000 * 10).toISOString()
    }
  ];

  return { PILLARS, EVENTS, WORKFLOWS, PLATFORMS, SCENARIOS, SEED_REGISTRATIONS, SEED_FEEDBACK };
})();
