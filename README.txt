YUCATÁN TO CHIAPAS: OFF THE BEATEN PATH
An offline-friendly map guide (50 places, photos, filters, search, favourites, location).

HOW TO USE IT
1. On a computer: open index.html in Chrome, Edge or Firefox. Everything works except
   saving map areas for offline use and (in some browsers) the location button.
2. On a phone (recommended): put this whole folder on any free web host, for example
   Netlify Drop (drag the folder onto app.netlify.com/drop) or GitHub Pages. Open the
   address on the phone while you have wifi, then "Add to Home Screen". After that the
   guide works with no signal, and your location button works too.
3. Before leaving: open Info > "Using it without internet" and save the regions you will visit.

WHAT WORKS WITHOUT INTERNET
 - all places, texts, photos, filters, search and favourites
 - a simplified map (coasts, borders, rivers, main roads, towns)
 - your GPS position and the distance and direction to each place
 - detailed street map only for areas you saved or browsed before
 - "Directions" buttons open Google/Apple/OpenStreetMap and need internet

EDITING
 - Places and texts: js/data.js   - Map tiles provider and limits: js/config.js
 - Photos: img/NN.webp (full) and img/t/NN.webp (144 px bubble)
 After changing files, change VERSION in sw.js so phones fetch the update.

CREDITS
 Map data © OpenStreetMap contributors (online map). Offline map: Natural Earth (public domain). Leaflet.
 The default OpenStreetMap tile server is meant for light use. For heavy use, set another provider in js/config.js.
