/* ==========================================================================
   ALL WEBSITE CONTENT LIVES HERE.
   Edit the text, names and file paths below — you don't need to touch the
   components. Put your own photos/videos in /public/images and /public/videos
   and point to them with img('file.jpg') / vid('file.mp4').
   ========================================================================== */

const base = import.meta.env.BASE_URL;
const img = (file) => `${base}images/${file}`;
const vid = (file) => `${base}videos/${file}`;

export const site = {
  name: 'UNDER HER WEATHER', // shown at the top of every page
  title: 'Under Her Weather', // shown on the browser tab
  logo: img('logo-badge.png'), // small round logo next to the title in the header
  tagline: 'Uncovering the Climate Crisis in Women Health',
  footer: '© 2026 Nitya Aku',
};

/* ---------- HOME: about section ----------
   Layout: big two-line title + text on the left, a picture on the right,
   and a row of social links underneath.

   notes: optional little labels with lines pointing at the picture, each
   { text, x, y, toX, toY } in % of the picture area. Leave it as [] for no
   notes (current setting).

   socials: put the real page links in href.
     Facebook: the full link to the page, e.g. 'https://www.facebook.com/underherweather'
     TikTok:   e.g. 'https://www.tiktok.com/@underherweather'
     Email:    'mailto:' + the address, e.g. 'mailto:team@gmail.com'
   type picks the icon: 'facebook', 'tiktok', 'email', 'instagram', 'youtube' or 'link'.
   Remove a line to hide that link. */
export const about = {
  titleTop: '', // small line above the big title (leave '' for none)
  titleBig: 'UNDER HER WEATHER',
  // The first line is the tagline; any lines after it show smaller, as the intro.
  body: [
    'Uncovering the Climate Crisis in Women Health',
    'Climate change is more than an environmental concern. As rising temperatures, extreme weather events, and worsening environmental conditions reshape everyday life, women and mothers face growing risks to their health and well-being. The authors explore the often-overlooked relationship between climate change and maternal health, bringing attention to the experiences, challenges, and vulnerabilities of women navigating pregnancy and motherhood in an increasingly unpredictable climate.',
  ],
  // 'clear' shows a transparent logo on the page with a soft glow behind it.
  // 'logo' shows the whole picture inside the arch on the logo's light blue.
  // 'illustration' shows the picture on its own, like a drawing (best for
  // transparent PNG/SVG art). 'framed' puts a photo inside the arch frame.
  image: img('logo-clear.png'),
  imageAlt: 'Under Her Weather logo: an expecting mother in silhouette with flowers, raindrops and a warm sun',
  imageStyle: 'clear',
  notes: [],
  // "View our latest posts" — live widgets from YouTube, TikTok and Facebook.
  // They update on their own whenever the team posts.
  // Remove a line to hide that widget, or set feeds: null to hide the whole section.
  feeds: {
    heading: 'View our latest posts',
    // YouTube: plays the channel's newest upload; viewers can flip through the rest
    youtube: { channelId: 'UC4sHiz1LbX47vN4ZjA4BZyA', url: 'https://www.youtube.com/@underherweather' },
    tiktok: 'under.her.weather', // TikTok username, without the @
    facebook: 'https://www.facebook.com/under.her.weather', // the Facebook Page link
  },
  // Link buttons to each social media page:
  //   type → icon ('facebook', 'tiktok', 'youtube', 'instagram' or 'link'),
  //   label → small text above, handle → the page's name, href → link to the page.
  // The link buttons are switched off for now (links: []). To bring them back,
  // remove the // in front of the three lines below.
  socials: {
    heading: '',
    links: [
      // { type: 'facebook', label: 'Facebook', handle: 'under.her.weather', href: 'https://www.facebook.com/under.her.weather' },
      // { type: 'tiktok', label: 'TikTok', handle: '@under.her.weather', href: 'https://www.tiktok.com/@under.her.weather' },
      // { type: 'youtube', label: 'YouTube', handle: '@underherweather', href: 'https://www.youtube.com/@underherweather' },
    ],
  },
};

/* ---------- HOME: picture gallery (scrapbook) ----------
   intro:   paragraphs on a taped note at the start of the scrapbook.
   sticker: one photo taped to the side of the intro note (optional).
   entries: each entry is one "scrap" on the page. Two kinds:
     • a group of photos that share one text (the text shows when you
       hover over the group, or tap "Read" on phones):
         { photos: [img('a.jpg'), img('b.jpg'), img('c.jpg'), img('d.jpg')],
           text: ['First paragraph…', 'Second paragraph…'] }
     • a single photo, caption optional:
         { photos: [img('e.jpg')] }
         { photos: [img('e.jpg')], text: ['A short caption'] }
   Click any photo to see it full screen.
   A photo whose file isn't there yet shows a "Photo coming soon" polaroid.
   Use .jpg, .png or .webp — the file name here must match exactly. */
export const gallery = {
  title: 'A mother’s world', // big heading above the scrapbook (last word shows in gold italics)
  credit: { label: 'Photos and essay by', name: 'Mikaela Villacorta' }, // line under the heading
  intro: [
    'Like most tragedies in the country, climate change is not experienced equally.',
    'In 2024, the Philippines recorded 1.3 million registered live births, averaging approximately 3,713 babies born daily, according to the Philippine Statistics Authority (PSA).',
    'For pregnant women in vulnerable communities, extreme heat, flooding, and increasingly severe weather can create additional risks during pregnancy and make access to essential maternal healthcare more difficult. From disrupted prenatal checkups to the challenge of reaching health facilities during disasters, climate-related hazards can place an added burden on women who already face barriers to healthcare.',
    'Under Her Weather is here to explore the intersection between the changing state of Mother Nature and our Mothers. We aim to document how climate change shapes women’s experiences of pregnancy, childbirth and maternal care.',
  ],
  // a photo pinned to the side of the intro note like a sticker (remove the line to hide it)
  sticker: img('gallery/featured.jpg'),
  entries: [
    // ===== GALLERY ROW 1 (Post 1) =====
    // Photos: put them in public/images/gallery/ named post1-1.jpg … post1-4.jpg
    // Caption: the paragraphs in text: [ … ] below (one '…' per paragraph)
    {
      photos: [img('gallery/post1-1.jpg'), img('gallery/post1-2.jpg'), img('gallery/post1-3.jpg'), img('gallery/post1-4.jpg')],
      text: [
        'Gatchalian Medhub is one out of four maternity clinics in the quaint municipality of San Miguel, Bulacan.',
        'This municipality, north of Metro Manila, houses a population of 179,792 people according to the Philippine Statistics Authority (PSA). On a normal day, hundreds of mothers go through the clinic door in the single-story establishment.',
        'One of those mothers is 23-year-old Clara, born and raised in Barangay Salangan of San Miguel. To her, the proximity of clinics like these helps save her and her boyfriend thousands of pesos of gas money and clinic fees as compared to going to premier maternity clinics in other cities in Bulacan.',
        'According to Clara, Gatchalian Medhub is one of those instances where you shouldn’t judge a book by its cover. The quality of service is not at par with the busted ceiling and dried walls of Medhub’s exterior.',
      ],
    },
    // ===== GALLERY ROW 2 (Post 2) =====
    // Photos: public/images/gallery/post2-1.jpg … post2-4.jpg
    // Caption: text: [ … ] below
    {
      photos: [img('gallery/post2-1.jpg'), img('gallery/post2-2.jpg'), img('gallery/post2-3.jpg'), img('gallery/post2-4.jpg')],
      text: [
        'How much do facilities matter in maternal healthcare?',
        'Inside the single-story and only Health Center in Barangay Salacot, San Miguel, Bulacan, is a multi-purpose counselling exam room that is used for maternal healthcare checkups alongside other patient concerns—whether it’s pediatrics or an ordinary check-up, the two beds parallel to each other in this 13-square-meter room will tell you what you need to know.',
        'The standard San Miguel Barangay Health Center capital benchmark is P5.4 million per site, according to the Department of Budget and Management’s (DBM) 2027 Health Facility Enhancement Program (HFEP).'
      ],
    },
    // ===== GALLERY ROW 3 (Post 3) — 2 photos =====
    // Photos: public/images/gallery/post3-1.jpg, post3-2.jpg
    // Caption: text: [ … ] below (placeholder for now)
    {
      photos: [img('gallery/post3-1.jpg'), img('gallery/post3-2.jpg')],
      text: [
        'Teresita is a 33-year-old woman pregnant with her first child. Although not a native of Barangay Salacot or San Miguel, she gets her weekly prenatal checkups at Salacot Health Center or Rural Health Unit III - Salacot after moving to Barangay Cambio, the neighboring village, to settle down with her husband.',
        'Among the 14 all-women medical staff in the center is Josie, who has been in service for seven years. ',
        'About a hundred people pass through the single-story center daily, with lines crowding the entrance as early as 7 in the morning. Despite the limitations with space and up-to-date technical equipment, Josie makes sure to take care of her patients the old-fashioned Filipino way, with a smile.'
      ],
    },
  ],
};

/* ---------- The people (used in "Meet the people" and "About us") ----------
   To add their photos, put them in public/images/members/ and name them
   member1.jpg, member2.jpg … in the order below (or change the file names).
   Until a photo is there, the card shows the person's initials instead.
   Tip: portrait photos with the face in the upper half fit the arch best.
   role is optional: add something like role: 'Photographer' to show it under the name. */
export const people = [
  { name: 'Nitya Aku', role: '', photo: img('members/member1.jpg') },
  { name: 'Sophia Mabbayad', role: '', photo: img('members/member2.jpg') },
  { name: 'Mikaela Villacorta', role: '', photo: img('members/member3.jpg') },
  { name: 'Jamvy Tamba', role: '', photo: img('members/member4.jpg') },
  { name: 'Iya Santos', role: '', photo: img('members/member5.jpg') },
  { name: 'Raynie Paz', role: '', photo: img('members/member6.jpg') },
  { name: 'Sophia Ganacias', role: '', photo: img('members/member7.jpg') },
  { name: 'Chenxi Li', role: '', photo: img('members/member8.jpg') },
];

/* The people section — the same on the Pictures, Text and Video pages.
   eyebrow: the small gold line · heading: the big white line
   intro: an optional sentence under the heading (leave '' for none) */
export const aboutUs = {
  eyebrow: 'Meet the People Behind it',
  heading: 'Under Her Weather Team (Group 2)',
  intro: '',
};

/* ---------- TEXT page: a long-form, read-from-top-to-bottom story ----------
   Block types you can use, in any order:
     { type: 'p', text: '...' }                        paragraph
     { type: 'h', text: '...' }                        section heading
     { type: 'quote', text: '...', by: '...' }         pull quote
     { type: 'figure', src, caption, credit, wide }    picture (wide: true = full width)
     { type: 'note', text: '...' }                     small boxed note
     { type: 'break' }                                  ✦ ✦ ✦ divider          */
export const story = {
  kicker: 'TEXT',
  title: 'Born into a Warming World',
  dek: 'The Struggles of Pregnant Women and New Mothers Facing Climate-Driven Health Risks',
  byline: 'By Raynie Paz, Sophia Ganacias and Chenxi Li',
  date: 'December 2026',
  blocks: [
    { type: 'p', text: 'For obstretician-gynecologist Cynthia Flores-Fernandez, pregnant women can control their heat exposure if they consciously avoid it by staying inside air-conditioned rooms.' },
    { type: 'p', text: 'In contrast however, Bukas Palad Foundation\'s OB-GYN, Carolyn Butler said traveling is another matter for expecting mothers residing in rural areas.' },
    { type: 'p', text: 'Because of the lack of access to healthcare, these mothers may have to compromise being in air-conditioned spaces in exchange for a healthy pregnancy.' },
    { type: 'quote', text: 'The clinics, the hospitals, they’re far from where they belong. She may have to walk a long way to get there. She may have to cross a river.', by: 'Carolyn Butler, OB-GYN, Bukas Palad Foundation' },
    { type: 'p', text: 'According to an article published by the American Pregnancy Association (2026), pregnant women are more susceptible to sickness because of their weakened immune system. When sickness ensues, pregnant women must recuperate and visit their healthcare providers.' },
    { type: 'p', text: 'The Philippine Atmospheric, Geophysical and Astronomical Services Administration (PAGASA) reported that the country has been experiencing rising temperatures over the last 60 years, with a minimum increase of 0.36 °C and a maximum of 1.0 °C.' },
    { type: 'p', text: 'Cyrill Depasucat, a weather specialist from PAGASA, shares that El Niño triggers heat-related illnesses among individuals after continued exposure.' },
    { type: 'quote', text: 'If the relative humidity is high and you\'re always outside... with the heat index, what\'s felt is stronger [than normal].', by: 'Cyrill Depasucat, weather specialist, PAGASA' },
    { type: 'p', text: 'She enumerated heat stroke, heat cramps, and water-borne diseases such as dengue under these illnesses.' },
    { type: 'p', text: 'The Department of Health (DOH) has programs specifically catering to the well-being of expecting mothers, such as the Safe Motherhood Program. These are all listed in the government agency\'s website, but its implementation among health care units nationwide seems to be monitored poorly.' },
    { type: 'p', text: 'DOH has been unresponsive to interview requests as of writing.' },
    { type: 'p', text: 'However, Fernandez believes that the health care professionals are committed to fulfilling their roles in society effectively.' },
    { type: 'p', text: '"Even if we\'re in a third world [country], we are aware and we practice everything to as much as the same level as countries in the first world." Fernandez said.' },
    { type: 'p', text: 'Although it has been fluctuating over the years, climate change in the Philippines gravely affects maternal healthcare because of rising temperatures, unpredictable weather, and threats of malnutrition.' },
    { type: 'p', text: 'Maternal mortality rate is among the problems still faced currently, even as healthcare progresses over time.' },
    { type: 'p', text: 'Dr. Rondi Anderson from Project HOPE stated that the Philippines is doing relatively well in terms of managing the mortality rate in the Philippines.' },
    { type: 'p', text: 'A record from GeoFactbook, a statistics website, reported that as of 2025, the Philippines ranked 66th out of 189 countries in terms of mortality ratio, indicating that, in maternal mortality, the Philippines has better statistics than many other countries.' },
    { type: 'p', text: 'However, Anderson stated that even when the mortality rate is better, the Philippines is not near perfection in its maternal healthcare.' },
    { type: 'p', text: 'As an archipelagic country, the Philippines comprises over 7,000 islands; in a country with waters flowing between islands, questions regarding the accessibility of healthcare arise. Anderson highlighted that one of the things that affect maternal mortality is the lack of access to healthcare facilities, as mothers don’t often receive the proper treatment.' },
    { type: 'h', text: 'Better environment, better future' },
    { type: 'p', text: 'On top of inaccessible facilities, the Philippines’ geographical position also puts the country at risk of extreme weather conditions, such as tropical heat and being in the path of typhoons.' },
    { type: 'p', text: 'Depasucat said that extreme heat or stronger storms are to be expected as climate change continues to affect the country for the long run.' },
    { type: 'p', text: 'However, even as the climate continues to change, women will continue bringing life.' },
    { type: 'p', text: 'As such, Butler emphasized that pregnant women should have better facilities, as the extreme heat could have detrimental effects on the mother.' },
    { type: 'p', text: 'Aside from the bodily effects, weather patterns also affect the farmer’s crops, meaning that mothers would not be able to get the proper nourishment they must have.' },
    { type: 'p', text: 'Depasucat also stated that the lack of rain could affect the agricultural sector in the country. PAGASA’s drought monitor already places five provinces under drought, while 38 countries are under a dry spell or dry condition.' },
    { type: 'p', text: 'Just expanding access to medical services is not enough to improve maternal healthcare services. Even though maternal mortality rate has dropped to 119 per 100,000 in 2024, according to Philippine Statistics Authority, it is not still achieving the sustainable development goals of the United Nations, which set a target of fewer than 70 deaths per 100,000 women alive, by 2030.' },
    { type: 'p', text: 'On top of already being an exhausted health system, climate change introduces another burden as well. The systematic review published in Nature Medicine found that exposure to heatwaves is associated with increased risk for preterm birth, up to 26%.' },
    { type: 'p', text: 'This is of particular concern as DOST-PAGASA predicts that the current extremely strong El Niño may continue until Q1 of 2027 and may still have impacts into the first half of the year. Heat and prolonged drought could further impact on food production, water availability and essential resources to deliver maternal health services.' },
    { type: 'p', text: 'This will require not only advances in medical science, but also development of climate-smart health care infrastructure, provision of equitable prenatal and postnatal care for all, and improved preparedness of health care systems for maternal care in high-risk populations.' },
    { type: 'p', text: 'The goal of developing world-class maternal health care in the Philippines to be one of making sure all women receive the health care they need, no matter where they live and the challenges their communities face in terms of the environment, Fluores-Fernandez said.' },
  ],
};

/* ---------- VIDEO page ----------
   Add hidden: true to a video to keep it off the page until it's ready.
   Each video can be:
     { youtube: 'VIDEO_ID' }               e.g. the part after v= in a YouTube link
     { src: vid('my-video.mp4') }          a file you put in /public/videos
   Leave both out to show a "video coming soon" placeholder. */
export const videoPage = {
  kicker: 'Video',
  title: 'Documenting Motherhood',
  dek: 'By Nitya Aku, Sophia Mabbayad and Iya Santos ',
  intro: 'As the climate changes, we often overlook those who risk their own lives to bring a new life into this chaotic yet beautiful world. For Mothers, a flooded road or a scorching day is more than an inconvenience because it can stand in between them and the very care they need.',
  videos: [
    // Each video gets its own section on the page, in this order.
    // description is optional — leave '' for none.
    { title: 'Teaser', description: '', youtube: 'X1aKudTOBH4' },
    { title: 'Beyond the Changing Sky', description: '', youtube: 'YPNIKhCmW5g' }, // https://www.youtube.com/watch?v=YPNIKhCmW5g
  ],
};

/* ---------- PODCAST page ----------
   The episode plays from YouTube, in the panel between the two microphones.
   For each episode:
     title:       not shown on the page; used as the video's name for screen readers
     description: a short note shown under the panel ('' for none)
     youtube:     the video's ID — the part after youtu.be/ or after v= in a
                  YouTube link (leave '' to show "coming soon")
     hidden:      true leaves the episode off the page */
export const podcastPage = {
  mic: img('podcast-mic.png'), // the microphone on both sides of the video (the right one is mirrored)
  kicker: 'Podcast',
  title: 'Bearing the Heat: Motherhood in a Changing Climate',
  dek: 'By Raynie Paz and Mikaela Villacorta\nEdited by Chenxi Li', // \n starts a new line
  intro: '',
  episodes: [
    { title: 'Episode title here', description: '', youtube: 'aZqF_EUZfLg' }, // https://youtu.be/aZqF_EUZfLg
  ],
};

export const heroImage = img('hero.jpg');
