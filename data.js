/* Trip content. Edit this file to change the itinerary.
   leg  = how to get to this stop from the one before it.
   gf   = { level: 'safe' | 'ask' | 'none', text }  (omit for non-food stops)
   {home} in any text is replaced with the Brooklyn station saved on this phone. */

window.TRIP = {
  title: 'NYC Holiday Trip',
  dates: 'Sun Dec 20 – Wed Dec 23, 2026',
  checked: 'December 15, 2026',
  group: [
    'Family 1: 2 adults, kids 9 and 7',
    'Family 2: 2 adults, kids 18, 16, 14, 12 and 7',
    'Plus 1 adult who eats gluten-free (GF)',
    '12 people total, so headcount at every subway platform'
  ],

  days: [
    /* ------------------------------------------------------------ SUNDAY */
    {
      id: 'sun',
      date: '2026-12-20',
      tab: 'Sun 20',
      title: 'Arrival and Brooklyn lights',
      intro: 'Arrival day. Times are flexible until you know when you get in. If you have energy in the evening, Dyker Heights is the best Christmas-lights neighborhood in the city, and it is in Brooklyn.',
      anchors: [],
      meet: 'Dyker Heights: corner of 84th St and 11th Ave',
      stops: [
        {
          time: 'Afternoon',
          name: 'Arrive and check in',
          kind: 'plan',
          about: 'Drop bags, rest up. Open this guide on every phone while on Wi-Fi so it saves for offline use.'
        },
        {
          time: '3:00 PM',
          name: 'GF grocery run near home base',
          kind: 'optional',
          about: 'Stock up on gluten-free breakfast and snacks for the week. Several stops (Museum of Ice Cream, PopUp Bagels, holiday market stalls) have no safe GF food, so carry backups.',
          gf: { level: 'safe', text: 'Pick up GF granola bars, fruit and crackers for day bags.' }
        },
        {
          time: '5:00 PM',
          name: 'Dyker Heights Christmas Lights',
          kind: 'optional',
          addr: '84th St & 11th Ave, Brooklyn, NY 11228',
          hours: 'Dusk (about 4:30 PM) to 9 or 10 PM; each house sets its own schedule',
          dur: 'About 90 minutes on foot',
          about: 'Whole blocks of houses covered in lights, giant inflatables and animated displays. Free. The densest section is 83rd to 86th St between 11th and 13th Ave. Sunday evenings are busy, so go early. Restrooms are scarce: go before you leave.',
          leg: { mode: 'subway', text: 'From {home}: D train to 79 St (about a 15 min walk to 11th Ave and 84th St), or R train to 86 St in Bay Ridge (about 25 min walk). Confirm in Google Maps for your start point. Driving and parking there is hard.' },
          links: [{ t: 'Guide', u: 'https://secretnyc.co/dyker-heights-christmas-lights-brooklyn-2026-guide/' }]
        },
        {
          time: '7:00 PM',
          name: 'Dinner near home base',
          kind: 'meal',
          about: 'Pick a spot near where you are staying, or eat before heading out.',
          gf: { level: 'ask', text: 'Use the Find Me Gluten Free app to filter for "celiac friendly" near your Brooklyn station.' }
        }
      ],
      extras: []
    },

    /* ------------------------------------------------------------ MONDAY */
    {
      id: 'mon',
      date: '2026-12-21',
      tab: 'Mon 21',
      title: 'Midtown Christmas',
      intro: 'One sweep from north to south: Rockefeller Center in the morning, skating at 2, the tree after dark, then down through Bryant Park to Macy\'s, where many subway lines run back to Brooklyn.',
      anchors: [{ time: '2:00 PM', what: 'Ice skating at The Rink (check in 1:30)' }],
      meet: 'Channel Gardens on Fifth Ave between 49th and 50th St (across from Saks)',
      map: 'midtown',
      stops: [
        {
          time: '8:30 AM',
          name: 'Breakfast near home base',
          kind: 'meal',
          about: 'Eat before you leave. Midtown breakfast for 12 is slow and pricey. Aim to be on the train by 9:00.',
          gf: { level: 'safe', text: 'Eat at home base; pack GF snacks for the Bryant Park and Times Square stretch.' }
        },
        {
          time: '9:45 AM',
          name: 'St. Patrick\'s Cathedral and Saks windows',
          kind: 'plan',
          pin: '1',
          addr: '5th Ave & 50th St, New York, NY 10022',
          hours: 'Opens early (about 6:30 AM). Masses run through the day, so keep voices down.',
          dur: '25 min',
          about: 'The cathedral is free and quiet in the morning. Directly across Fifth Ave, Saks Fifth Avenue (611 Fifth Ave) has its holiday windows: walk the block while it is still uncrowded.',
          leg: { mode: 'subway', text: 'From {home}: F, B or D train to 47-50 Sts-Rockefeller Ctr (the B runs weekdays only). Walk east through Rockefeller Plaza to Fifth Ave, about 5 min. On the N, R or W: get off at 49 St and walk east about 10 min. Allow 45-60 min from Brooklyn.' },
          links: [{ t: 'Website', u: 'https://saintpatrickscathedral.org' }]
        },
        {
          time: '10:15 AM',
          name: 'FAO Schwarz',
          kind: 'plan',
          pin: '2',
          addr: '30 Rockefeller Plaza, New York, NY 10111',
          hours: 'Holiday hours reported as 9 AM-10 PM; sources disagree, so check',
          dur: '45 min',
          about: 'The classic toy store: the giant floor piano, a candy shop and huge plush animals. It gets packed after lunch, so go in the morning.',
          leg: { mode: 'walk', text: 'Walk 3 min west across Fifth Ave and through the Channel Gardens.' },
          links: [{ t: 'Website', u: 'https://faoschwarz.com' }]
        },
        {
          time: '11:00 AM',
          name: 'Nintendo NY',
          kind: 'plan',
          pin: '3',
          addr: '10 Rockefeller Plaza, New York, NY 10020',
          hours: 'Listed 11 AM-7 PM daily; check for holiday changes. Phone 646-459-0800',
          dur: '30-45 min',
          about: 'Two floors of Mario, Zelda and Pokemon merch plus game displays. There is often a line to get in during the holidays. If it is long, skip it now and try after skating.',
          leg: { mode: 'walk', text: 'Walk 2 min south along Rockefeller Plaza to 48th St.' },
          links: [{ t: 'Website', u: 'https://www.nintendo.com/us/new-york/' }]
        },
        {
          time: '11:35 AM',
          name: 'LEGO Store Fifth Avenue',
          kind: 'plan',
          pin: '4',
          addr: '636 Fifth Ave, New York, NY 10020',
          dur: '30 min',
          about: 'The flagship LEGO store, with a Pick a Brick wall and big NYC builds. Then head west for lunch.',
          leg: { mode: 'walk', text: 'Walk 3 min north along Rockefeller Plaza to Fifth Ave at 51st St.' },
          links: [{ t: 'Website', u: 'https://www.lego.com/en-us/stores' }]
        },
        {
          time: '12:15 PM',
          name: 'Pizza lunch: Don Antonio',
          kind: 'meal',
          pin: '5',
          addr: '309 W 50th St, New York, NY 10019',
          hours: 'About 11:30 AM-10 PM. Phone 646-719-1615',
          dur: '1 hour',
          about: 'Neapolitan pizza, known for the Montanara: a lightly fried pizza finished in the oven. Sources disagree on reservations, so call ahead for 12.',
          menu: ['Margherita and other Neapolitan pies', 'Montanara Starita (fried then baked pizza)', 'Separate gluten-free pizza menu', 'Fried starters such as potato croquettes'],
          gf: { level: 'safe', text: 'Reviewers report a separate GF kitchen area and oven, and staff who understand cross-contamination. The GF crust is reported to use wheat starch, which some celiacs avoid. Ask when you call.' },
          leg: { mode: 'walk', text: 'Walk 15-18 min west on 50th St, past 8th Ave. It is a long walk with small kids; leave by 12:00.' },
          links: [{ t: 'Menu', u: 'https://www.google.com/search?q=Don+Antonio+pizza+309+W+50th+St+menu' }],
          backup: 'Plan B: Friedman\'s at the Edison, 228 W 47th St. Comfort food, GF-focused, closer to Times Square.'
        },
        {
          time: '1:30 PM',
          name: 'Ice skating at The Rink',
          kind: 'booked',
          pin: '6',
          addr: 'Rockefeller Plaza (49th-50th St, between 5th & 6th Ave), New York, NY 10111',
          hours: 'Check in from 1:30 at the Skate House; session 2:00-3:00 PM (60 min)',
          dur: '1.5 hours including check-in and rentals',
          about: 'Your booked 2:00 PM session. Arrive about 30 min early to check in, pick up rental skates and lace up. Wear thick socks and bring gloves: kids\' hands end up on the ice. Take photos with the tree from the rink rail after.',
          leg: { mode: 'walk', text: 'Walk about 15 min back east on 50th St. Leave lunch by 1:15.' },
          links: [{ t: 'Tickets and info', u: 'https://www.rockefellercenter.com/buy-tickets/the-rink/' }]
        },
        {
          time: '3:15 PM',
          name: 'Times Square: Disney Store and M&M\'s World',
          kind: 'plan',
          pin: '7',
          addr: '1600 Broadway (M&M\'s, at 48th St) and 1540 Broadway (Disney, at 45th St), New York, NY 10036',
          hours: 'Both open late',
          dur: '1 hour',
          about: 'M&M\'s World has three floors and a wall of every color. The Disney Store is a big flagship that gets a holiday makeover. Start at M&M\'s (48th) and walk south to Disney (45th). Times Square is the most crowded spot of the trip: buddy up the kids.',
          leg: { mode: 'walk', text: 'Walk about 8 min west on 48th St to Broadway.' },
          links: [{ t: 'M&M\'s', u: 'https://www.google.com/search?q=M%26M%27s+World+Times+Square+hours' }, { t: 'Disney', u: 'https://www.disneystore.com' }]
        },
        {
          time: '4:30 PM',
          name: 'Rockefeller Center at dusk and Saks light show',
          kind: 'plan',
          pin: '8',
          addr: 'Channel Gardens, Fifth Ave between 49th & 50th St, New York, NY 10020',
          hours: 'Sunset about 4:32 PM. Tree lit 5 AM-1 AM. Saks light show reported every 10 min from about 5 PM (not yet confirmed)',
          dur: '45 min',
          about: 'This is the best time for tree photos. Stand in the Channel Gardens facing the tree, then turn around for the Saks light show on the building across Fifth Ave. Radio City Music Hall\'s marquee is one block west at 6th Ave and 50th St.',
          leg: { mode: 'walk', text: 'Walk about 10 min back east on 48th or 49th St.' }
        },
        {
          time: '5:30 PM',
          name: 'Bryant Park Winter Village and library lions',
          kind: 'plan',
          pin: '9',
          addr: '6th Ave between 40th & 42nd St, New York, NY 10018',
          hours: 'Holiday shops 11 AM-8 PM weekdays. Rink open 8 AM-midnight',
          dur: '1 hour',
          about: 'More than 180 holiday-market stalls around the rink. Free skating if you bring skates (not needed after today). The New York Public Library lions on Fifth Ave, just east of the park, usually wear holiday wreaths.',
          gf: { level: 'none', text: 'Most market food is not GF-safe. Snack from your bag; dinner is next.' },
          leg: { mode: 'walk', text: 'Walk about 10 min south down 6th Ave from 49th to 42nd St.' },
          links: [{ t: 'Website', u: 'https://bryantpark.org/amenities/bank-of-america-winter-village-at-bryant-park' }]
        },
        {
          time: '6:45 PM',
          name: 'Dinner: Friedman\'s (31st St)',
          kind: 'meal',
          pin: '10',
          addr: '140 W 31st St, New York, NY 10001',
          hours: 'Address listed as 138 or 140 W 31st St; between 6th and 7th Ave',
          dur: '1 hour 15 min',
          about: 'Relaxed American comfort food that suits every age. Reserve on OpenTable and call ahead for a party of 12.',
          menu: ['Burgers and sandwiches (GF buns and bread)', 'Fried chicken and mac and cheese', 'Salads and bowls', 'Most dishes are GF or can be made GF'],
          gf: { level: 'safe', text: 'Friedman\'s was opened with celiacs in mind and is widely called one of the most celiac-friendly restaurants in NYC. Still say "celiac" when ordering.' },
          leg: { mode: 'subway', text: 'B, D, F or M from 42 St-Bryant Pk 1 stop to 34 St-Herald Sq, then walk 4 min south. Or walk about 15 min down 6th Ave.' },
          links: [{ t: 'Website and menu', u: 'https://www.friedmansrestaurant.com' }, { t: 'OpenTable', u: 'https://www.opentable.com/r/friedmans-31st-st-new-york' }]
        },
        {
          time: '8:00 PM',
          name: 'Macy\'s Herald Square, then home',
          kind: 'plan',
          pin: '11',
          addr: '151 W 34th St, New York, NY 10001',
          hours: 'Late holiday hours. Santaland (8th floor) runs through Dec 24 and needs a free reservation',
          dur: '30-45 min',
          about: 'See the holiday windows on 34th St and Broadway. If you want Santa photos, book a free Santaland reservation and move this stop earlier to fit its time slots. The subway home is right outside.',
          leg: { mode: 'walk', text: 'Walk 5 min north to 34th St and Broadway.' },
          home: 'To {home}: 34 St-Herald Sq station, right outside Macy\'s. B, D, F, M, N, Q and R all run to Brooklyn (the W does not).',
          links: [{ t: 'Santaland', u: 'https://www.macys.com/santaland' }]
        }
      ],
      extras: [
        { name: 'Tiffany & Co. Landmark', addr: '727 Fifth Ave, New York, NY 10022', note: 'Fifth Ave at 57th St, 8 min walk north of St. Patrick\'s. A good side trip for the teens in the morning.' },
        { name: 'Bloomingdale\'s 59th Street', addr: '1000 3rd Ave, New York, NY 10022', note: 'At Lexington Ave and 59th St, about 20 min walk from Rockefeller Center. Lexington Av/59 St station (N, R, W, 4, 5, 6) is next door.' },
        { name: 'Top of the Rock', addr: '30 Rockefeller Plaza, New York, NY 10112', note: 'Observation deck above Rockefeller Center. Timed tickets; sunset slots sell out.' },
        { name: 'Radio City Music Hall', addr: '1260 6th Ave, New York, NY 10020', note: 'Home of the Christmas Spectacular with the Rockettes. Tickets needed for the show; the marquee photo is free.' },
        { name: 'Grand Central Terminal', addr: '89 E 42nd St, New York, NY 10017', note: 'The ceiling, plus the whispering gallery outside the Oyster Bar: kids stand in opposite corners and whisper into the wall.' },
        { name: 'Friedman\'s at the Edison (GF backup)', addr: '228 W 47th St, New York, NY 10036', note: 'GF-focused comfort food right in Times Square.' }
      ]
    },

    /* ------------------------------------------------------------ TUESDAY */
    {
      id: 'tue',
      date: '2026-12-22',
      tab: 'Tue 22',
      title: 'Village, SoHo, Ice Cream and Chelsea',
      intro: 'Reordered so nothing doubles back: bagels in the Village, the Museum of Ice Cream at 11, lunch and shopping in SoHo, then north through the West Village to Chelsea Market and dinner at the Flatiron.',
      anchors: [{ time: '11:00 AM', what: 'Museum of Ice Cream' }],
      meet: 'Morning: Washington Square Arch. Afternoon: Chelsea Market, 9th Ave entrance',
      map: 'downtown',
      stops: [
        {
          time: '9:00 AM',
          name: 'Breakfast: PopUp Bagels',
          kind: 'meal',
          pin: '1',
          addr: '177 Thompson St, New York, NY 10012',
          dur: '30 min',
          about: 'The viral bagel shop. Hot bagels sold in sets with a tub of schmear: you rip and dip instead of slicing. Mostly grab-and-go, so eat in Washington Square Park next.',
          menu: ['Bagels by the set (plain, everything, seasonal)', 'Schmears: plain, scallion, seasonal flavors', 'Coffee'],
          gf: { level: 'none', text: 'No GF bagels. GF option one block west: Senza Gluten Cafe & Bakery, 171 Sullivan St (100% gluten-free; check hours).' },
          leg: { mode: 'subway', text: 'From {home}: A, C, B, D or F train to W 4 St-Wash Sq (the B runs weekdays only), then walk about 6 min southeast to Thompson St between Bleecker and Houston. Leave Brooklyn by 8:15.' },
          links: [{ t: 'Website', u: 'https://www.popupbagels.com' }]
        },
        {
          time: '9:40 AM',
          name: 'Washington Square Park',
          kind: 'plan',
          pin: '2',
          addr: 'Washington Square Park, 5th Ave & Waverly Pl, New York, NY 10011',
          dur: '45 min',
          about: 'Eat bagels by the arch, see the holiday tree, and let the kids run before the museum. Street performers start up later in the morning.',
          leg: { mode: 'walk', text: 'Walk 5 min north up Thompson St.' }
        },
        {
          time: '11:00 AM',
          name: 'Museum of Ice Cream',
          kind: 'booked',
          pin: '3',
          addr: '558 Broadway, New York, NY 10012',
          hours: 'Your booked 11:00 AM entry. Arrive by 10:45',
          dur: '75-90 min',
          about: 'Interactive rooms, the sprinkle pool, a three-story slide and unlimited treats along the way. Bring tickets on your phone.',
          gf: { level: 'none', text: 'The museum says most treats are not certified gluten-free. Vegan and dairy-free options exist. Ask staff about packaged items, and bring a GF treat from Senza Gluten bakery.' },
          leg: { mode: 'walk', text: 'Walk about 12 min south: down LaGuardia Pl or Mercer St, then east to Broadway between Prince and Spring. Leave the park by 10:30.' },
          links: [{ t: 'Website', u: 'https://www.museumoficecream.com/new-york-city' }]
        },
        {
          time: '12:45 PM',
          name: 'Lunch: Rubirosa',
          kind: 'meal',
          pin: '4',
          addr: '235 Mulberry St, New York, NY 10012',
          dur: '1 hour 15 min',
          about: 'Thin-crust pizza and red-sauce Italian, one of the most popular pizza spots downtown. It has set group menus for 8-20 people: email party@rubirosanyc.com to book.',
          menu: ['Tie-Dye pizza (vodka sauce, tomato and pesto)', 'Vodka pizza and classic cheese', 'Meatballs, pastas, salads', 'Separate gluten-free menu with GF pizza and pasta'],
          gf: { level: 'ask', text: 'Celiac reviewers praise the GF menu and report GF pizza cooked in a separate pan with its own cutter. Confidence in cross-contact was mixed; ask about prep when booking.' },
          leg: { mode: 'walk', text: 'Walk about 8 min east on Prince St to Mulberry St.' },
          links: [{ t: 'Website and menu', u: 'https://www.rubirosanyc.com' }]
        },
        {
          time: '2:00 PM',
          name: 'SoHo shopping',
          kind: 'plan',
          pin: '5',
          addr: 'Broadway & Prince St, New York, NY 10012',
          dur: '1.5 hours',
          about: 'Broadway between Houston and Canal has the big chain stores; Prince, Spring and Greene St have the boutiques. Apple SoHo (103 Prince St) and the MoMA Design Store (81 Spring St) are good with kids. A good time to split up: teens shop, and the younger group heads to Little Italy for cannoli (see extras). Meet back at Broadway and Prince at 3:30.',
          leg: { mode: 'walk', text: 'Walk 6 min back west on Prince St.' }
        },
        {
          time: '3:30 PM',
          name: 'Greenwich Village and Bleecker Street',
          kind: 'plan',
          pin: '6',
          addr: '254 Bleecker St, New York, NY 10014',
          dur: '1 hour',
          about: 'A walk for an afternoon treat. Murray\'s Cheese (254 Bleecker), Joe\'s Pizza slices (7 Carmine St), then Magnolia Bakery (401 Bleecker at W 11th St) for banana pudding. Magnolia is at the north end, which sets you up for Chelsea.',
          gf: { level: 'none', text: 'These treats contain gluten. GF pick: Senza Gluten Cafe & Bakery (171 Sullivan St) is on the way.' },
          leg: { mode: 'walk', text: 'Walk about 12 min west on Prince St, then right on 6th Ave to Bleecker St.' },
          links: [{ t: 'Magnolia', u: 'https://www.magnoliabakery.com' }]
        },
        {
          time: '4:45 PM',
          name: 'Chelsea Market and Starbucks Reserve Roastery',
          kind: 'plan',
          pin: '7',
          addr: '75 9th Ave, New York, NY 10011',
          hours: 'Roastery (61 9th Ave) about 8 AM-10 PM',
          dur: '1 hour 15 min',
          about: 'Chelsea Market is a food hall in the old Nabisco factory where the Oreo was invented. The Starbucks Reserve Roastery across the corner at 61 9th Ave roasts coffee in the room; it has Princi bakery items and hot chocolate for the kids, plus a cocktail bar for adults. If there is daylight left, the High Line starts two blocks west.',
          gf: { level: 'ask', text: 'Friedman\'s has a location inside Chelsea Market (GF-focused), the best GF stop here. Los Tacos No. 1 uses corn tortillas, but ask about shared surfaces.' },
          leg: { mode: 'walk', text: 'Walk about 12 min north up Hudson St and 9th Ave to 15th St.' },
          links: [{ t: 'Chelsea Market', u: 'https://www.chelseamarket.com' }, { t: 'Roastery', u: 'https://www.google.com/search?q=Starbucks+Reserve+Roastery+New+York+hours' }]
        },
        {
          time: '6:15 PM',
          name: 'Flatiron Building and Madison Square Park',
          kind: 'plan',
          pin: '8',
          addr: '175 Fifth Ave, New York, NY 10010',
          dur: '30 min',
          about: 'Photos of the Flatiron Building at night from the Madison Square Park side, where Fifth Ave and Broadway cross at 23rd St.',
          leg: { mode: 'walk', text: 'Walk about 22 min (1 mile) east on 16th St, then north on Fifth Ave. With tired kids, take 3 taxis or rideshares (about 8 min).' }
        },
        {
          time: '7:00 PM',
          name: 'Dinner: Eataly Flatiron',
          kind: 'meal',
          pin: '9',
          addr: '200 Fifth Ave, New York, NY 10010',
          dur: '1 hour 15 min',
          about: 'A huge Italian market with several restaurants inside, so everyone finds something. The rooftop restaurant (Serra) changes theme by season: check what is open. Book a large-party table ahead.',
          menu: ['La Pizza & La Pasta: Neapolitan pizza and fresh pasta', 'Market counters: cheese, salumi, bakery', 'Gelato and pastry counters'],
          gf: { level: 'ask', text: 'GF pasta can replace most pasta dishes (not filled pastas), and staff told one reviewer it was safe for celiacs. The GF pizza is cooked on the same surface as regular pizza, so it is not celiac-safe. Say "celiac" when ordering.' },
          leg: { mode: 'walk', text: 'Across the street on the west side of Fifth Ave at 23rd St.' },
          home: 'To {home}: 23 St station (R and W) at Broadway and 23rd, outside the door: the R runs to Brooklyn. Or the F at 23 St and 6th Ave, one block west.',
          links: [{ t: 'Website', u: 'https://www.eataly.com' }]
        }
      ],
      extras: [
        { name: 'Senza Gluten Cafe & Bakery (GF)', addr: '171 Sullivan St, New York, NY 10012', note: '100% gluten-free cafe and bakery next to PopUp Bagels. The best GF breakfast and treat stop of the day. Check hours.' },
        { name: 'Senza Gluten restaurant (GF dinner option)', addr: '206 Sullivan St, New York, NY 10012', note: '100% gluten-free Italian restaurant. Small room: book ahead if you swap dinner here.' },
        { name: 'Modern Bread & Bagel (GF)', addr: '139 W 14th St, New York, NY 10011', note: '100% gluten-free, kosher bagel shop and deli. Buy GF bagels here for Wednesday breakfast.' },
        { name: 'Little Italy and Ferrara Bakery', addr: '195 Grand St, New York, NY 10013', note: 'Cannoli and Italian cookies since 1892. 5 min from Rubirosa.' },
        { name: 'The High Line', addr: 'Gansevoort St & Washington St, New York, NY 10014', note: 'Elevated park on old train tracks. Southern entrance 2 blocks from Chelsea Market. Closes early in winter (about 7 PM).' },
        { name: 'Union Square Holiday Market', addr: 'Union Square Park, 14th St & Broadway, New York, NY 10003', note: 'Another big holiday market, usually open through Dec 24. On the way from Chelsea to the Flatiron if you walk 14th St.' }
      ]
    },

    /* ------------------------------------------------------------ WEDNESDAY */
    {
      id: 'wed',
      date: '2026-12-23',
      tab: 'Wed 23',
      title: 'Flex morning and departure',
      intro: 'Departure day. Pick one option that fits your checkout and travel time.',
      anchors: [],
      meet: 'Decide on the day',
      stops: [
        {
          time: 'Morning',
          name: 'Pack, check out, store bags',
          kind: 'plan',
          about: 'Ask the hotel to hold bags so you can do one last outing.',
          gf: { level: 'safe', text: 'Breakfast: the GF bagels from Modern Bread & Bagel, if you picked them up Tuesday.' }
        },
        {
          time: 'Option A',
          name: 'Brooklyn Bridge and DUMBO',
          kind: 'optional',
          addr: 'Washington St & Water St, Brooklyn, NY 11201',
          dur: '2-3 hours',
          about: 'The classic photo of the Manhattan Bridge framing the Empire State Building, from Washington St. Then Jane\'s Carousel and the waterfront in Brooklyn Bridge Park. Teens can walk across the Brooklyn Bridge and back (about 30 min each way). Close to home base.',
          leg: { mode: 'subway', text: 'F to York St, or A or C to High St, then walk 5-8 min toward the water.' }
        },
        {
          time: 'Option B',
          name: 'Central Park, south end',
          kind: 'optional',
          addr: 'Gapstow Bridge, Central Park, New York, NY 10019',
          dur: '1.5-2 hours',
          about: 'Gapstow Bridge and The Pond, Wollman Rink, then Fifth Ave at Grand Army Plaza. Pairs well with the Tiffany or Bloomingdale\'s stops you skipped Monday.',
          leg: { mode: 'subway', text: 'N, R or W to 5 Av/59 St, then walk 3 min into the park.' }
        },
        {
          time: 'Option C',
          name: 'American Museum of Natural History',
          kind: 'optional',
          addr: '200 Central Park West, New York, NY 10024',
          dur: '3 hours',
          about: 'Dinosaur halls, the blue whale and the planetarium. Timed tickets; buy online.',
          leg: { mode: 'subway', text: 'B or C to 81 St-Museum of Natural History (the B runs weekdays only). The station opens right into the museum.' },
          links: [{ t: 'Website', u: 'https://www.amnh.org' }]
        }
      ],
      extras: []
    }
  ],

  checklist: [
    'Skating tickets: Mon Dec 21, 2:00 PM (check in 1:30)',
    'Museum of Ice Cream tickets: Tue Dec 22, 11:00 AM (arrive 10:45)',
    'Call Don Antonio (646-719-1615) about 12 people at 12:15 Monday and GF prep',
    'Reserve Friedman\'s 31st St: Monday about 6:45 PM for 12',
    'Email party@rubirosanyc.com: Tuesday about 12:45 PM for 12, GF menu',
    'Reserve Eataly Flatiron: Tuesday about 7:00 PM for 12',
    'Optional: Macy\'s Santaland free reservation',
    'Set up OMNY (tap-to-pay card or phone) for every rider 44 inches or taller',
    'Download a Google Maps offline area covering Manhattan and Brooklyn',
    'Open this guide on every phone on Wi-Fi, then Add to Home Screen',
    'Kids carry a paper card with two parent phone numbers'
  ],

  gfSpots: [
    { name: 'Friedman\'s (3 locations)', where: '140 W 31st St; 228 W 47th St (Edison); Chelsea Market, 75 9th Ave', level: 'safe', note: 'GF-focused American. Mon dinner.' },
    { name: 'Don Antonio', where: '309 W 50th St', level: 'safe', note: 'Separate GF kitchen area and oven reported. Mon lunch.' },
    { name: 'Senza Gluten Cafe & Bakery', where: '171 Sullivan St', level: 'safe', note: '100% gluten-free. Tue breakfast and treats.' },
    { name: 'Senza Gluten restaurant', where: '206 Sullivan St', level: 'safe', note: '100% gluten-free Italian.' },
    { name: 'Modern Bread & Bagel', where: '139 W 14th St', level: 'safe', note: '100% gluten-free bagels and deli.' },
    { name: 'Rubirosa', where: '235 Mulberry St', level: 'ask', note: 'Separate GF menu; ask about prep. Tue lunch.' },
    { name: 'Eataly Flatiron', where: '200 Fifth Ave', level: 'ask', note: 'GF pasta OK per staff; GF pizza is NOT celiac-safe. Tue dinner.' }
  ]
};
