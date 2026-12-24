/* Shared Verified Data for Explore Sri Lanka */
const DISTRICTS = [
  { id: 'd-colombo', name: 'Colombo', province: 'Western', lat: 6.9271, lng: 79.8612, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/A_view_of_Colombo%27s_skyline_from_the_Lotus_Tower.jpg?width=1000', intro: 'The vibrant commercial capital blending colonial heritage, oceanfront promenades, and modern urban culture.', highlights: ['Galle Face Green', 'Gangaramaya Temple', 'Lotus Tower', 'Viharamahadevi Park'], nature: 'Bellanwila-Attidiya Sanctuary', bestFor: 'City, Dining & Culture' },
  { id: 'd-gampaha', name: 'Gampaha', province: 'Western', lat: 7.0873, lng: 79.9990, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Negombo_Lagoon_Wildlife.jpg?width=1000', intro: 'Home to the bustling coastal town of Negombo, historic lagoons, and lush botanical gardens.', highlights: ['Negombo Lagoon', 'Muthurajawela Wetlands', 'Henarathgoda Botanical Garden'], nature: 'Muthurajawela Marsh', bestFor: 'Wetlands & Coast' },
  { id: 'd-kalutara', name: 'Kalutara', province: 'Western', lat: 6.5854, lng: 79.9607, img: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=900&q=80', intro: 'Famed for golden beaches, the Kalu Ganga river estuary, and lush rubber and mangosteen estates.', highlights: ['Kalutara Bodhiya', 'Richmond Castle', 'Bentota River'], nature: 'Kalu Ganga Estuary', bestFor: 'Beaches & River Cruises' },
  { id: 'd-kandy', name: 'Kandy', province: 'Central', lat: 7.2906, lng: 80.6337, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Temple_of_the_Tooth,_Kandy.jpg?width=1000', intro: 'The sacred hill capital nestled among mist-covered mountains, home to the Temple of the Sacred Tooth Relic.', highlights: ['Temple of the Tooth', 'Royal Botanical Gardens Peradeniya', 'Kandy Lake'], nature: 'Udawattakele Forest Reserve', bestFor: 'Heritage & Highlands' },
  { id: 'd-matale', name: 'Matale', province: 'Central', lat: 7.4675, lng: 80.6234, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sigiriya.jpg?width=1000', intro: 'A fragrant spice-growing region crowned by the iconic Sigiriya Rock Fortress and Knuckles Range.', highlights: ['Sigiriya Rock Fortress', 'Dambulla Cave Temple', 'Riverston'], nature: 'Knuckles Mountain Range', bestFor: 'UNESCO Heritage & Hiking' },
  { id: 'd-nuwaraeliya', name: 'Nuwara Eliya', province: 'Central', lat: 6.9497, lng: 80.7891, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tea_plantations_near_Nuwara_Eliya,_Sri_Lanka_-_panoramio.jpg?width=1000', intro: 'Known as Little England, draped in emerald tea plantations, waterfalls, and cool highland mist.', highlights: ['Gregory Lake', 'Horton Plains', 'Pedro Tea Estate', 'Ramboda Falls'], nature: 'World’s End & Cloud Forests', bestFor: 'Tea Country & Waterfalls' },
  { id: 'd-galle', name: 'Galle', province: 'Southern', lat: 6.0535, lng: 80.2210, img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80', intro: 'A timeless southern coast anchored by the 17th-century UNESCO-listed Galle Dutch Fort and turquoise bays.', highlights: ['Galle Fort', 'Unawatuna Beach', 'Koggala Lake', 'Rumassala'], nature: 'Kanneliya Forest Reserve', bestFor: 'History, Surfing & Sunsets' },
  { id: 'd-matara', name: 'Matara', province: 'Southern', lat: 5.9549, lng: 80.5550, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', intro: 'Southern coastal gem famed for whale watching in Mirissa, historic forts, and Dondra Head lighthouse.', highlights: ['Mirissa Whale Watching', 'Dondra Head Lighthouse', 'Polhena Beach'], nature: 'Nilwala River', bestFor: 'Whale Watching & Beaches' },
  { id: 'd-hambantota', name: 'Hambantota', province: 'Southern', lat: 6.1429, lng: 81.1212, img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=80', intro: 'Dry-zone wildlife heartland bordering Yala and Bundala National Parks with dramatic coastal lagoons.', highlights: ['Yala National Park', 'Bundala Wetland', 'Ridiyagama Safari Park'], nature: 'Yala & Bundala Sanctuaries', bestFor: 'Leopard Safaris & Birding' },
  { id: 'd-jaffna', name: 'Jaffna', province: 'Northern', lat: 9.6615, lng: 80.0255, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nallur_Kandaswamy_Temple_-_Jaffna.jpg?width=1000', intro: 'The vibrant cultural capital of northern Sri Lanka with Hindu temples, coral islands, and palmyrah groves.', highlights: ['Nallur Kandaswamy Kovil', 'Jaffna Fort', 'Delft Island', 'Casuarina Beach'], nature: 'Jaffna Lagoon & Islands', bestFor: 'Tamil Heritage & Islands' },
  { id: 'd-kilinochchi', name: 'Kilinochchi', province: 'Northern', lat: 9.3803, lng: 80.3770, img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', intro: 'An agricultural heartland in the north surrounding the vast Iranamadu Tank and open plains.', highlights: ['Iranamadu Tank', 'Elephant Pass', 'Chundikkulam Sanctuary'], nature: 'Chundikkulam Bird Sanctuary', bestFor: 'Quiet Plains & Birding' },
  { id: 'd-mannar', name: 'Mannar', province: 'Northern', lat: 8.9810, lng: 79.9044, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', intro: 'An arid coastal island linked by Adam’s Bridge sandbars, ancient baobab trees, and migrating flamingos.', highlights: ['Adam’s Bridge', 'Mannar Fort', 'Baobab Tree', 'Vankalai Sanctuary'], nature: 'Vankalai Wetlands', bestFor: 'Flamingos & Remote Coast' },
  { id: 'd-mullaitivu', name: 'Mullaitivu', province: 'Northern', lat: 9.2671, lng: 80.8142, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', intro: 'Unspoilt northeastern coastline bordered by tranquil lagoons and dense tropical forests.', highlights: ['Nanthikadal Lagoon', 'Nayaru Lagoon', 'Kokkilai Sanctuary'], nature: 'Kokkilai Bird Sanctuary', bestFor: 'Pristine Beaches' },
  { id: 'd-vavuniya', name: 'Vavuniya', province: 'Northern', lat: 8.7542, lng: 80.4982, img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', intro: 'Gateway to the northern peninsula with serene ancient tanks and historic village landscapes.', highlights: ['Vavuniya Tank', 'Kandasamy Kovil', 'Madukanda Viharaya'], nature: 'Rural Reservoir Wetlands', bestFor: 'Gateway & History' },
  { id: 'd-batticaloa', name: 'Batticaloa', province: 'Eastern', lat: 7.7310, lng: 81.6747, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', intro: 'Famous for its singing fish lagoon, Dutch fort, and pristine golden beaches at Pasikudah.', highlights: ['Batticaloa Lagoon', 'Pasikudah Beach', 'Kallady Bridge'], nature: 'Eastern Coastal Lagoons', bestFor: 'Calm Bays & Culture' },
  { id: 'd-ampara', name: 'Ampara', province: 'Eastern', lat: 7.2975, lng: 81.6747, img: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=900&q=80', intro: 'World-class surf breaks in Arugam Bay alongside wild boat safaris at Gal Oya National Park.', highlights: ['Arugam Bay', 'Kumana National Park', 'Gal Oya Lake'], nature: 'Gal Oya & Kumana', bestFor: 'Surfing & Wild Safaris' },
  { id: 'd-trincomalee', name: 'Trincomalee', province: 'Eastern', lat: 8.5874, lng: 81.2152, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', intro: 'One of the world’s finest natural harbours, offering snorkeling at Pigeon Island and whale watching.', highlights: ['Nilaveli Beach', 'Pigeon Island', 'Koneswaram Temple', 'Fort Frederick'], nature: 'Pigeon Island Marine Park', bestFor: 'Snorkeling & Beaches' },
  { id: 'd-kurunegala', name: 'Kurunegala', province: 'North Western', lat: 7.4818, lng: 80.3609, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yapahuwa_Fortress,_Sri_Lanka.JPG?width=1000', intro: 'Encircled by giant rock outcrops including Elephant Rock (Ethagala) and ancient royal capitals.', highlights: ['Ethagala Rock', 'Yapahuwa Rock Fortress', 'Panduwasnuwara'], nature: 'Rambadagalla & Tanks', bestFor: 'Rock Fortresses & History' },
  { id: 'd-puttalam', name: 'Puttalam', province: 'North Western', lat: 8.0408, lng: 79.8394, img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=80', intro: 'Home to Kalpitiya kitesurfing lagoons, dolphin watching, and Wilpattu’s wild western border.', highlights: ['Kalpitiya Lagoon', 'Bar Reef', 'Wilpattu West Entrance'], nature: 'Kalpitiya Marine Sanctuary', bestFor: 'Kitesurfing & Dolphins' },
  { id: 'd-anuradhapura', name: 'Anuradhapura', province: 'North Central', lat: 8.3114, lng: 80.4037, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ruwanwelisaya_Stupa_Eve.JPG?width=1000', intro: 'Ancient sacred capital boasting towering brick stupas, monastic ruins, and the sacred Sri Maha Bodhi.', highlights: ['Ruwanwelisaya', 'Sri Maha Bodhi', 'Mihintale', 'Wilpattu National Park'], nature: 'Ancient Wewa Reservoirs', bestFor: 'Ancient Wonders' },
  { id: 'd-polonnaruwa', name: 'Polonnaruwa', province: 'North Central', lat: 7.9403, lng: 81.0188, img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=80', intro: 'Medieval UNESCO royal city bordered by the great Parakrama Samudra and Minneriya elephant gatherings.', highlights: ['Gal Vihara', 'Parakrama Samudra', 'Minneriya National Park'], nature: 'Minneriya & Kaudulla', bestFor: 'Heritage & Elephants' },
  { id: 'd-badulla', name: 'Badulla', province: 'Uva', lat: 6.9934, lng: 81.0550, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nine_Arches_Bridge_in_Ella.jpg?width=1000', intro: 'Dramatic mountain scenery featuring Ella, the Nine Arch Bridge, Little Adam’s Peak, and Dunhinda Falls.', highlights: ['Nine Arch Bridge', 'Ella Rock', 'Dunhinda Falls', 'Diyaluma Falls'], nature: 'Namunukula Cloud Forest', bestFor: 'Scenic Trains & Hiking' },
  { id: 'd-monaragala', name: 'Monaragala', province: 'Uva', lat: 6.8728, lng: 81.3507, img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=80', intro: 'Wild eastern gateway offering tranquil Buddhist monoliths, Gal Oya borders, and Kataragama.', highlights: ['Buduruwagala Statues', 'Kataragama', 'Maligawila'], nature: 'Yala Block 4 & 5 Border', bestFor: 'Off-the-Beaten Path' },
  { id: 'd-ratnapura', name: 'Ratnapura', province: 'Sabaragamuwa', lat: 6.7056, lng: 80.3847, img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80', intro: 'The City of Gems, gateway to Sinharaja Rainforest, Sri Pada (Adam’s Peak), and Udawalawe.', highlights: ['Sinharaja Forest Reserve', 'Udawalawe National Park', 'Bopath Ella Falls'], nature: 'Sinharaja UNESCO Rainforest', bestFor: 'Rainforests & Waterfalls' },
  { id: 'd-kegalle', name: 'Kegalle', province: 'Sabaragamuwa', lat: 7.2513, lng: 80.3464, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bathalegala_Kegalla.jpg?width=1000', intro: 'Verdant foothills dotted with spice gardens, rubber estates, and scenic mountain peaks like Bible Rock.', highlights: ['Bathalegala (Bible Rock)', 'Alagalla Mountain', 'Saradiel Village'], nature: 'Foothill Rainforests', bestFor: 'Hiking & Eco-Stays' }
];

const RAINFORESTS = [
  { id: 'rf-sinharaja', name: 'Sinharaja Forest Reserve', district: 'Ratnapura / Galle / Matara', lat: 6.4053, lng: 80.4203, tag: 'UNESCO World Heritage', img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80', desc: 'Sri Lanka’s last viable primary tropical lowland rainforest. Home to over 60% endemic trees and iconic mixed-species bird flocks including the Sri Lanka Blue Magpie.' },
  { id: 'rf-knuckles', name: 'Knuckles Mountain Range', district: 'Matale / Kandy', lat: 7.4500, lng: 80.7833, tag: 'UNESCO Natural Site', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', desc: 'A rugged wilderness of 34 peaks, pygmy cloud forests, terraced rice valleys, and dramatic waterfalls ideal for multi-day trekking.' },
  { id: 'rf-horton', name: 'Horton Plains National Park', district: 'Nuwara Eliya', lat: 6.8096, lng: 80.8020, tag: 'Cloud Forest Plateau', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Horton_Plains_-_World%27s_end.jpg?width=1000', desc: 'Soaring over 2,000 meters above sea level, featuring the sheer 870m precipice of World’s End, Baker’s Falls, and roaming Sambar deer.' },
  { id: 'rf-kanneliya', name: 'Kanneliya Forest Reserve', district: 'Galle', lat: 6.2356, lng: 80.3408, tag: 'Biosphere Reserve', img: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80', desc: 'Part of the KDN complex featuring emerald streams, natural bathing pools, giant ferns, and serene guided forest trails.' },
  { id: 'rf-peak', name: 'Peak Wilderness Sanctuary', district: 'Ratnapura / Nuwara Eliya', lat: 6.8096, lng: 80.4994, tag: 'Sacred Montane Forest', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80', desc: 'Surrounding Sri Pada (Adam’s Peak), this critical watershed protects montane flora, endemic amphibians, and rare leopards.' },
  { id: 'rf-udawatte', name: 'Udawattakele Forest Reserve', district: 'Kandy', lat: 7.2989, lng: 80.6425, tag: 'Royal Forest Sanctuary', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80', desc: 'A peaceful historic forest right behind Kandy’s Temple of the Tooth, rich in lianas, macaques, and over 80 bird species.' }
];

const PARKS = [
  { id: 'pk-yala', name: 'Yala National Park', lat: 6.3725, lng: 81.5169, district: 'Hambantota / Monaragala', wildlife: 'Sri Lankan Leopard, Sloth Bear, Elephants, Crocodiles', img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=80' },
  { id: 'pk-wilpattu', name: 'Wilpattu National Park', lat: 8.4596, lng: 80.0258, district: 'Anuradhapura / Puttalam', wildlife: 'Leopard, Sloth Bear, Natural Willu Lakes, Barking Deer', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80' },
  { id: 'pk-udawalawe', name: 'Udawalawe National Park', lat: 6.4746, lng: 80.8987, district: 'Ratnapura / Monaragala', wildlife: 'Large Elephant Herds, Water Buffalo, Eagles, Jackals', img: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80' },
  { id: 'pk-minneriya', name: 'Minneriya National Park', lat: 8.0342, lng: 80.8992, district: 'Polonnaruwa', wildlife: 'The Great Elephant Gathering, Pelicans, Sambar Deer', img: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=900&q=80' },
  { id: 'pk-bundala', name: 'Bundala National Park', lat: 6.1972, lng: 81.2094, district: 'Hambantota', wildlife: 'Greater Flamingos, Migratory Waterbirds, Wetlands', img: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=900&q=80' },
  { id: 'pk-galoya', name: 'Gal Oya National Park', lat: 7.2028, lng: 81.4667, district: 'Ampara / Monaragala', wildlife: 'Swimming Elephants, Boat Safaris, Rare Birds', img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Senanayake_Samudraya_(Gal_Oya).jpg?width=1000' }
];

const WILDLIFE = [
  { name: 'Sri Lankan Elephant', sci: 'Elephas maximus maximus', cat: 'Mammal', status: 'Endangered', where: 'Udawalawe, Minneriya, Yala', img: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=700&q=80' },
  { name: 'Sri Lankan Leopard', sci: 'Panthera pardus kotiya', cat: 'Mammal', status: 'Vulnerable (Endemic)', where: 'Yala, Wilpattu, Horton Plains', img: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=700&q=80' },
  { name: 'Sri Lankan Sloth Bear', sci: 'Melursus ursinus inornatus', cat: 'Mammal', status: 'Vulnerable (Endemic)', where: 'Yala, Wilpattu, Wasgamuwa', img: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=700&q=80' },
  { name: 'Spotted Deer (Chital)', sci: 'Axis axis ceylonensis', cat: 'Mammal', status: 'Least Concern', where: 'Yala, Wilpattu, Trincomalee', img: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=700&q=80' },
  { name: 'Sri Lanka Blue Magpie', sci: 'Urocissa ornata', cat: 'Bird', status: 'Vulnerable (Endemic)', where: 'Sinharaja, Kanneliya', img: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=700&q=80' },
  { name: 'Sri Lankan Junglefowl', sci: 'Gallus lafayettii', cat: 'Bird', status: 'National Bird (Endemic)', where: 'Yala, Sinharaja, Kitulgala', img: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=700&q=80' },
  { name: 'Blue Whale', sci: 'Balaenoptera musculus', cat: 'Marine & Reptile', status: 'Endangered', where: 'Mirissa, Trincomalee', img: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=700&q=80' },
  { name: 'Green Sea Turtle', sci: 'Chelonia mydas', cat: 'Marine & Reptile', status: 'Endangered', where: 'Rekawa, Kosgoda, Pigeon Island', img: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=700&q=80' }
];

const ALL_PLACES = [
  ...DISTRICTS.map(d => ({ id: d.id, name: d.name + ' District', shortName: d.name, type: 'district', lat: d.lat, lng: d.lng, desc: d.intro })),
  ...RAINFORESTS.map(r => ({ id: r.id, name: r.name, shortName: r.name, type: 'rainforest', lat: r.lat, lng: r.lng, desc: r.desc })),
  ...PARKS.map(p => ({ id: p.id, name: p.name, shortName: p.name, type: 'park', lat: p.lat, lng: p.lng, desc: p.wildlife }))
];

const FALLBACK_IMG = 'https://placehold.co/800x500/1B4332/FAF9F6?text=Explore+Sri+Lanka';

function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  const bg = type === 'error' ? 'bg-red-700' : type === 'success' ? 'bg-forest-800' : 'bg-ocean-800';
  el.className = `${bg} text-white text-sm px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 max-w-sm transition-all duration-300`;
  el.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-triangle-exclamation' : 'fa-circle-check'}"></i><span>${msg}</span>`;
  container.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 350); }, 3800);
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getTripPlan() {
  try { return JSON.parse(localStorage.getItem('explore_sl_trip') || '[]'); } catch { return []; }
}

function updateNavTripCount() {
  const el = document.getElementById('nav-trip-count');
  if (el) el.textContent = getTripPlan().length;
}

function addToTrip(place) {
  const plan = getTripPlan();
  if (plan.some(p => p.id === place.id)) {
    showToast(`${place.name} is already in your itinerary.`);
    return;
  }
  plan.push({ id: place.id, name: place.name, type: place.type || 'destination', lat: place.lat, lng: place.lng });
  try { localStorage.setItem('explore_sl_trip', JSON.stringify(plan)); } catch {}
  updateNavTripCount();
  showToast(`Added ${place.name} to your Trip Planner!`, 'success');
}

function initSharedHeader() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }
  updateNavTripCount();
}


function initAnimations() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('main section, main article, main .rounded-2xl');
  if (!targets.length) return;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach((el, idx) => {
    if (el.id === 'sri-lanka-map' || el.closest('#sri-lanka-map')) return;
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min((idx % 4) * 60, 180)}ms`;
    observer.observe(el);
  });

  // Also observe dynamically rendered cards (districts, parks, rainforests, wildlife)
  const mut = new MutationObserver((mutations) => {
    mutations.forEach(m => {
      m.addedNodes.forEach(node => {
        if (node.nodeType !== 1) return;
        const els = node.matches && node.matches('article, .rounded-2xl') ? [node] : [];
        els.forEach(el => {
          el.classList.add('reveal');
          requestAnimationFrame(() => observer.observe(el));
        });
      });
    });
  });
  const mainEl = document.querySelector('main');
  if (mainEl) mut.observe(mainEl, { childList: true, subtree: true });
}

window.addEventListener('DOMContentLoaded', () => { initSharedHeader(); initAnimations(); });
