// Site-wide facts and page copy. Edit text here; pages pick it up automatically.
export const site = {
  name: 'Porchlight Marketing',
  tagline: 'Make a name around town.',
  description: 'Marketing for local businesses.',
  positioning: 'Porchlight is a Lake Mary marketing agency that helps local businesses get found on Google and turn that visibility into calls, bookings, and quote requests.',
  phone: '(407) 529-8737',
  phoneHref: '+14075298737',
  hours: 'Monday to Friday, 9 AM to 5 PM',
  city: 'Lake Mary, FL',
  linkedin: 'https://www.linkedin.com/company/porchlight-mktg/',
  // Where the audit and contact forms send submissions (Formspree emails them to you).
  formEndpoint: 'https://formspree.io/f/mnpdjryd',
  // Template showcase: prospects pick an industry and template there and request a preview through its own form.
  templatesUrl: 'https://templates.porchlightmktg.com/',
  year: 2026,
  // Google Business Profile map. Paste the embed URL here (the src="..." value from Google Maps:
  // Share > Embed a map). Leave empty to show the illustrated placeholder map.
  gbpMapEmbed: '',
};

export const services = [
  { slug: 'local-seo', name: 'Local SEO', short: 'Get found in Google Maps and local search.', icon: 'pin' },
  { slug: 'website-design', name: 'Web Design', short: 'A new website you can see before you pay.', icon: 'layout' },
];

// Industry pages under /website-design/<slug>. Each shows the four designs set up for that trade
// (live demos on the template showcase) with copy written for that trade only.
const showcase = (industry: string, design: string) => `https://templates.porchlightmktg.com/${industry}/${design}/site/`;
// Each design × trade also has its own subdomain (e.g. around-town-landscaping.porchlightmktg.com) for "Open full screen".
const fullSite = (industry: string, design: string) => `https://${design}-${industry}.porchlightmktg.com/`;
// Template numbers and names, in order, for the preview pages and their request forms.
export const designMeta: Record<string, { number: number; name: string }> = {
  'around-town': { number: 1, name: 'Around Town' },
  'open-door': { number: 2, name: 'Open Door' },
  'on-call': { number: 3, name: 'On Call' },
  'close-to-home': { number: 4, name: 'Close to Home' },
};
export const industries = [
  { slug: 'roofing', nav: 'Roofing' },
  { slug: 'landscaping', nav: 'Landscaping' },
  { slug: 'hvac', nav: 'HVAC' },
  { slug: 'plumbing', nav: 'Plumbing' },
  { slug: 'pool', nav: 'Pool' },
];
export const industryPages: Record<string, any> = {
  roofing: {
    key: 'roofing-websites',
    gbpHeading: 'Websites for roofers in Lake Mary',
    path: '/website-design/roofing',
    trade: 'Roofing',
    h1: ['Websites for', 'roofing companies'],
    intro: 'Homeowners start searching for a roofer right after a storm or a ceiling stain. I build roofing websites set up to show up in those searches and turn them into calls, and I\'ll send you a free, working preview of yours within a day of your request.',
    edge: {
      title: ['A preview first,', 'and SEO from the start'],
      cards: [
        { icon: 'clock', t: 'Your roofing site, free, within 24 hours', d: 'Tell me about your roofing company and I\'ll build a working version of your site, set up with your services and towns, and send you the link. There\'s no deposit and nothing to sign. You pay only if you click through it and want it live.' },
        { icon: 'search', t: 'SEO built in, and kept up every month', d: 'Each roofing service and town gets its own page, with the titles, schema and content Google reads. After launch, your plan adds two posts a month on roofing topics homeowners search for, plus SEO updates as search changes.' },
      ],
      facts: [
        { n: '$0', d: 'to see your roofing site' },
        { n: '24 hrs', d: 'from request to preview link' },
        { n: 'Google', d: 'ready from launch day' },
        { n: 'Monthly', d: 'no long-term contract' },
      ],
    },
    needs: {
      eyebrow: 'What it includes',
      title: ['What\'s included in', 'your roofing website'],
      cards: [
        { icon: 'search', t: 'Google ready from day one', d: 'Every page is set up to rank: page titles and descriptions written around what homeowners search, fast load times, and RoofingContractor schema that tells Google what you do and which towns you serve.' },
        { icon: 'layers', t: 'A page for each roofing service', d: 'Roof repair, roof replacement and roof inspections each get a page of their own, so a search for one of them lands on the page that answers it.' },
        { icon: 'map', t: 'Pages for the towns you cover', d: 'Service area pages for the cities around your office help you come up when a homeowner searches by town.' },
        { icon: 'star', t: 'Proof a homeowner can check', d: 'Your Google reviews and your license number, placed where people decide whether to call.' },
        { icon: 'phone', t: 'Easy to reach from a phone', d: 'Call buttons throughout the page and a short request form, so someone dealing with a leak can reach you in a tap or two.' },
        { icon: 'edit', t: 'Copywriting included', d: 'I research what homeowners search for before they call a roofer, then write every page myself around your services and towns.' },
      ],
    },
    designs: {
      eyebrow: 'Four designs',
      title: ['Four designs,', 'set up for roofers'],
      items: [
        { name: 'Around Town Roofing', template: 'around-town', url: showcase('roofing', 'around-town'), full: fullSite('roofing', 'around-town'), img: '/images/samples/roofing-around-town.webp', w: 784, h: 4836 },
        { name: 'Open Door Roofing', template: 'open-door', url: showcase('roofing', 'open-door'), full: fullSite('roofing', 'open-door'), img: '/images/samples/roofing-open-door.webp', w: 784, h: 5166 },
        { name: 'On Call Roofing', template: 'on-call', url: showcase('roofing', 'on-call'), full: fullSite('roofing', 'on-call'), img: '/images/samples/roofing-on-call.webp', w: 784, h: 5297 },
        { name: 'Close to Home Roofing', template: 'close-to-home', url: showcase('roofing', 'close-to-home'), full: fullSite('roofing', 'close-to-home'), img: '/images/samples/roofing-close-to-home.webp', w: 784, h: 4863 },
      ],
    },
    pricing: {
      title: ['Pricing for', 'roofing websites'],
      lede: 'Roofers get the same two plans as every Porchlight client. A template site uses one of the designs above, and a custom site fits a larger roofing operation.',
      tiers: [
        { name: 'Template site', launch: '$279', monthly: '$279', blurb: 'One of the four roofing designs, with your logo, colors, services and towns.' },
        { name: 'Custom site', launch: '$679+', monthly: '$379', blurb: 'A design made around your brand, with room for every roofing service, office and town you cover.' },
      ],
    },
    designer: {
      title: 'Who builds your roofing website',
      text: 'I\'m Johnny Wilson, a web designer based in Lake Mary. I design, write and build each roofing site myself, then look after it every month, so you always know exactly who to call when something needs to change.',
      facts: [{ n: '100%', d: 'of new sites landed on page one' }, { n: '200+', d: 'sites built or upgraded' }, { n: '7+', d: 'years of experience' }],
    },
    faqTitle: 'Questions roofers ask about their website',
    faqLede: ['Have a question about your own roofing business? Call', 'and I\'ll talk it through with you.'],
    faqs: [
      { q: 'Can the site show my roofing license number?', a: 'Yes. Your license number goes in the footer of every page. Homeowners often check it before they call, so it can also sit near your reviews.' },
      { q: 'Will you write the pages about roof repair, replacement and inspections?', a: 'Yes. I write each service page from what you tell me about how you work, the materials you install and the towns you cover. You read everything before launch, and I change anything that doesn\'t sound like you.' },
      { q: 'How long until my roofing site shows up on Google?', a: 'Google usually finds a new site within days. Moving up for competitive roofing searches takes longer and depends on the competition in your area, your reviews and your Google Business Profile. Your monthly plan keeps adding content and SEO updates, so the site keeps gaining ground after launch.' },
      { q: 'I offer more than three roofing services. Which plan fits?', a: 'The template site covers up to three services, three service areas and two offices. If you also handle gutters, commercial roofs or tile and metal installs as separate services, a custom site gives each one its own page.' },
      { q: 'How do my Google reviews get on the site?', a: 'I add reviews from your Google Business Profile, showing the reviewer\'s name, star rating and what they wrote. When new ones come in, I can add them as one of the small edits your plan includes.' },
      { q: 'Will a new website get my roofing company into the map results?', a: 'The website helps, but the map results lean mostly on your Google Business Profile, your reviews and how close the searcher is. The site backs that up with clear service and town pages, and turns the people who find you into calls.' },
    ],
    finalTitle: 'Want to see your roofing website first?',
    finalText: 'Pick one of the four designs or ask for a custom one, and I\'ll send you a link to a working version of your site. You decide after you\'ve clicked through it.',
  },  landscaping: {
    key: 'landscaping-websites',
    gbpHeading: 'Websites for landscapers in Lake Mary',
    path: '/website-design/landscaping',
    trade: 'Landscaping',
    h1: ['Websites for', 'landscaping companies'],
    intro: 'People search for yard help as soon as the lawn or beds start to slip. I build landscaping websites designed to rank for those searches, and you can click through a free preview of yours within 24 hours.',
    edge: {
      title: ['See it working,', 'then get found on Google'],
      cards: [
        { icon: 'clock', t: 'A free landscaping site to click through', d: 'Send me the services you offer and the neighborhoods you mow, and by tomorrow you\'ll have a working landscaping site with those details filled in, ready to click through. It costs nothing to look, and you only pay to launch it if you want it.' },
        { icon: 'search', t: 'Pages Google can match to real searches', d: 'Lawn care, landscape design and irrigation each get a focused page, and so does every town on your route. Your monthly plan keeps building on that with fresh posts about yard questions people ask and SEO updates when search changes.' },
      ],
      facts: [
        { n: '$0', d: 'to see your landscaping site' },
        { n: '1 day', d: 'to your preview link' },
        { n: 'SEO', d: 'search engine optimized' },
        { n: 'No contract', d: 'cancel any month' },
      ],
    },
    needs: {
      eyebrow: 'What it includes',
      title: ['Everything your', 'landscaping site comes with'],
      cards: [
        { icon: 'search', t: 'Ready for Google at launch', d: 'Each page targets the searches people type for yard work, with keyword-focused titles and descriptions, quick load times and schema that spells out your services, service area and offices.' },
        { icon: 'layers', t: 'Each service on its own page', d: 'Lawn care and mowing, landscape design and irrigation repair are separate searches, so each one gets a page written for the people looking for it.' },
        { icon: 'map', t: 'The neighborhoods on your route', d: 'A page for each town you work in helps you show up when someone searches for yard help close to home.' },
        { icon: 'star', t: 'Reviews where they count', d: 'Your Google reviews sit on the pages where someone decides whether to ask for a quote, so they see what your customers say before they reach out.' },
        { icon: 'phone', t: 'A quick way to ask for a quote', d: 'A short form for the property address and what they want done, with a call button close by for anyone who would rather talk.' },
        { icon: 'edit', t: 'Pages written for you', d: 'You won\'t have to write a word. I research the searches people use to find yard help, then write each page around the services you offer and the neighborhoods you cover.' },
      ],
    },
    designs: {
      eyebrow: 'Four designs',
      title: ['Four designs,', 'set up for landscapers'],
      items: [
        { name: 'Around Town Landscaping', template: 'around-town', url: showcase('landscaping', 'around-town'), full: fullSite('landscaping', 'around-town'), img: '/images/samples/landscaping-around-town.webp', w: 784, h: 4869 },
        { name: 'Open Door Landscaping', template: 'open-door', url: showcase('landscaping', 'open-door'), full: fullSite('landscaping', 'open-door'), img: '/images/samples/landscaping-open-door.webp', w: 784, h: 5209 },
        { name: 'On Call Landscaping', template: 'on-call', url: showcase('landscaping', 'on-call'), full: fullSite('landscaping', 'on-call'), img: '/images/samples/landscaping-on-call.webp', w: 784, h: 5313 },
        { name: 'Close to Home Landscaping', template: 'close-to-home', url: showcase('landscaping', 'close-to-home'), full: fullSite('landscaping', 'close-to-home'), img: '/images/samples/landscaping-close-to-home.webp', w: 784, h: 4832 },
      ],
    },
    pricing: {
      title: ['Pricing for', 'landscaping websites'],
      lede: 'Landscapers choose between the same two plans I offer everyone. Start from one of the four designs above, or go custom if your company runs a long list of services or several crews.',
      tiers: [
        { name: 'Template site', launch: '$279', monthly: '$279', blurb: 'Your pick of the four landscaping designs, filled in with your brand, services and neighborhoods.' },
        { name: 'Custom site', launch: '$679+', monthly: '$379', blurb: 'An original design for your landscaping brand, with a page for every service and town you want listed.' },
      ],
    },
    designer: {
      title: 'Who builds your landscaping website',
      text: 'My name is Johnny Wilson, and I run Porchlight from Lake Mary. Your landscaping site is designed, written and launched by me, and I keep it running each month afterward. You deal with one person from the first preview on.',
      facts: [{ n: '100%', d: 'of new sites ranked on Google page one' }, { n: '200+', d: 'websites built or improved' }, { n: '7+', d: 'years doing this work' }],
    },
    faqTitle: 'Questions landscapers ask about their website',
    faqLede: ['Want to talk through your landscaping business? Call', 'and we can go over it together.'],
    faqs: [
      { q: 'Will my site come up for searches like "lawn care near me"?', a: 'Near me searches lean heavily on your Google Business Profile and where the searcher is. Your site backs that up with a page for each service and town, plus schema listing your address and service area, so Google can connect your business to those searches.' },
      { q: 'I offer lawn care, design, irrigation and more. Which plan fits?', a: 'A template site fits most crews: up to three services, a few towns and a couple of offices. Sod installation, tree trimming or hardscaping offered on top of that fit better on a custom build, where every one of them can have its own page.' },
      { q: 'Will you write about my services, or do I have to?', a: 'I write it. You tell me how you work, which grasses and plants you deal with and where your crews go, and I turn that into the pages. You review all of it before the site goes live.' },
      { q: 'Can the site take requests for quotes?', a: 'Yes. The request form asks for the address and what the customer needs, and each request goes straight to your inbox with spam filtered out.' },
      { q: 'Can I change my services when the season changes?', a: 'Yes. Updating a service, your hours or a seasonal note is one of the small edits included in your monthly plan. Just send me what you want changed.' },
      { q: 'Does my website affect where I show up on Google Maps?', a: 'It plays a part, but the map pack leans hardest on three things: the Google profile for your business, how many good reviews you have, and where the person searching is standing. A clear website with service and town pages supports that profile and gives people a reason to call once they find you.' },
    ],
    finalTitle: 'Ready to click through your landscaping site?',
    finalText: 'Choose a design or ask for something custom, and within 24 hours your own landscaping site will be ready to open and explore. Decide once you have seen it.',
  },
  hvac: {
    key: 'hvac-websites',
    gbpHeading: 'Websites for HVAC contractors in Lake Mary',
    path: '/website-design/hvac',
    trade: 'HVAC',
    tradeLower: 'HVAC',
    h1: ['Websites for', 'HVAC companies'],
    intro: 'When the AC quits in July, homeowners grab a phone and search for help close by. I design HVAC websites to appear for those searches and make booking a visit easy, and I\'ll have a free working preview of yours ready within 24 hours.',
    edge: {
      title: ['A free look first,', 'with SEO underneath'],
      cards: [
        { icon: 'clock', t: 'Your HVAC preview, ready in a day', d: 'Tell me which heating and cooling services you offer and where your trucks go. Within 24 hours I\'ll send a link to a working HVAC site with those details in place. Looking costs nothing, and the launch fee only comes up if you decide to put it online.' },
        { icon: 'search', t: 'Search work from the first page', d: 'AC repair, AC installation and maintenance each get their own page, and so does every town you list. Each month, your plan adds two articles on questions homeowners ask about cooling and heating, along with SEO updates as Google changes.' },
      ],
      facts: [
        { n: '$0', d: 'to preview your HVAC site' },
        { n: '24 hrs', d: 'until your link arrives' },
        { n: 'SEO', d: 'on every service page' },
        { n: 'Monthly', d: 'cancel when you like' },
      ],
    },
    needs: {
      eyebrow: 'Inside every site',
      title: ['What comes with', 'your HVAC website'],
      cards: [
        { icon: 'search', t: 'Built for Google', d: 'Titles and descriptions are written around the cooling and heating searches people type, pages load fast on a phone, and HVACBusiness schema tells Google your services, offices and the towns you cover.' },
        { icon: 'layers', t: 'One page per service', d: 'AC repair, new system installs and seasonal tune-ups each get a dedicated page, so a homeowner searching for any of those reaches the page about it.' },
        { icon: 'map', t: 'Town pages for your area', d: 'A page for each town near your office gives you a better shot at the searches homeowners make with a city name in them.' },
        { icon: 'star', t: 'Reviews and license number', d: 'Your Google reviews and state license number appear on the pages where homeowners weigh whether to call you or the next company.' },
        { icon: 'phone', t: 'Calls in one tap', d: 'Tap-to-call buttons and a short service request form, so a homeowner sitting in a warm house can reach you quickly.' },
        { icon: 'edit', t: 'I write the pages', d: 'Before writing, I look into what homeowners search when their system acts up, then write every page around your services and service area.' },
      ],
    },
    designs: {
      eyebrow: 'The designs',
      title: ['Four designs,', 'ready for HVAC'],
      items: [
        { name: 'Around Town Air', template: 'around-town', url: showcase('hvac', 'around-town'), full: fullSite('hvac', 'around-town'), img: '/images/samples/hvac-around-town.webp', w: 784, h: 4653 },
        { name: 'Open Door Air', template: 'open-door', url: showcase('hvac', 'open-door'), full: fullSite('hvac', 'open-door'), img: '/images/samples/hvac-open-door.webp', w: 784, h: 5038 },
        { name: 'On Call Air', template: 'on-call', url: showcase('hvac', 'on-call'), full: fullSite('hvac', 'on-call'), img: '/images/samples/hvac-on-call.webp', w: 784, h: 5136 },
        { name: 'Close to Home Air', template: 'close-to-home', url: showcase('hvac', 'close-to-home'), full: fullSite('hvac', 'close-to-home'), img: '/images/samples/hvac-close-to-home.webp', w: 784, h: 4702 },
      ],
    },
    pricing: {
      title: ['HVAC website', 'pricing'],
      lede: 'HVAC companies pick from the same two plans every Porchlight client has. Templates are built on one of the designs shown on this page, and a custom site suits a shop with more services, offices or towns to cover.',
      tiers: [
        { name: 'Template site', launch: '$279', monthly: '$279', blurb: 'Any of the four HVAC designs, set up with your branding, services and service area.' },
        { name: 'Custom site', launch: '$679+', monthly: '$379', blurb: 'A one-off design for your HVAC brand, with pages for every service and office you run.' },
      ],
    },
    designer: {
      title: 'The person behind your HVAC site',
      text: 'I\'m Johnny Wilson, and Porchlight is my web design business in Lake Mary. I build, write and launch your HVAC site on my own, and I\'m the one who handles your updates every month after it goes live.',
      facts: [{ n: '100%', d: 'of my new sites hit page one of Google' }, { n: '200+', d: 'websites designed or rebuilt' }, { n: '7+', d: 'years in web design' }],
    },
    faqTitle: 'HVAC website questions',
    faqLede: ['Want to talk about your HVAC business first? Call', 'and I\'m happy to go over it.'],
    faqs: [
      { q: 'Can the site show my state HVAC license?', a: 'Yes. Your license number sits in the footer on every page, and it can also go near your reviews, since many homeowners look for it before they book.' },
      { q: 'Do you write the pages for AC repair, installation and maintenance?', a: 'Yes. I write them from what you tell me about the systems you service, the equipment you put in and where your techs work. You review every page before launch, and I adjust anything that doesn\'t fit how you talk to customers.' },
      { q: 'Can I list heating services along with cooling?', a: 'Yes. A template site holds three services, three towns and a pair of offices. Heat pumps, ductwork or indoor air quality as separate pages would call for a custom site, where each one can have its own.' },
      { q: 'How soon will Google show my HVAC site?', a: 'Google tends to find a new site within a few days. Ranking for busy searches like AC repair in your town takes longer and depends on how crowded your market is, the reviews you collect and how complete your Business Profile is. Each month your plan adds new content and SEO updates to keep building.' },
      { q: 'Can customers request service from the website?', a: 'Yes. A short form asks for their name, phone, ZIP code and what\'s going on with the system. Requests come straight to your inbox, with spam screened out.' },
      { q: 'Does the website affect my spot in Google Maps?', a: 'Some. Google sorts the map results mainly by three things: the Business Profile you keep up, the reviews you\'ve earned and the distance between you and the person searching. Your site adds weight with clear service and town pages, then gives the people who land on it a quick way to call.' },
    ],
    finalTitle: 'See your HVAC website before you decide',
    finalText: 'Pick a design from above, or describe a custom look, and I\'ll send a link to your working HVAC site within a day. Click around, then decide if you want it live.',
  },
  plumbing: {
    key: 'plumbing-websites',
    gbpHeading: 'Websites for plumbers in Lake Mary',
    path: '/website-design/plumbing',
    trade: 'Plumbing',
    h1: ['Websites for', 'plumbing companies'],
    intro: 'A burst pipe or a backed-up drain sends people straight to Google looking for a plumber nearby. I build plumbing websites set up to appear in those searches and make calling you effortless, and a free working preview of yours can be in your inbox within 24 hours.',
    edge: {
      title: ['Free to see,', 'built for search'],
      cards: [
        { icon: 'clock', t: 'A plumbing site to try, free', d: 'Send me your services and the towns your plumbers cover, and within a day you\'ll get a link to a working plumbing site with all of it filled in. Nothing is due to look at it, and you\'d only pay to launch if you want it published.' },
        { icon: 'search', t: 'SEO on every page', d: 'Drain cleaning, leak repair and water heater repair each have a focused page, and every town you serve gets one too. Your monthly plan then adds two new articles on plumbing questions homeowners look up, plus SEO adjustments as search evolves.' },
      ],
      facts: [
        { n: '$0', d: 'for your plumbing preview' },
        { n: '1 day', d: 'to get your preview' },
        { n: 'Google', d: 'set up from launch' },
        { n: 'No contract', d: 'stop any month' },
      ],
    },
    needs: {
      eyebrow: 'What you get',
      title: ['Inside your', 'plumbing website'],
      cards: [
        { icon: 'search', t: 'Search ready at launch', d: 'Page titles and descriptions target the plumbing searches people make, pages load quickly on any phone, and Plumber schema spells out your services, offices and service area for Google.' },
        { icon: 'layers', t: 'Separate service pages', d: 'Drain cleaning, leak repair and water heater work are different searches, so each has its own page written for the homeowner looking for that fix.' },
        { icon: 'map', t: 'Pages for nearby towns', d: 'Each town around your office gets a page, which helps when someone searches for a plumber by city name.' },
        { icon: 'star', t: 'Reviews people can read', d: 'Your Google reviews appear beside the places where a homeowner decides to call, so they can see what earlier customers said first.' },
        { icon: 'phone', t: 'Fast to call or book', d: 'A call button stays within reach and the request form is short, so someone with water on the floor can contact you without hunting.' },
        { icon: 'edit', t: 'Every word written for you', d: 'I study what people search when a drain clogs or a pipe leaks, then write each page around your services and the towns your crew covers.' },
      ],
    },
    designs: {
      eyebrow: 'Pick a design',
      title: ['Four designs,', 'built for plumbers'],
      items: [
        { name: 'Around Town Plumbing', template: 'around-town', url: showcase('plumbing', 'around-town'), full: fullSite('plumbing', 'around-town'), img: '/images/samples/plumbing-around-town.webp', w: 784, h: 4785 },
        { name: 'Open Door Plumbing', template: 'open-door', url: showcase('plumbing', 'open-door'), full: fullSite('plumbing', 'open-door'), img: '/images/samples/plumbing-open-door.webp', w: 784, h: 5119 },
        { name: 'On Call Plumbing', template: 'on-call', url: showcase('plumbing', 'on-call'), full: fullSite('plumbing', 'on-call'), img: '/images/samples/plumbing-on-call.webp', w: 784, h: 5301 },
        { name: 'Close to Home Plumbing', template: 'close-to-home', url: showcase('plumbing', 'close-to-home'), full: fullSite('plumbing', 'close-to-home'), img: '/images/samples/plumbing-close-to-home.webp', w: 784, h: 4826 },
      ],
    },
    pricing: {
      title: ['What a plumbing', 'website costs'],
      lede: 'Plumbers choose between the two plans I offer every business. The template plan uses a design from this page, while the custom plan fits a company with a longer service list or more locations.',
      tiers: [
        { name: 'Template site', launch: '$279', monthly: '$279', blurb: 'One of the four plumbing designs, finished in your colors with your logo, services and towns.' },
        { name: 'Custom site', launch: '$679+', monthly: '$379', blurb: 'A design created for your plumbing company alone, sized for each service and location you have.' },
      ],
    },
    designer: {
      title: 'Who you work with',
      text: 'My name is Johnny Wilson. I design, write and build every plumbing site at Porchlight myself from my office in Lake Mary, and I take care of the monthly updates too, so there\'s never a handoff to someone new.',
      facts: [{ n: '100%', d: 'of the new sites I launched hit page one' }, { n: '200+', d: 'sites launched or overhauled' }, { n: '7+', d: 'years building websites' }],
    },
    faqTitle: 'What plumbers ask me',
    faqLede: ['Have a question about your plumbing company? Call', 'to talk it over with me.'],
    faqs: [
      { q: 'Can my site come up for "plumber near me" searches?', a: 'Those searches depend a great deal on your Google Business Profile and on where the person searching happens to be. Your site adds support through a dedicated page per service and per town, along with structured data naming your address and coverage area, which helps Google connect your company with nearby searches.' },
      { q: 'Do I need to write about drain cleaning and water heaters myself?', a: 'No. I write those pages using what you tell me about the jobs you take, the equipment you install and where you send plumbers. You read it all before launch and tell me what to change.' },
      { q: 'What if I offer more than three plumbing services?', a: 'The template plan covers a maximum of three services and three service areas, across one or two offices. If repiping, sewer lines or water filtration should have pages of their own as well, the custom site has space for all of them.' },
      { q: 'Can people book a plumber from the site?', a: 'They can send a request. The form asks for their contact details, ZIP code and what\'s wrong, and it lands in your inbox with spam removed. Your number stays a tap away for anyone who would rather call.' },
      { q: 'Will the site work on a phone?', a: 'Yes. Every page is built for small screens first, since many people look for a plumber on their phone, often in a hurry. The call button and request form are easy to reach with a thumb.' },
      { q: 'Is a new website enough to get into the map results?', a: 'On its own, no. The map pack weighs your Google Business Profile, your review count and rating, and how near the searcher is. A website with clear service and town pages strengthens that profile and makes it easy for visitors to reach you.' },
    ],
    finalTitle: 'Ready to see your plumbing site?',
    finalText: 'Pick a design or request a custom version. Within 24 hours I\'ll email you a working copy of your plumbing website to look over, then you choose whether to launch.',
  },
  pool: {
    key: 'pool-websites',
    gbpHeading: 'Websites for pool service companies in Lake Mary',
    path: '/website-design/pool',
    trade: 'Pool',
    h1: ['Websites for', 'pool companies'],
    intro: 'Pool owners go looking for help when the water turns cloudy, the pump starts grinding or they\'re tired of skimming every weekend. I build pool company websites aimed at those searches, and I\'ll have a free working version of your site ready to explore within 24 hours.',
    edge: {
      title: ['See it first,', 'with search in mind'],
      cards: [
        { icon: 'clock', t: 'A free pool site within 24 hours', d: 'List the pool services you offer and the neighborhoods on your routes, and I\'ll build a working site with them in place by the next day. It\'s free to open and explore, and the launch fee applies only if you want to keep it.' },
        { icon: 'search', t: 'Search set up for pool owners', d: 'Weekly cleaning, equipment repair and green-to-clean recovery each get a page, along with every town on your routes. After launch, your plan keeps adding two posts a month on pool care questions, plus SEO updates as Google shifts.' },
      ],
      facts: [
        { n: '$0', d: 'to open your pool preview' },
        { n: '24 hrs', d: 'from form to working link' },
        { n: 'Google', d: 'ready on day one' },
        { n: 'Monthly', d: 'leave whenever you want' },
      ],
    },
    needs: {
      eyebrow: 'Included',
      title: ['What your pool', 'website includes'],
      cards: [
        { icon: 'search', t: 'Set up for search', d: 'Each page is written around what people type when they need pool help, with keyword-focused titles, quick load times and business schema that lists your services, offices and route towns.' },
        { icon: 'layers', t: 'Service pages that stand alone', d: 'Weekly pool cleaning, equipment repair and green-to-clean are separate needs, so each one gets a page aimed at the people searching for it.' },
        { icon: 'map', t: 'Every town on your route', d: 'Pages for the towns your technicians visit help you appear when someone searches for pool service in their city.' },
        { icon: 'star', t: 'Reviews up front', d: 'Your Google reviews show on the pages where pool owners compare companies, so your customers\' words are right there when they decide.' },
        { icon: 'phone', t: 'Requests from any phone', d: 'A short form asks about the pool and what it needs, and a call button sits beside it for owners who would rather talk.' },
        { icon: 'edit', t: 'Copy handled for you', d: 'I look up how pool owners search for cleaning and repairs, then write each of your pages to match your services and the areas your technicians reach.' },
      ],
    },
    designs: {
      eyebrow: 'Design options',
      title: ['Four designs,', 'made for pool pros'],
      items: [
        { name: 'Around Town Pools', template: 'around-town', url: showcase('pool', 'around-town'), full: fullSite('pools', 'around-town'), img: '/images/samples/pool-around-town.webp', w: 784, h: 4845 },
        { name: 'Open Door Pools', template: 'open-door', url: showcase('pool', 'open-door'), full: fullSite('pools', 'open-door'), img: '/images/samples/pool-open-door.webp', w: 784, h: 5184 },
        { name: 'On Call Pools', template: 'on-call', url: showcase('pool', 'on-call'), full: fullSite('pools', 'on-call'), img: '/images/samples/pool-on-call.webp', w: 784, h: 5353 },
        { name: 'Close to Home Pools', template: 'close-to-home', url: showcase('pool', 'close-to-home'), full: fullSite('pools', 'close-to-home'), img: '/images/samples/pool-close-to-home.webp', w: 784, h: 4890 },
      ],
    },
    pricing: {
      title: ['Pricing for', 'pool company websites'],
      lede: 'Pool companies get the same two plans as everyone I work with. Go with a template built from one of the designs above, or choose a custom site if you run many services or several offices.',
      tiers: [
        { name: 'Template site', launch: '$279', monthly: '$279', blurb: 'Choose one of the four pool designs, set up with your brand, services and route towns.' },
        { name: 'Custom site', launch: '$679+', monthly: '$379', blurb: 'A design drawn up for your pool company, sized for every service, office and town you list.' },
      ],
    },
    designer: {
      title: 'Meet your pool site designer',
      text: 'I\'m Johnny Wilson, and I run Porchlight out of Lake Mary. From the first preview through launch and every monthly update after, I\'m the person working on your pool company\'s site, so questions come straight to me.',
      facts: [{ n: '100%', d: 'of new sites placed on page one' }, { n: '200+', d: 'sites created or refreshed' }, { n: '7+', d: 'years in this field' }],
    },
    faqTitle: 'Pool company website FAQs',
    faqLede: ['Thinking it over for your pool business? Call', 'and let\'s work through it.'],
    faqs: [
      { q: 'Can the site explain my weekly service routes?', a: 'Yes. Your service area pages name the towns your technicians visit, and the homepage lists your offices. If you only take on new customers in certain neighborhoods, I can note that so owners know before they ask.' },
      { q: 'Will you write the pages about cleaning and repairs?', a: 'I will. You tell me how your visits work, what equipment you repair and which towns you cover, and I write the pages from there. You get to read and approve each one before the site launches.' },
      { q: 'I also resurface pools and service heaters. Which plan fits?', a: 'On the template site there\'s space for three services, three towns and up to two offices. Resurfacing, heater service, leak detection or new construction offered as extra services would each get a page on a custom site.' },
      { q: 'How long until people find my pool company on Google?', a: 'Google normally picks up a new site within days. Climbing for competitive pool searches takes more time and depends on nearby competitors, your reviews and your Business Profile. Monthly posts and SEO updates keep adding to the site after launch.' },
      { q: 'Can pool owners ask for a quote online?', a: 'Yes. The request form asks what the pool needs and whether it\'s screened, and each request is emailed to you with junk submissions filtered out.' },
      { q: 'Does my website help me show up in Google Maps?', a: 'It helps, but Maps placement comes down mostly to the strength of your Business Profile, your star rating and how far the searcher is from you. Strong service and town pages back up that profile, and a clear call button helps the people who find you get in touch.' },
    ],
    finalTitle: 'Want to look at your pool site first?',
    finalText: 'Tell me which design you like, or that you\'d rather go custom, and your pool company\'s working website will be ready to explore within a day. Make the call once you\'ve seen it.',
  },
};

// Template designs shown on /templates. Each design is demoed as a different industry on the template site;
// a client's site uses the design with their own industry, branding and copy.
export const templateDesigns = [
  { slug: 'around-town', number: 1, name: 'Around Town', industry: 'Roofing', sample: 'a roofing company', industrySlug: 'roofing', full: 'https://around-town-roofing.porchlightmktg.com/' },
  { slug: 'open-door', number: 2, name: 'Open Door', industry: 'Landscaping', sample: 'a landscaping company', industrySlug: 'landscaping', full: 'https://open-door-landscaping.porchlightmktg.com/' },
  { slug: 'on-call', number: 3, name: 'On Call', industry: 'Pool', sample: 'a pool company', industrySlug: 'pool', full: 'https://on-call-pools.porchlightmktg.com/' },
  { slug: 'close-to-home', number: 4, name: 'Close to Home', industry: 'Home inspection', sample: 'a home inspection company', industrySlug: 'home-inspectors', full: 'https://close-to-home-inspectors.porchlightmktg.com/' },
];
// Sample sites on the web design page: three templates published as live demos on their own subdomains.
// img is a full-length homepage screenshot (784px wide) used for the hover-to-scroll preview.
export const sampleSites = [
  { name: 'Around Town Pools', kind: 'Pool company', design: 'Around Town', number: 1, url: 'https://around-town-pools.porchlightmktg.com/', img: '/images/samples/around-town-pools.webp', w: 784, h: 4845 },
  { name: 'Open Door Landscaping', kind: 'Landscaping company', design: 'Open Door', number: 2, url: 'https://open-door-landscaping.porchlightmktg.com/', img: '/images/samples/open-door-landscaping.webp', w: 784, h: 5209 },
  { name: 'Close to Home Roofing', kind: 'Roofing company', design: 'Close to Home', number: 4, url: 'https://close-to-home-roofing.porchlightmktg.com/', img: '/images/samples/close-to-home-roofing.webp', w: 784, h: 4863 },
];
export const templateDemoUrl = (t: { slug: string; industrySlug: string }) => `${site.templatesUrl}${t.industrySlug}/${t.slug}/site/`;

// Real reviews carried over from Gridline. Confirm each client is OK with the new brand.
export const testimonials = {
  david: { quote: 'Johnny has been exceptional. Always responsive and more than ready to explain things or go the extra mile!', name: 'David Lindstrom', role: 'Owner/Operator' },
  justin: { quote: 'Johnny was great to work with. Kept me in the loop on everything and followed through on results.', name: 'Justin Lafavers', role: 'Owner/Operator' },
  spencer: { quote: 'I cannot thank Johnny enough for his exceptional service. From the moment updates were published we started getting traffic.', name: 'Spencer Mayberry', role: 'Owner/Operator' },
};

export const servicePages: Record<string, any> = {
  'local-seo': {
    name: 'Local SEO',
    h1: 'Local SEO',
    intro: 'Local SEO (search engine optimization) helps nearby customers find your business on Google when they search for the services you offer, whether you\'re improving the website you have or launching a new one.',
    bullets: [
      'Show up on Google for the core services your business provides',
      'Get seen in the Google Maps results people check first',
      'Bring more visits to your website from people <strong>in your area</strong>',
    ],
    audit: 'Free SEO Audit',
    ctaHref: '/free-audit',
    visual: 'map',
    statsTitle: 'When somebody searches for your services, will they find your business?',
    statsIntro: 'Most people check Google first when they need a nearby business. Only a handful of companies earn the most visible spots, so if your website and Google Business Profile aren\'t set up well, those customers may choose a competitor. <em>Local SEO helps your business show up when people in your area are actively searching for the services you provide.</em>',
    stats: [
      { n: '71%', d: 'Of consumers use Google Search at some point during a local search', s: 'BrightLocal, 2026' },
      { n: '54%', d: 'Of clicks go to the top three organic Google results', s: 'Backlinko' },
      { n: '70%', d: 'More likely to visit when a business has a fully completed Google Business Profile', s: 'Google' },
    ],
    successTitle: 'What local SEO success can look like for your business',
    successParas: [
      'Good local SEO shows up in results you can see: better placement in Google Maps, more visibility in local searches, and more website visits from people looking for your services.',
      'A well-built local SEO campaign helps turn that extra exposure into real inquiries, by putting your business in front of more nearby customers at the moment they need what you offer.',
    ],
    successItems: [
      { icon: 'phone', t: 'Local leads', d: 'Get found by potential customers who are actively searching for your services nearby.' },
      { icon: 'search', t: 'High-intent keyword rankings', d: 'Rank for the searches people make when they are ready to hire, from "near me" to your service plus your city.' },
      { icon: 'map', t: 'The Google Map Pack', d: 'Appear more often in Google Maps and the local map results for relevant searches.' },
    ],
    offerEyebrow: 'Local SEO services',
    offerTitle: 'Services I can build into your custom plan',
    offers: [
      { icon: 'map', t: 'Google Business Profile', d: 'Categories, services, service areas, hours, and photos set up accurately so your listing is ready for Maps searches.' },
      { icon: 'layout', t: 'Service pages', d: 'A clear page for each service you want more of, written around how people actually search for it.' },
      { icon: 'pin', t: 'Location pages', d: 'Useful pages for the nearby towns you serve, each with content written for that area.' },
      { icon: 'gear', t: 'Technical cleanup', d: 'Indexing, site speed, mobile performance, and schema handled so Google can read your site easily.' },
      { icon: 'star', t: 'Reviews and listings', d: 'A simple routine for earning reviews, plus consistent business details across the directories that matter.' },
      { icon: 'chart', t: 'Ranking and traffic tracking', d: 'Rankings and website visits measured through analytics, so the impact of each update is clear.' },
    ],
    formTitle: 'Request your free SEO audit',
    processTitle: 'Step by step, from SEO audit to local visibility',
    processIntro: 'My local SEO services follow a clear process. It gives you a plain picture of where you stand, then improves how your business shows up in Google Maps and local search. A typical project takes 30 to 60 days from the audit to published updates.',
    steps: [
      { t: 'Start with your free SEO audit', d: 'Your local SEO review looks at the main elements that shape how visible your business is online, including:', list: ['Your current presence in Google Maps and Google Search', 'Technical setup, including indexing, crawlability, site speed, mobile performance, and schema', 'Which services have the strongest ranking potential', 'Where competing businesses are getting more search exposure', 'Your best opportunities to improve website traffic and inquiries'], after: 'You come away with a practical benchmark and a clear list of what can be improved.' },
      { t: 'Outline your services and cities', d: 'We work together to list your services, the towns you want to work in, and the clients you want more of. You get kickoff findings with your priority tasks and an estimate, so your SEO effort goes toward the work you actually want.' },
      { t: 'Make the SEO upgrades', d: 'Your site structure is refined so it is easy for visitors to use. Your writing is updated around how people search for your services, and new blogs and service updates help Google understand what you do and where you do it.' },
      { t: 'Localize your web presence', d: 'Your website and content are tuned for the specific cities you serve. Your Google Business Profile gets the right categories, services, and service areas, so you show up when someone nearby is ready to hire.' },
      { t: 'Publish the updates', d: 'Your updated pages, content, and Google Business Profile go live. From there, rankings and organic traffic are tracked through analytics to see how the changes are performing.' },
    ],
    bio: {
      title: 'What sets my local SEO work apart',
      text: 'My years of hands-on search work shape every project, so your plan is built on what consistently helps local businesses show up in Google Maps and search. That means pages matched to the towns you serve, a site that stays fast and easy for Google to read, and close attention to where you rank and how many people visit. I handle the work myself from the kickoff audit until your updates go live, and explain each change in plain terms.',
      facts: [{ n: '100%', d: 'of new sites reached page one' }, { n: '200+', d: 'sites built or upgraded' }, { n: '7+', d: 'years of experience' }],
    },
    pricing: {
      title: 'Pricing for local SEO',
      paras: [
        'Every business has a different mix of services and markets, so local SEO is scoped to fit. Some businesses need a focused cleanup, while others need new service pages, location pages, and content. Your quote covers only the work your business needs.',
      ],
      card: { title: 'How pricing works', steps: ['Free SEO audit of your site and Google presence', 'A scope built around your services and towns', 'A clear estimate before any work begins'] },
    },
    testimonial: 'justin',
    faqTitle: 'Still unsure about local SEO for your business?',
    faqs: [
      { q: 'How long before I see new leads?', a: 'Early signs of progress usually show up within 60 to 90 days as pages are improved. Bigger gains tend to build over three to six months. Rankings and website visits are tracked through analytics, so progress can be measured along the way. Every market is different, so I never promise a specific ranking or number of leads.' },
      { q: 'Will my current website work for local SEO?', a: 'Often, yes. If your website can be crawled and edited, targeted updates may be enough. If a <a href="/website-design">new website</a> would do a better job, I\'ll walk through your options and only recommend what your business needs.' },
      { q: 'I\'m planning a new website. Should I wait on local SEO?', a: 'No need to wait. Local SEO reaches well beyond your website, into your Google Business Profile and your listings across the web, so that work can start now. If a new website is on the way, we can plan the two together so your new pages launch ready for the searches you want.' },
      { q: 'What do you need to get started?', a: 'Access to your website and Google Business Profile, plus a list of what you offer and where you work. Details from recent jobs help shape your website content too. From there I can start your review and plan without a lot of long meetings.' },
    ],
    finalTitle: 'Ready to get found in your area?',
    finalText: 'Showing up on Google starts with a simple first step. Send me your website and the cities you serve, and I\'ll review where you stand with a free SEO audit.',
    blogService: 'Local SEO',
    faqLede: ['Wondering how local SEO would work for your business? Call', 'and we\'ll talk it through.'],
  },

  'website-design': {
    name: 'Web Design',
    audit: 'Free Preview',
    ctaHref: '/free-preview',
    blogService: 'Web Design',
    testimonial: 'spencer',
    h1: ['Website design you can', 'see before you pay'],
    intro: 'I build your new website first. Within 24 hours you get a link to a working preview, and you only pay if you like it and want it live.',
    compare: {
      eyebrow: 'The difference',
      title: ['A simpler way to', 'get a new website'],
      usual: {
        t: 'The usual way',
        items: ['A deposit before you see a single page', 'Weeks of waiting for a first draft', 'Rounds of edits on a mockup', 'SEO treated as an add-on, if it happens at all'],
      },
      ours: {
        t: 'The Porchlight way',
        items: ['A free, working preview within 24 hours', 'You pay only if you want it to go live', 'Live within 24 hours of your yes', 'Built to show up on Google, with SEO work every month'],
      },
    },
    monthly: {
      eyebrow: 'Included every month',
      title: ['Every site comes with', 'ongoing care'],
      intro: 'Your website includes a monthly plan, so it keeps loading fast, staying secure and growing in Google search long after launch. Here is what that plan covers.',
      cards: [
        { icon: 'search', t: 'Built to be found', items: ['Two new blog posts every month, written around what your customers search for.', 'SEO strategy updates put in place for you as search changes.', 'Your business details kept consistent across online directories.'] },
        { icon: 'shield', t: 'Kept online', items: ['Fast hosting on a global network, so pages load quickly on any phone.', 'A security certificate that renews on its own.', 'Uptime checks every 10 minutes, so I hear about an outage right away.'] },
        { icon: 'mail', t: 'Leads that reach you', items: ['Spam and bot filtering on every form.', 'Each inquiry sent straight to your inbox.', 'A copy of every lead stored in a database and backed up monthly.'] },
        { icon: 'edit', t: 'Kept up to date', items: ['Small edits handled for you, like new hours, a new phone number or an added service.', 'Domain renewals tracked so your web address never lapses.', 'DNS and email records managed, so your business email keeps working.'] },
        { icon: 'chart', t: 'A clear monthly report', items: ['How many people visited and how many got in touch.', 'The searches people used to find you, pulled from Google Search Console.', 'Sent to your inbox, with no dashboard to learn.'] },
        { icon: 'key', t: 'Yours to keep', items: ['Month to month, with no long-term contract.', 'If you ever leave, the website is transferred to you.', 'Your domain stays registered in your name.'] },
      ],
    },
    stepsHead: { eyebrow: 'How it works', title: ['From request to', 'live site'] },
    steps: [
      { t: 'Request your preview', d: 'Choose one of four templates or ask for a custom design. The form only takes a few minutes.' },
      { t: 'See it within 24 hours', d: 'You get a link to a working site, not a mockup. Custom previews include a set of key pages designed for your brand, along with a quote for the full build.' },
      { t: 'Go live the next day', d: 'Say yes, and your site is live within 24 hours. If you already have a website, I handle the switch for you.' },
    ],
    facts: [
      { n: '$0', d: 'to see your preview' },
      { n: '24 hrs', d: 'to your preview link' },
      { n: 'SEO', d: 'built into every page' },
      { n: 'Monthly', d: 'plans, cancel anytime' },
    ],
    samples: {
      eyebrow: 'Sample sites',
      title: ['Concept sites', 'you can click through'],
    },
    designer: {
      eyebrow: 'Your designer',
      title: 'Meet the person building your site',
      text: 'I\'m Johnny Wilson. Every Porchlight website is designed, written and built by me, from the free preview to launch day and the monthly updates that follow. When you want something changed, you tell me directly and I make the change myself.',
      facts: [{ n: '100%', d: "of new sites made Google's first page" }, { n: '200+', d: 'sites built or upgraded' }, { n: '7+', d: 'years of experience' }],
    },
    pricing: {
      eyebrow: 'Pricing',
      title: ['Simple pricing,', 'month to month'],
      intro: 'One launch fee to build and publish your site, then a monthly plan that covers everything in your ongoing care plan.',
      tiers: [
        { name: 'Template site', launch: '$279', monthly: '$279', blurb: 'One of four proven designs, set up for your industry and your business.', items: ['Your logo, colors, fonts and copy', 'Up to 3 services', 'Up to 3 service areas', 'Up to 2 office locations', 'Local SEO built in: page titles, schema and a page for each service', 'Your own photos added anytime you send them'] },
        { name: 'Custom site', launch: '$679+', monthly: '$379', blurb: 'A design made from scratch around your brand, sized to fit your business.', items: ['A one-of-a-kind design', 'As many services, offices and service areas as you need', 'Local SEO optimization for every service and area page', 'A preview of key pages first', 'Your quote arrives with the preview'] },
      ],
      note: 'Launch fees are paid once. Monthly plans can be canceled anytime.',
    },
    faqTitle: 'Questions about getting a new website',
    faqLede: ['Want to talk it through first? Call', 'and I\'ll answer anything I didn\'t cover here.'],
    faqs: [
      { q: 'Do I really pay nothing until I see the preview?', a: 'Right. The preview is free. If you like it and want it live, you pay the launch fee and your monthly plan begins. If it isn\'t a fit, you don\'t owe anything.' },
      { q: 'What is the difference between a template site and a custom site?', a: 'A template site starts from one of four designs already built for your industry, then gets your logo, colors, fonts and copy. A custom site is designed from scratch around your brand, on every page. Its preview covers your most important pages, and the quote covers the rest.' },
      { q: 'I already have a website. Can you replace it?', a: 'Yes. Your domain carries over, and your old page addresses are redirected to the matching new pages, so visitors and Google land in the right place.' },
      { q: 'Do I need to write the content or supply photos?', a: 'No. I write the copy, and you can ask for changes. If you have photos of your team or your work, send them over and I\'ll add them.' },
      { q: 'Will my new website help me show up on Google?', a: 'Every site is built with search in mind: one focused page per service, fast load times and clean code. Your plan also adds two blog posts and SEO updates every month. For a deeper push in Google Maps and local results, see my <a href="/local-seo">local SEO</a> service.' },
      { q: 'What happens if I cancel?', a: 'Plans run month to month. If you leave, I transfer the website to you, and your domain is always registered to you.' },
    ],
    finalTitle: 'Ready to see your new website?',
    finalText: 'Request a free preview and you\'ll have a link to your site within 24 hours. You only pay if you want it live.',
  },
};

// City pages (/heathrow-fl, /longwood-fl, ...). Every line of copy here is written for that city only:
// don't copy text between cities. To add a city, add an entry and link it from the contact page list.
export const areas = [
  {
    slug: 'heathrow-fl',
    city: 'Heathrow',
    description: 'Porchlight Marketing is a marketing agency serving Heathrow, FL, with local SEO and web design for businesses along the International Parkway corridor.',
    lede: 'Heathrow is right next door to my home base in Lake Mary, so I know how busy the International Parkway corridor gets. I help Heathrow businesses show up when nearby customers search, and make it easy for those customers to get in touch.',
    servicesTitle: 'Ways I can help Heathrow businesses get found',
    services: {
      'local-seo': 'Heathrow and Lake Mary searches often overlap on Google Maps. I make sure your profile, service pages, and reviews point clearly to Heathrow, so you stand out to the customers closest to you.',
      'website-design': 'A polished, fast website that matches the professional feel of the area, with clear service pages and an easy way for Heathrow customers to reach you.',
    },
    testimonial: 'justin',
    processTitle: 'How working together starts',
    steps: [
      { t: 'A quick look at where you stand', d: 'I check how your business shows up for Heathrow searches today, from your Google listing to your website, and share what I find in plain terms.' },
      { t: 'A plan built around your goals', d: 'Together we pick the services and neighborhoods that matter most to you, and I put together a clear scope and estimate.' },
      { t: 'Updates that go live', d: 'I make the changes, publish them, and keep an eye on your Google visibility afterward.' },
    ],
    ctaTitle: 'Ready to get started?',
    ctaText: 'A free preview shows what a new website could look like for your Heathrow business, with a working link in your inbox within 24 hours. If you prefer to meet in person, I\'m glad to sit down over coffee nearby.',
    aboutTitle: 'Based nearby in Lake Mary',
    aboutText: 'Porchlight is based in Lake Mary, a short drive from Heathrow. I handle every project personally, so you always know who is doing the work and who to call with a question. I bring more than seven years of experience with websites and local search to each one.',
    gbpHeading: 'Serving Heathrow from Lake Mary, FL',
  },
  {
    slug: 'longwood-fl',
    city: 'Longwood',
    description: 'Looking for a marketing agency in Longwood, FL? Porchlight Marketing helps local businesses show up on Google with local SEO and websites that bring in calls.',
    lede: 'From the shops in the historic district to the businesses along State Road 434, Longwood has plenty of local competition. I help Longwood businesses stand out on Google so more of the people searching nearby pick up the phone.',
    servicesTitle: 'Marketing services for Longwood',
    services: {
      'local-seo': "Searches in Longwood often pull in results from Altamonte Springs and Winter Springs too. I work on your Google Business Profile and pages so Longwood customers can tell you're right around the corner.",
      'website-design': 'A clean, mobile-friendly site that explains what you do, names the parts of Longwood you serve, and gives visitors a simple way to contact you.',
    },
    testimonial: 'spencer',
    processTitle: 'What the first few weeks look like',
    steps: [
      { t: 'Free review', d: 'I look at your Google listing, your website, and the searches your Longwood customers are using, then walk you through the results.' },
      { t: 'Agree on the focus', d: 'We settle on the services, areas, and budget that make sense, and you get a written estimate before anything starts.' },
      { t: 'Put it to work', d: "Your updates go live, and I follow your rankings and website traffic so we both know how it's going." },
    ],
    ctaTitle: 'See your new site first',
    ctaText: 'I\'ll build a working preview of your new website and email you the link. If you\'d rather talk it through, let\'s set up a call or meet for coffee in Longwood.',
    aboutTitle: 'One point of contact',
    aboutText: 'I work with Longwood businesses from Lake Mary, just up I-4. You deal with me directly on every part of the work, and I\'ve been designing websites and helping businesses get found in local search for more than seven years.',
    gbpHeading: 'Helping Longwood businesses from Lake Mary, FL',
  },
  {
    slug: 'sanford-fl',
    city: 'Sanford',
    description: 'Porchlight Marketing is a marketing agency for Sanford, FL businesses, offering local SEO and web design to help customers across Seminole County find you.',
    lede: "From the shops and restaurants downtown to the service businesses along State Road 46, Sanford has a lot of companies competing for the same local customers. I help Sanford businesses show up when those customers search on Google and make it easy for them to get in touch.",
    servicesTitle: 'How I help Sanford businesses grow online',
    services: {
      'local-seo': 'Sanford customers search for everything from downtown restaurants to home services near the lake. I tune your Google profile and pages so you show up for the searches tied to your part of town.',
      'website-design': 'A website with real character and clear information, built so locals and newcomers alike can see what you offer and reach out quickly.',
    },
    testimonial: 'david',
    processTitle: 'From first call to finished work',
    steps: [
      { t: 'Start with an audit', d: 'I review how your business appears in Sanford searches and on your current site, then explain the biggest opportunities I see.' },
      { t: 'Map out the work', d: 'We decide which services and neighborhoods to focus on first, and I send a clear plan with pricing.' },
      { t: 'Launch and follow up', d: 'I publish your updates, then check how your business is showing up so you can see what changed.' },
    ],
    ctaTitle: 'Start the conversation',
    ctaText: 'Share a few details about your business and request a free preview of your new website. For businesses near downtown Sanford, I\'m also available to meet in person.',
    aboutTitle: 'Experience in local marketing',
    aboutText: 'Over the past seven-plus years, I\'ve helped small businesses with web design and local SEO. I work from Lake Mary, next door to Sanford, and I manage every client account myself, so the person you talk to is the person doing the work.',
    gbpHeading: 'Working with Sanford businesses from Lake Mary, FL',
  },
  {
    slug: 'winter-springs-fl',
    city: 'Winter Springs',
    description: 'Porchlight Marketing is a marketing agency helping Winter Springs, FL businesses with local SEO and web design that make it easier for nearby customers to reach out.',
    lede: 'Between the Town Center on State Road 434 and the neighborhoods along the Cross Seminole Trail, Winter Springs residents have plenty of local choices. I help Winter Springs businesses show up clearly when those residents search.',
    servicesTitle: 'Local marketing for Winter Springs',
    services: {
      'local-seo': 'Winter Springs sits between Oviedo, Longwood, and Casselberry, so map results can get crowded. I help your listing and website make it clear that you serve Winter Springs.',
      'website-design': 'A friendly, easy-to-use website that loads quickly on phones and walks Winter Springs customers straight to your phone number or contact form.',
    },
    testimonial: 'justin',
    processTitle: 'Three steps to get going',
    steps: [
      { t: 'See where you stand', d: "I go through your website and Google presence the way a Winter Springs customer would, and point out what's working and what isn't." },
      { t: 'Choose your priorities', d: 'You tell me what kind of work you want more of, and I lay out the services, timeline, and cost to get there.' },
      { t: 'Go live', d: 'I finish the work and publish it, then watch how your rankings and traffic respond in the weeks that follow.' },
    ],
    ctaTitle: 'See it before you decide',
    ctaText: 'Your free preview shows how a new website would present your business to Winter Springs customers. I\'ll send the link directly to your email, but if you prefer, we can go over it on a call or over coffee near the Town Center.',
    aboutTitle: 'Hands-on from start to finish',
    aboutText: 'I\'m based in Lake Mary, a couple of towns over from Winter Springs, and I take each project from the first conversation through the finished work. Over more than seven years, I\'ve built websites and helped businesses improve how they show up in local search.',
    gbpHeading: 'Serving Winter Springs from Lake Mary, FL',
  },
];
