// Robert Capron — project content, shared by the main site (script.js) and /v2/.
// Each project: title, cat, img (poster), optional fit / bg / tag / cover, summary (one line for
// the skim column), facts ([label, text] rows), and sections. Each section: title, optional take
// (one bold takeaway line), body (paragraphs), items ([label, text] rows), images, cols, layout.
// Images are a file { src, caption }, a video { video, poster, caption }, or a placeholder { ph, ratio }.
// Placeholders are hidden from visitors; open the site with ?draft=1 to see what is left to fill.
window.PROJECTS = [
  {
    title: 'Dimensional Etch', cat: 'Interactive — Physical computing', img: 'etch/controller-angled.webp',
    cover: { video: 'etch/sketch-on-screen.mp4', poster: 'etch/sketch-on-screen.jpg', w: 1280, h: 720, caption: 'The controller driving the sketch on the laptop.' },
    summary: "A drawing toy played with three knobs. You climb a towering frame of woven square tubes, your line fills them with liquid in your colour, and everyone in the room plays an instrument in one orchestra.",
    facts: [
      ['Course', 'Interactive 4 (NMDE 404), RIT — Prof. Mike Minerva'],
      ['When', 'Fall 2026, presented at critique on October 5'],
      ['Tools', 'HTML, CSS and JavaScript (Canvas, WebGL, Web Audio), Arduino Leonardo, ESP32, Python, AI-assisted coding'],
    ],
    sections: [
      {
        title: 'Brief',
        body: ["Start from a 16px square that moves with the arrow keys. Grow it into a dimensional etch-a-sketch with an orbit mode, then build a real controller: an Arduino, three encoders and a button."],
      },
      {
        title: 'From a Square to a Shape',
        take: "A moving square became a wire sphere, a cube, then six woven frames. One louder direction was cut so the drawing stayed readable.",
        body: [
          "It started with the class prompt: a square that moves with the arrow keys. That became a wire sphere, then a cube, then six square frames woven through each other, with 24 cells along every edge for the pen to travel.",
          "Along the way I built a version called Controlled Chaos, where the more you drew, the more the clean wireframe broke apart into a collage of chrome, stickers and arrows. It was fun, but the drawing got lost in it, so I went back to clean wireframes and put the energy into the liquid and the sound.",
        ],
        cols: 2,
        images: [
          { src: 'etch/process-1-etch2.jpg', w: 1400, h: 875, caption: 'A wire sphere, with the line drawn on its surface.' },
          { src: 'etch/process-2-tubes.jpg', w: 1400, h: 875, caption: 'A cube inside a cube.' },
          { src: 'etch/process-3-chaos-calm.jpg', w: 1400, h: 875, caption: 'Six woven frames, early in Controlled Chaos.' },
          { src: 'etch/process-4-chaos-full.webp', w: 1400, h: 875, caption: 'Controlled Chaos at full entropy. I cut this direction.' },
        ],
      },
      {
        title: 'Drawing on the Frame',
        take: "The pen never leaves the structure, so the drawing reads as part of the shape.",
        body: ["The pen always stays on the structure, so the drawing reads as part of the shape. You go around a frame's square as many times as you like, and press a knob to jump to the closest line on another frame. Each person draws with a brush."],
        items: [
          ['Knob 1', 'Along the tube. Press to jump to another line; hold for the next brush.'],
          ['Knob 2', 'Around the tube. Press to orbit the camera; hold to clear.'],
          ['Knob 3', 'Out from the tube. Press to confirm.'],
          ['Switch', 'Opens the menu: change colour, new instrument, knob speed.'],
        ],
        cols: 3,
        images: [
          { src: 'etch/brush-ribbon.jpg', w: 924, h: 648, caption: 'Ribbon' },
          { src: 'etch/brush-blueprint.jpg', w: 924, h: 648, caption: 'Blueprint' },
          { src: 'etch/brush-pixel.jpg', w: 924, h: 648, caption: 'Pixel' },
          { src: 'etch/brush-notation.jpg', w: 924, h: 648, caption: 'Notation' },
          { src: 'etch/brush-wave.jpg', w: 924, h: 648, caption: 'Wave: a waveform of the sound that was playing as you drew.' },
        ],
      },
      {
        title: 'Liquid',
        take: "Drawing pours liquid in your colour. It runs downhill and mixes with everyone else's.",
        body: [
          "Drawing pours liquid into the tube you're on, in the colour you chose when you came in. It runs downhill inside each frame, fills it box by box, and mixes with everyone else's colours by volume. It's rendered as metaballs on the GPU, so it reads like one glossy liquid rather than dots.",
        ],
      },
      {
        title: 'An Orchestra',
        take: "Three rules keep 20 or more people sounding good together: one chord progression, one shared beat, and a conductor that thins the notes.",
        body: [
          "Every person is dealt an instrument, like a seat in an orchestra, from whichever section the room needs most: foundation, harmony, melody or colour. Climbing higher on the shape plays higher notes.",
          "Three rules keep 20 or more people sounding good together. Everyone plays inside one slow chord progression, so no note clashes. Everyone lands on a shared beat. And a conductor lets only a few notes through per beat, so the room gets sparser and softer as it fills. Your own instrument stays just a little louder than everyone else's.",
        ],
        items: [
          ['Harmony', 'D major: Dmaj9, Bm11, Gmaj9, A6sus, a chord every two bars'],
          ['Pulse', '76 bpm. Other people on eighth notes, you on sixteenths'],
          ['Sections', 'Double bass and timpani to glockenspiel and music box, 24 instruments in all'],
        ],
      },
      {
        title: 'Together',
        take: "The whole class draws on one shape at once, each person with a colour, a name tag and an instrument.",
        body: ["The etch is built to the class's multiplayer spec, so the whole class can draw on one shape at once. Each person picks a liquid colour on the way in, carries a name tag, and is heard in their own instrument. With 20 people in the room it stays smooth and readable."],
        images: [
          { src: 'etch/final-class.webp', w: 1600, h: 1000, caption: 'Twelve people drawing on the frame at once, every brush and colour mixing.' },
          { video: 'etch/lab-session-drawing.mp4', poster: 'etch/lab-session-drawing.jpg', w: 1280, h: 720, caption: 'Drawing in the lab.' },
        ],
      },
      {
        title: 'The Controller',
        take: "An Arduino Leonardo in a Doritos and Lay's box: three encoders, a switch, cardboard and tape.",
        body: ["An Arduino Leonardo inside a Doritos and Lay's box. Three rotary encoders and a toggle switch on top, and the wiring on a breadboard inside, all held together with cardboard and tape."],
        items: [
          ['Board', 'Arduino Leonardo'],
          ['Inputs', 'Three KY-040 rotary encoders and a toggle switch'],
          ['Modes', 'Drives the etch through a small Python bridge, or works as a USB keyboard on the class site'],
          ['Wiring', 'Copes with any pins, button type or knob direction; mistakes are caught when it compiles'],
        ],
        cols: 2,
        images: [
          { src: 'etch/controller-angled.webp', w: 1200, h: 1600, caption: 'The controller: three round screens, three knobs and a switch.' },
          { src: 'etch/controller-inside.webp', w: 1200, h: 1600, caption: 'Opened up: the Leonardo, encoders and breadboard.' },
          { video: 'etch/handheld-drawing.mp4', poster: 'etch/handheld-drawing.jpg', w: 1280, h: 720, caption: 'Drawing with the controller in hand.' },
          { src: 'etch/controller-laptop.webp', w: 1600, h: 1200, caption: 'Choosing a liquid colour with the knobs.' },
        ],
      },
      {
        title: 'Round Screens',
        take: "Three round displays on the controller let you follow your drawing without looking up.",
        body: ["An ESP32 drives three 1.28-inch round displays on the controller, so you can follow your drawing without looking up. It draws everything itself from small updates the page sends, about fifteen times a second."],
        items: [
          ['Screen 1', 'The whole shape from above, with everyone as a dot'],
          ['Screen 2', 'A pen camera, looking up the tube you are on'],
          ['Screen 3', 'Your brush, the three knobs as dials, and a glass of your liquid that fills as the shape does'],
        ],
        images: [
          { video: 'etch/round-displays-closeup.mp4', poster: 'etch/round-displays-closeup.jpg', w: 1280, h: 720, caption: 'The three round screens following the drawing.' },
          { src: 'etch/wiring-screens.png', w: 1154, h: 726, caption: 'Wiring: the screens share four signal wires; each has its own CS pin.' },
        ],
      },
      {
        title: 'Final', layout: 'media-first',
        body: ["The finished etch, drawn live with the controller."],
        images: [
          { video: 'etch/walkthrough.mp4', poster: 'etch/walkthrough.jpg', w: 960, h: 592, caption: 'A full drawing session on critique day, sped up three times.' },
          { video: 'etch/class-drawing.mp4', poster: 'etch/class-drawing.jpg', w: 1280, h: 716, caption: 'A simulated class of twenty drawing in Notation, with the liquid filling the frames.' },
        ],
      },
      {
        title: 'Reflection',
        take: "A simple prompt goes a long way when you keep asking what the next layer should be.",
        body: [
          "This project taught me how far a simple prompt can go when I keep asking what the next layer should be: from a moving square to a shared space where a class draws, pours and plays music together.",
          "It was also my first time taking a project from code to wires to cardboard. Debugging went both ways, from a screen that stayed blank because of one loose wire to knobs that turned the wrong way because of how they were read. Building the controller so it works with anyone's wiring taught me to design for the people who would use it, not just for my own setup.",
        ],
      },
    ],
  },
  {
    title: 'MAGIC Spell Studios', cat: 'Web & Graphic — Studio work', img: 'magic/poster.webp',
    cover: { src: 'magic/home-hero.webp', w: 1440, h: 943, caption: 'The redesigned homepage: “We learn by making things.”' },
    summary: "Web designer at RIT's MAGIC Spell Studios, leading the design and website team: a redesign of the studio's website, plus the graphics for the MAGIC Maker program and ROC Game Fest 2026.",
    facts: [
      ['Role', 'Web Designer, leading the design and website team'],
      ['Studio', 'MAGIC Spell Studios, RIT'],
      ['When', '2026'],
      ['Work', 'Website redesign, MAGIC Maker graphics, ROC Game Fest 2026'],
      ['Tools', 'Figma, Framer (self-taught)'],
    ],
    sections: [
      {
        title: 'The Brief',
        take: "Rebuild the studio's website and move it off RIT's .edu pages onto its own domain, magicspellstudios.com.",
        body: [
          "I spearheaded the design and website team through it, and taught myself Framer to build the site. Along the way I sat in on the studio's marketing and branding meetings, so the site and the brand moved together.",
          "The work ran on a six-phase summer roadmap: discovery, strategy and site architecture, wireframes, visual design, development, then QA and launch.",
        ],
      },
      {
        title: 'Discovery',
        take: "The old site undersold the studio: it needed to say what MAGIC is, show its personality, and put recent projects up front.",
        body: ["I critiqued the current site and compared it with studios and schools like 2K Games, Rockstar Games and DigiPen, plus Wizards of the Coast and Dungeons & Dragons for motion. The critique came down to four fixes: explain MAGIC on the landing page, express the brand, make recent projects more prominent, and reorganise text and images so they flow."],
        cols: 2,
        images: [
          { src: 'magic/deck-critique.webp', w: 1920, h: 1080, caption: 'Discovery deck: critique of the current site.' },
          { src: 'magic/deck-compare.webp', w: 1920, h: 1080, caption: 'Discovery deck: comparative analysis.' },
        ],
      },
      {
        title: 'The Homepage',
        take: "Student work comes first: featured projects right under the headline, then services, the portfolio and the teams.",
        body: ["The page opens on the studio's motto over the building, then moves straight to Featured Works like Potted Pets and Raw Metal, Studio Services, the full portfolio and a carousel of the teams behind it. It ends with a contact form that asks what you want to make, book or find out."],
        cols: 2,
        images: [
          { src: 'magic/home-featured.webp', w: 1440, h: 1422, caption: 'Featured Works and Studio Services.' },
          { src: 'magic/home-portfolio.webp', w: 1440, h: 1786, caption: 'Our Portfolio and Meet Our Teams.' },
        ],
      },
      {
        title: 'Five Pillars',
        take: "Each part of the studio gets its own colour: Media, Arts, Games, Interaction and Creativity.",
        body: ["The dark site breaks into five bold colour blocks, orange, purple, lime, navy and teal, each with a short description and real work from that area, so a visitor can find their way in by what they make."],
        cols: 2,
        images: [
          { src: 'magic/home-pillars-1.webp', w: 1440, h: 1842, caption: 'Media and Arts.' },
          { src: 'magic/home-pillars-2.webp', w: 1440, h: 2298, caption: 'Games, Interaction and Creativity.' },
        ],
      },
      {
        title: 'MAGIC Maker Program',
        take: "One layout for two seasons and every format: purple for fall, green for spring.",
        body: ["Calls for applications to MAGIC Maker, which funds and supports student digital media projects. Each season comes as a 4:5 social post and a 16:9 screen, with the dates up front and a field of game, film and arcade shapes behind."],
        cols: 2,
        images: [
          { src: 'magic/maker-fall-v.webp', w: 1080, h: 1350, caption: 'Fall, social post.' },
          { src: 'magic/maker-spring-v.webp', w: 1080, h: 1350, caption: 'Spring, social post.' },
          { src: 'magic/maker-fall-h.webp', w: 1920, h: 1080, caption: 'Fall, screen.' },
          { src: 'magic/maker-spring-h.webp', w: 1920, h: 1080, caption: 'Spring, screen.' },
        ],
      },
      {
        title: 'ROC Game Fest 2026',
        take: "Pixel type on deep purple, carried across every graphic for the festival.",
        body: ["ROC Game Fest celebrates games made in Rochester and across New York State. I designed the event graphics: the keynote speaker in vertical and wide formats, the cosplay contest and the make-a-game workshop, the food truck menus, and a thank-you for each sponsor."],
        images: [
          { src: 'magic/rgf-keynote-h.webp', w: 2000, h: 1125, caption: 'Keynote speaker, wide format.' },
          { src: 'magic/rgf-sponsors.webp', w: 2088, h: 323, caption: 'Sponsor thank-yous, one card per sponsor.' },
        ],
      },
      {
        title: 'Event Graphics',
        cols: 3,
        images: [
          { src: 'magic/rgf-workshop.webp', w: 1281, h: 1600, caption: 'Make a Game workshop.' },
          { src: 'magic/rgf-cosplay.webp', w: 1281, h: 1600, caption: 'Cosplay contest.' },
          { src: 'magic/rgf-keynote-v.webp', w: 1281, h: 1600, caption: 'Keynote speaker, vertical.' },
        ],
      },
      {
        title: 'Food Truck Menus',
        take: "A teaser to get people to the trucks, then the full menu.",
        cols: 2,
        images: [
          { src: 'magic/rgf-food-1.webp', w: 1280, h: 1600, caption: 'Teaser.' },
          { src: 'magic/rgf-food-2.webp', w: 1280, h: 1600, caption: 'Full menu.' },
        ],
      },
    ],
  },
  {
    title: 'Pizza Wizard', cat: 'UX/UI — Ordering kiosk', img: 'pw-logo.webp', fit: 'contain',
    bg: 'pw-bg.webp',   // brand pattern behind the logo in the case study
    summary: "A self-serve ordering kiosk for a pizza brand, from a usability audit of a real kiosk through wireframes and a style guide to the final screens.",
    facts: [
      ['Length', 'Four months, a new step each week'],
      ['Steps', 'Research, wireframes and work flows, style guide, grid layout, compositions'],
      ['Method', "Nielsen's 10 usability heuristics"],
    ],
    // Case study, top to bottom. Each section: title, body (paragraphs), optional
    // items (label + text rows), optional images. Images are either a file —
    // { src: 'file.png', caption: '…' } — or a placeholder box — { ph: 'what goes here' }.
    // Add `ratio: '16/9'` to a placeholder to change its shape; `cols: 2` puts a section's images side by side.
    sections: [
      {
        title: 'The Brief',
        body: ["Design a self-serve ordering kiosk for a brand."],
        images: [{ src: 'pizza-wizard/brief-splash.jpg?v=2', w: 1496, h: 1088, caption: 'The kiosk’s splash screen: “Mmmm Pizza!”' }],
      },
      {
        title: 'Brainstorm', layout: 'split',
        take: "Before drawing a screen, I walked a real kiosk's whole order flow and scored it against Nielsen's 10 heuristics.",
        body: ["I started with research at a real, installed kiosk, walking the entire order-to-checkout flow and scoring it against Nielsen's 10 usability heuristics to see what held up and what didn't. That audit set the baseline before a single screen was drawn: what actually makes a touchscreen ordering flow fast, versus what just looks fast."],
        images: [{ src: 'pizza-wizard/brainstorm-score-scale.png', w: 890, h: 1040, caption: 'Each of Nielsen’s 10 heuristics scored 0 to 4.' }],
      },
      {
        title: 'Timeline',
        body: ["A four-month project, with a new step each week, from competitive research through to animated compositions."],
        items: [
          ['01', 'Research'],
          ['02', 'Wireframes and work flows'],
          ['03', 'Style guide'],
          ['04', 'Grid layout'],
          ['05', 'Compositions'],
        ],
      },
      {
        title: 'Scope',
        body: ["Everything needed to make this kiosk work."],
        items: [
          ['Hardware', "I simulated what the kiosk would look like and where it would be placed, based on customer flow."],
          ['Content', "I used Pizza Wizard's current menu and items, and added restrictions and limits on orders."],
          ['Functionality', "I researched the user flow, including accessibility, item removal, and error prevention."],
        ],
        cols: 2,
        images: [
          { src: 'pizza-wizard/scope-console-guide.jpg', w: 1290, h: 1090, caption: 'Console guide: a 22" screen on the counter, next to the cashier and pizza display.' },
          { src: 'pizza-wizard/scope-3d-render.jpg', w: 1190, h: 1160, caption: '3D render of the kiosks in the restaurant.' },
        ],
      },
      {
        title: 'Workflow',
        body: ["I mapped out the user's journey through the kiosk."],
        images: [
          { src: 'pizza-wizard/workflow-main.webp', w: 2000, h: 781, caption: 'Main flow.' },
          { src: 'pizza-wizard/workflow-checkout.webp', w: 2000, h: 675, caption: 'Checkout flow.' },
        ],
      },
      {
        title: 'Mockups',
        items: [
          ['Physical', "I modeled every element to scale to get a better sense of sizing."],
          ['Virtual', "I made a virtual mockup to see how the kiosk might look in the restaurant."],
        ],
        cols: 2,
        images: [
          { src: 'pizza-wizard/mockup-physical.jpg', w: 1600, h: 896, caption: 'Physical mockup: type, buttons and keypad printed to scale.' },
          { src: 'pizza-wizard/mockup-3d-render.jpg', w: 1213, h: 1195, caption: 'Virtual mockup in the restaurant.' },
        ],
      },
      {
        title: 'Wireframes',
        body: ["I laid out the user flow and the features users can interact with."],
        images: [
          { src: 'pizza-wizard/wireframe-main-menu.webp', w: 1920, h: 1080, caption: 'Main menu wireframe, annotated.' },
          { src: 'pizza-wizard/wireframe-error-prevention.webp', w: 1920, h: 1080, caption: 'Error prevention: confirming before an item is removed from the bag.' },
        ],
      },
      {
        title: 'Style Guide',
        body: ["A guide to how the kiosk is styled, built on a design system with annotations for every detail."],
        cols: 2,
        images: [
          { src: 'pizza-wizard/style-iconography.webp', w: 1920, h: 1080, caption: 'Iconography' },
          { src: 'pizza-wizard/style-color.webp', w: 1920, h: 1080, caption: 'Color palette' },
          { src: 'pizza-wizard/style-typography.webp', w: 1920, h: 1080, caption: 'Typography' },
          { src: 'pizza-wizard/style-buttons.webp', w: 1920, h: 1080, caption: 'Buttons' },
        ],
      },
      {
        title: 'Final Design',
        cols: 2,
        images: [
          { src: 'pizza-wizard/final-loading.webp', w: 2000, h: 1499, caption: 'Loading: “Casting up some pizza.”' },
          { src: 'pw-menu.webp', w: 1600, h: 1199, caption: 'Menu' },
          { src: 'pw-item-select.webp', w: 1600, h: 1199, caption: 'Item select, with required choices' },
          { src: 'pizza-wizard/final-order-complete.webp', w: 2000, h: 1499, caption: 'Order complete: receipt options' },
        ],
      },
      {
        title: 'Reflection',
        take: "It was each step of the process, not just the polished outcome, that taught me the most.",
        body: [
          "Effective UX is built on comprehensive systems that balance creativity, accessibility, and real-world constraints.",
          "As a designer, this project taught me how to adapt. It pushed me to think critically about how people interact with digital kiosks in public spaces and retail settings, and about the limitations different users bring with them. I explored everything from systems thinking and UX workflow logic to visual hierarchy, accessibility, and motion as a storytelling tool.",
          "This project challenged me to design a kiosk experience that was imaginative, functional, and grounded in real-world constraints. Along the way, I deepened my understanding of how to shape user flows, design with intent, and build systems that feel cohesive from start to finish. Through every stage of research, ideation, documentation, and refinement, I kept the end user in mind. In the end, it was each step of the process, not just the polished outcome, that taught me the most.",
        ],
      },
    ],
  },
  {
    title: 'Mofuda', cat: 'Interactive — Virtual pet', img: 'mofuda.webp', fit: 'contain',
    cover: { src: 'mofuda/cover.jpg', w: 2000, h: 1124, caption: 'Mofuda, at the foot of the mountain.' },
    summary: "Mofuda is a Tamagotchi-style virtual pet: a bear with the patience of a Daruma, steeped in Buddhist teachings and wisdom.",
    facts: [
      ['Course', 'Interactive Design II (NMDE 203), RIT'],
      ['When', 'Spring 2023'],
      ['Tools', 'Figma, Spline, After Effects'],
    ],
    sections: [
      {
        title: 'Backstory',
        take: "Monks put the spirit of a bear and the patience of a Daruma inside a Tamagotchi. Years later it turned up in a Kyoto antique shop.",
        body: [
          "In a monastery beneath a Fuji-like mountain, monks once fused ancient wisdom with modern code. Their greatest creation was a Tamagotchi: not a toy, but a vessel. Inside it they placed the spirit of a bear and the patience of a Daruma. His name was Mofuda.",
          "Years later, a curious sophomore from RIT found the Tamagotchi in a Kyoto antique shop. “It helps you understand yourself,” the shopkeeper said. They meditated, shared tea and sang karaoke. Before Robert left Japan, Mofuda disappeared, leaving one final message: “Goodbye. Love yourself. And take the path no one’s walking.”",
        ],
        images: [{ src: 'mofuda/process-comic.jpg', w: 750, h: 1101, caption: 'The backstory as a comic.' }],
        layout: 'split',
      },
      {
        title: 'Case and Character',
        items: [
          ['Case', '4.87 × 2.31'],
          ['Screen', '250 × 200'],
          ['Controls', 'Drag left and right, confirm button'],
          ['Inspiration', 'Fidget Cube, traditional Tamagotchi, iPod Nano'],
        ],
        images: [{ src: 'mofuda/case.jpg', w: 2000, h: 930, caption: 'The carved-wood case and its button states.' }],
      },
      {
        title: 'Intro Screens',
        take: "A Game Boy Advance-style start-up, then Mofuda rocks back and forth while his health ticks down.",
        body: ["An intro video inspired by the Game Boy Advance start-up plays first. A prompt asks you to hit the main button, then Mofuda rocks back and forth to show he’s alive. His health drops by 5 every second."],
        images: [{ src: 'mofuda/intro.jpg', w: 1830, h: 735, caption: 'Intro video, start prompt, idle.' }],
      },
      {
        title: 'Loading Screens',
        take: "Every loading screen carries a piece of Mofuda’s wisdom, and one hides a secret level.",
        body: [
          "Loading screens are the transitions between sections, and each one carries a piece of Mofuda’s wisdom. Each is coloured for its stage; karaoke got the funky colours. Some of the wisdom is about design, because Mofuda and Robert learned from each other.",
          "One loading screen hides a secret: press the main button and you skip to a secret level.",
        ],
        images: [{ src: 'mofuda/loading.jpg', w: 2000, h: 579, caption: 'Four loading screens, four pieces of wisdom.' }],
      },
      {
        title: 'Menu',
        take: "Four places to go: tea, karaoke, meditation, or back home.",
        body: ["The menu sends Mofuda to drink tea (teacup), sing karaoke (music note), meditate (lotus flower) or go back to idle (house). I know the drag-to-select controls hinder accessibility, and I’m aware of that problem."],
        images: [{ src: 'mofuda/menu.jpg', w: 1290, h: 681, caption: 'Menu assets over the meadow.' }],
        layout: 'split',
      },
      {
        title: 'Play Screens',
        take: "Doing something you like makes you feel better, so every activity adds health, and Mofuda can go past 100.",
        items: [
          ['Meditate', '+5 health per second.'],
          ['Karaoke', '+1 health per second.'],
          ['Tea', '+5 health for each sip; keep feeding him tea.'],
          ['Secret', 'A little too much tea and a bad trip. You get here by pressing the button on a loading screen: karma for anyone who mashes it to make loading go faster.'],
        ],
        body: ["Most people’s activities took health away, but when you do something you like, you feel better, not worse. Mofuda can also go past 100, because you’re not limited by the bounds of 100. Mofuda taught me that."],
        images: [{ src: 'mofuda/play.jpg', w: 2000, h: 580, caption: 'Meditation, karaoke, tea, and the secret stage.' }],
      },
      {
        title: 'Health and Death', cols: 2,
        take: "The bar goes from green to orange to red. Under 5, Mofuda ascends and leaves you with some wisdom.",
        body: ["Health starts at 100 in green. Below 70 the bar turns orange and the icon changes; below 30 it turns red, and below 15 the icon goes to the dead look. Under 5, the death animation plays: Mofuda ascends into his final form, says goodbye and leaves you with some wisdom."],
        images: [
          { src: 'mofuda/health-meters.png', w: 450, h: 900, caption: 'Health progression.' },
          { src: 'mofuda/death.jpg', w: 750, h: 900, caption: 'His final form.' },
        ],
      },
      {
        title: 'Site Map and User Flow', cols: 2,
        images: [
          { src: 'mofuda/sitemap.png', w: 1935, h: 960, caption: 'Site map.' },
          { src: 'mofuda/userflow.png', w: 1200, h: 1200, caption: 'User flow.' },
        ],
      },
      {
        title: 'Process',
        body: ["I modelled Mofuda in Spline, explored him as a Daruma, in pixel art and as an illustration, then built the prototype in Figma."],
        images: [
          { src: 'mofuda/process-renders.jpg', w: 1800, h: 1200, caption: 'Character explorations.' },
          { src: 'mofuda/process-prototypes.jpg', w: 2000, h: 675, caption: 'Early screens and case studies.' },
          { src: 'mofuda/process-assets.jpg', w: 2000, h: 1077, caption: 'Health meters, icons and menu assets.' },
        ],
      },
      {
        title: 'Style', layout: 'split',
        body: ["Greens for life and the button, warm browns for the wood case. Poppins for reading, Pixelade for the screen."],
        images: [{ src: 'mofuda/style.png', w: 900, h: 1065, caption: 'Palette and type.' }],
      },
      {
        title: 'Reflection',
        take: "Doing everything by hand cost me consistency. Mofuda taught me to step back and enjoy where I am.",
        body: [
          "I learned so much Figma and Spline, and a little more After Effects. I loved creating the character and bringing him to life.",
          "My biggest challenge was components. I couldn’t figure them out, so I did everything by hand, and learned the hard way that doing it by hand costs you consistency between assets. I made the project harder than it had to be, and I hope to come back and rebuild it properly.",
          "Mofuda is the embodiment of me reframing my situation at the time. He would say to take a step back and enjoy where you are, not where you’re going. Stay in the present; it is a gift. I learned how to model a character, how to use interactions, and how to reframe any situation.",
        ],
      },
    ],
  },
  {
    title: 'Digital ID', cat: 'UX/UI — Mobile app', img: 'digital-id.webp', fit: 'contain',
    cover: { src: 'digital-id/cover.webp', w: 1855, h: 932, caption: 'Splash, ID, age verify and barcode: the four screens of the final app.' },
    summary: "A digital driver's licence for Connecticut: secure, glanceable on a phone, and branded for the state.",
    facts: [
      ['Course', 'NMDE 301, RIT'],
      ['When', '2026'],
      ['Screens', 'Splash, ID, barcode, age verify'],
      ['Photo', 'Model photo by Bohdan Tar on Unsplash'],
    ],
    sections: [
      {
        title: 'Problem',
        take: "A plastic ID can be lost, stolen, damaged or left at home, and checking one is slow and done by hand.",
        body: [
          "It also hands over everything printed on it, every time. In a digital-first world, the card in your wallet feels disconnected from how we actually live.",
          "The goal was a secure, accessible ID for the phone that looks like it belongs to Connecticut, with a clear structure and hierarchy so anyone can read it at a glance.",
        ],
      },
      {
        title: 'Research',
        take: "I looked at the digital IDs states already ship to see what holds up.",
        items: [
          ['Virginia', "Borrows the Apple Wallet look, but the style feels dated."],
          ['Georgia', "Modern, built from vectors, with branding that stays consistent."],
          ['New York', "A little dated, but the branding is consistent and fits the state."],
        ],
        images: [{ src: 'digital-id/research.webp', w: 2000, h: 618, caption: 'Virginia, Georgia and New York digital IDs. Images: each state\'s DMV, and Times Union.' }],
      },
      {
        title: 'Sketches and Wireframes',
        take: "On paper I settled what the ID has to show, then wired the flow from Face ID login to the profile.",
        body: ["The sketches mapped the pieces: a branded logo and background, the photo, ID number, signature for authenticity, and the less important details tucked away for age checks. The wireframes turned that into two screens: a splash where you log in with Face ID over a slow shape animation, and a profile where you can expand the code or scroll for more."],
        cols: 2,
        images: [
          { src: 'digital-id/sketches.webp', w: 1536, h: 1104, caption: 'Sketches of the ID and the splash screen.' },
          { src: 'digital-id/wireframes.webp', w: 1344, h: 1232, caption: 'Wireframes: splash and profile.' },
        ],
      },
      {
        title: 'Two Directions',
        take: "I designed two brands for Connecticut and kept the sharper, more modern one.",
        items: [
          ['Quinnehtukqut', "From the Algonquian name meaning “long tidal river”: organic, bubbly shapes in cool, natural colours."],
          ['Stickies', "Vintage branding from Connecticut businesses, layered colours and bold type, made modern and friendly with sharp, blocky shapes."],
        ],
        cols: 2,
        images: [
          { src: 'digital-id/design-organic.webp', w: 1568, h: 1520, caption: 'Direction one: smooth, organic shapes. The signature clashed with the UI.' },
          { src: 'digital-id/design-blocky.webp', w: 1632, h: 1552, caption: 'Direction two: blocky shapes, the one I carried forward.' },
        ],
      },
      {
        title: 'Iterating',
        take: "Each round fixed what the last one got wrong: first the layout, then the colours, then the logo.",
        body: ["The first round put everything up front, but the hierarchy was muddled and the branding pulled focus from the details. The second simplified the layout, cut the nav bar to three tabs and moved the age badge beside the photo, but the colours still clashed. The final round revised the palette, carried more of the brand through, and made every detail readable at a glance."],
        cols: 2,
        images: [
          { src: 'digital-id/iteration-1.webp', w: 1792, h: 1216, caption: 'Round one: splash screen, full view, and the scrolled view.' },
          { src: 'digital-id/iteration-2.webp', w: 1600, h: 1488, caption: 'Round two: a simpler layout and a three-tab nav bar.' },
        ],
      },
      {
        title: 'The Logo', layout: 'split',
        take: "A leaf, then a shield, then the letters CT built from the same blocks as the interface.",
        body: ["The leaf stood for Connecticut's forests and parks and the shield for its strong communities, but the letters fit the system best: the blocky forms spell out “CT” and line up with the geometric pattern behind them."],
        images: [{ src: 'digital-id/logo.webp', w: 1216, h: 1008, caption: 'Logo explorations, from the leaf and shield to the CT letters.' }],
      },
      {
        title: 'Final Design',
        take: "Three tabs, each showing only what that moment needs.",
        items: [
          ['ID', "Every detail at once, in an easy-to-read layout."],
          ['Barcode', "Lets authorised systems scan and check the ID in real time."],
          ['Age verify', "Proves your age without showing anything else."],
        ],
        cols: 4,
        images: [
          { src: 'digital-id/splash.webp', w: 430, h: 932, caption: 'Splash: the CT logo over the geometric pattern.' },
          { src: 'digital-id/id.webp', w: 430, h: 932, caption: 'ID' },
          { src: 'digital-id/age.webp', w: 430, h: 932, caption: 'Age verify' },
          { src: 'digital-id/barcode.webp', w: 430, h: 932, caption: 'Barcode' },
        ],
      },
      {
        title: 'Reflection',
        take: "It was the closest I've come to designing for a client.",
        body: [
          "I made a professional UI, built a brand, and iterated a lot, taking in other people's views of my ideas along the way.",
          "Knowing something could be better made the process harder, but it made me think more. It's one of the most thought-out projects I've done, and I'm proud of it.",
        ],
      },
    ],
  },
  {
    title: 'Special Olympics NY', cat: 'Web — Nonprofit website', img: 'special-olympics/poster.webp',
    cover: { src: 'special-olympics/champions-top.webp', w: 1440, h: 985, caption: 'The home page opens on the people it is for.' },
    summary: "A website for Special Olympics New York: a home page that brings in athletes, coaches and volunteers, and a page that takes a new coach from “why” to signed up.",
    facts: [
      ['Course', 'RIT class project'],
      ['Pages', 'Home (Champions), Coaches'],
      ['Tools', 'Figma'],
    ],
    sections: [
      {
        title: 'Lead with People',
        take: "Each page is named for the people it serves, set huge in red: Champions for the home page, Coaches for coaches.",
        body: [
          "I tried Champions, Leaders, Teammates and Friends for the headline before settling on one word per page. Under it, the site says what it's for: every volunteer, every coach and every supporter makes a difference, and you can join through the joy and power of sports.",
          "Red diagonal bands cut between sections and keep the long pages moving.",
        ],
      },
      {
        title: 'Home Page',
        take: "Everything on the home page answers one question: how do I get involved?",
        items: [
          ['Mission', "Three ways in: as an athlete, a coach or a volunteer."],
          ['Sports', "Track and field, aquatics, soccer, gymnastics, bowling and basketball, each with a photo and a link."],
          ['Events', "Upcoming games with dates, places and how to register."],
        ],
        cols: 2,
        images: [
          { src: 'special-olympics/champions-mission.webp', w: 1440, h: 746, caption: 'Meet Your Mission.' },
          { src: 'special-olympics/champions-programs.webp', w: 1440, h: 1349, caption: 'Our Sports Programs.' },
        ],
      },
      {
        title: 'Coaches Page',
        take: "Why coach, what you need, how you'll be trained, then a form to start.",
        body: ["The page walks a would-be coach through it in order, so the requirements and the training are already answered by the time they reach the sign-up form at the bottom."],
        cols: 2,
        images: [
          { src: 'special-olympics/coaches-requirements.webp', w: 1440, h: 898, caption: 'Coach requirements.' },
          { src: 'special-olympics/coaches-form.webp', w: 1440, h: 1091, caption: 'Ready to get started: the sign-up form.' },
        ],
      },
      {
        title: 'The Full Pages',
        cols: 2,
        images: [
          { src: 'special-olympics/champions-full.webp', w: 1130, h: 4200, caption: 'Home (Champions), full page.' },
          { src: 'special-olympics/coaches-full.webp', w: 1097, h: 4200, caption: 'Coaches, full page.' },
        ],
      },
    ],
  },
  {
    title: 'Qdoba', cat: 'Motion — Brand spot', img: 'qdoba/still-badge.webp',
    cover: { video: 'qdoba/spot.mp4', poster: 'qdoba/spot-poster.webp', w: 1280, h: 720, caption: 'The finished spot, 13 seconds.' },
    summary: "A 13-second motion spot for Qdoba: a lucha libre and street-sign collage that cuts to fresh ingredients and lands on the Q.",
    facts: [
      ['Program', 'New Media Design, RIT'],
      ['When', 'Fall 2025'],
      ['Length', '13 seconds, 16:9'],
      ['Frames', 'Adobe Illustrator'],
    ],
    sections: [
      {
        title: 'Style Frames',
        take: "I set the look before animating anything: lucha libre collage, then flat, hand-drawn food on bold colour.",
        body: ["Seven frames in Illustrator tried both directions side by side. The collages layer luchador masks, vintage photos and pattern in heavy, overprinted colour; the food frames put a taco, a burrito and nachos under a stacked QDOBA wordmark on blue, purple and green."],
        cols: 3,
        images: [
          { src: 'qdoba/frame-1.webp', w: 1920, h: 1080, caption: 'Collage.' },
          { src: 'qdoba/frame-2.webp', w: 1920, h: 1080, caption: 'Luchador, mid-air.' },
          { src: 'qdoba/frame-7.webp', w: 1920, h: 1080, caption: 'Masks.' },
          { src: 'qdoba/frame-3.webp', w: 1920, h: 1080, caption: 'Taco.' },
          { src: 'qdoba/frame-4.webp', w: 1920, h: 1080, caption: 'Burrito.' },
          { src: 'qdoba/frame-5.webp', w: 1920, h: 1080, caption: 'Nachos.' },
        ],
      },
      {
        title: 'The Spot',
        take: "From collage to logo in thirteen seconds: a luchador walks out, the ingredients take over, and the Q lands.",
        body: ["The spot opens on a dense collage of masks, street signs and food, then follows a cut-out luchador out of a gym doorway with a Qdoba bag. His order drops into a field of fresh ingredients, where the Q frames a burrito, a storefront and a bowl. A “Mexican inspired, fresh ingredients” badge spins around it, then the letters build out to the full Qdoba Mexican Eats logo."],
        cols: 2,
        images: [
          { src: 'qdoba/still-collage.webp', w: 1600, h: 900, caption: 'Opening collage.' },
          { src: 'qdoba/still-luchador.webp', w: 1600, h: 900, caption: 'The luchador heads out with his order.' },
          { src: 'qdoba/still-storefront.webp', w: 1600, h: 900, caption: 'The Q frames a storefront over the ingredients.' },
          { src: 'qdoba/still-badge.webp', w: 1600, h: 900, caption: 'Mexican inspired, fresh ingredients.' },
        ],
      },
    ],
  },
  {
    title: 'Bacteria Per Pixel', cat: 'Generative — Speculative screen', img: 'bacteria-per-pixel.webp',
    cover: { src: 'bacteria/final-biofilm.webp', w: 900, h: 1600, caption: 'The final render: a biofilm with real bacterial data layered beneath the surface.' },
    summary: "How many living things does it take to make a screen? A speculative display grown as a biofilm, worked out to roughly 7,170 bacteria per pixel at 300 DPI.",
    facts: [
      ['Course', 'Interactive 4, RIT — Prof. Mike Minerva'],
      ['When', 'Fall 2026'],
      ['Tools', 'Blender, Photoshop'],
      ['Data', 'BacDive, Leibniz Institute DSMZ'],
    ],
    sections: [
      {
        title: 'Research',
        take: "A bacterium is 0.5 to 5 µm across. The smallest pixel ever made is about 100 nm.",
        body: [
          "Bacteria digest our food, make vitamins and train our immune systems. They sense each other through chemical signals and join together into biofilms, and the ones on your arms keep your skin strong. More than 43,000 have names.",
          "On the screen side, researchers at ETH Zürich and Huazhong University of Science and Technology have built nano-OLEDs at 84,000 PPI, with pixels around 100 nm: the smallest ever reported.",
        ],
      },
      {
        title: 'Ideas', layout: 'split',
        take: "Ten places a screen could live that isn't a panel.",
        body: ["A road you read directions off, a cutting board that shows recipes, a humidifier's mist, a flock where every bird is a pixel, a spider web, an egg that reports on its incubation, a vinyl record that plays the concert. It came down to one question: how many living organisms does it take to make one screen?"],
        images: [{ src: 'bacteria/sketches.webp', w: 1500, h: 2000, caption: 'Sketches.' }],
      },
      {
        title: 'Iterations',
        take: "Three looks before the final: two pinks and a deep blue.",
        cols: 3,
        images: [
          { src: 'bacteria/iteration-1.webp', w: 720, h: 1280, caption: 'Pink colony.' },
          { src: 'bacteria/iteration-2.webp', w: 720, h: 1280, caption: 'Blue.' },
          { src: 'bacteria/iteration-3.webp', w: 720, h: 1280, caption: 'Pink, with a teal core.' },
        ],
      },
      {
        title: 'Final',
        take: "Three renders, each closer in, from the colony's shape down to a single pixel.",
        items: [
          ['Biofilm', "Brutalist and raw: fluid forms modelled on the way bacteria merge into one self-organising mass, with fragments of real bacterial data layered underneath."],
          ['Wet', "Glossy, specular metaballs that read as living tissue. The data is pushed further back, so the form leads."],
          ['Pixel', "Zoomed to one nano-pixel, where the shape gives way to raw data: about 7,170 bacteria make up a single pixel at 300 DPI."],
        ],
        cols: 3,
        images: [
          { src: 'bacteria/final-biofilm.webp', w: 900, h: 1600, caption: 'Biofilm.' },
          { src: 'bacteria/final-wet.webp', w: 900, h: 1600, caption: 'Wet.' },
          { src: 'bacteria/final-pixel.webp', w: 900, h: 1600, caption: 'Pixel.' },
        ],
      },
      {
        title: 'Obituary',
        take: "The screen got an obituary. Baci, born August 26, died September 13, 2026, of carrying a whole pixel its entire life.",
        body: [
          "Baci lived on my arm and was survived by two sibling colonies, on my upper back and right hand, and one in my gut. It started as a question of how many organisms make a screen, and ended up a friend.",
          "Its defining quote: “It's about the shape we make ourselves, and the raw biology that makes us who we are.” The concept survives, if not the object: the idea that a screen might be a population, not a panel, is a resolution nobody's built yet.",
        ],
      },
    ],
  },
  {
    title: 'Hanafuda Cards', cat: 'Graphic — Card deck', img: 'Darumaoslo.png', fit: 'contain',
    summary: "A hanafuda-inspired reimagining of the standard 52-card deck.",
    facts: [
      ['Set', 'Full 54-card set'],
      ['Suits', 'Cherry blossom, plum blossom, fern'],
    ],
    sections: [
      {
        title: 'Suits', layout: 'media-first', cols: 3,
        images: [{ ph: 'Cherry blossom suit', ratio: '5/7' }, { ph: 'Plum blossom suit', ratio: '5/7' }, { ph: 'Fern suit', ratio: '5/7' }],
        body: ["Each suit is re-skinned around a Japanese floral motif (cherry blossom, plum blossom, fern) in place of the usual clubs and spades."],
      },
      {
        title: 'Face Cards', layout: 'split',
        body: ["Every face card pairs two daruma dolls instead of a royal portrait."],
        images: [{ ph: 'Daruma face card', ratio: '5/7' }],
      },
      {
        title: 'Bilingual Ranks',
        body: ["Rank markers run bilingual, Western digits alongside kanji, so the whole deck stays legible while reading as unmistakably hanafuda."],
        images: [{ ph: 'Rank marker detail', ratio: '16/9' }],
      },
      {
        title: 'The Set',
        items: [
          ['Cards', "Full 54-card set."],
          ['Illustration', "Suits, face cards, and daruma."],
          ['System', "Suit and color system."],
          ['Print', "Print-ready layout."],
        ],
        images: [{ ph: 'Full deck spread', ratio: '16/9' }],
      },
      {
        title: 'In Progress',
        body: ["The remaining suits and the box design are in progress."],
        images: [{ ph: 'Box design (coming soon)', ratio: '16/9' }],
      },
    ],
    tag: 'WIP: remaining suits + box design in progress',
  },
];

// Small works: pieces without a case study. One line each: title, kind (3D render, poster…), year,
// tools, a one-line note, the image and its size. Leave any of them out and it simply doesn't show.
window.SMALL_WORKS = [
  { title: 'Night Garden', kind: '3D render', src: 'small-works/night-garden.webp', w: 2000, h: 2000,
    note: 'A night-time garden diorama: torii gate, arched bridge, lanterns and two cherry trees, seen from four angles.' },
  { title: 'Imagine RIT 2025', kind: 'Poster', year: '2025', src: 'small-works/imagine-rit-2025.webp', w: 1444, h: 2000,
    note: 'Poster for Imagine RIT, April 26, 2025: “Time of impact,” the view from a cockpit as Earth comes into range, with Rochester on the console.' },
];
