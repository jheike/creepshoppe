// Edit this list to change your events. Dates are YYYY-MM-DD.
// SAMPLE events. Replace with your real ones.
const EVENTS = [
  { date: "2027-01-22", time: "8 PM to midnight", title: "Midnight Opening",    place: "[Venue and city]", text: "Sample event: after-dark shopping by candlelight." },
  { date: "2027-02-13", time: "6 to 9 PM",        title: "Tarot Reading Night", place: "[Venue and city]", text: "Sample event: short readings with a guest reader." },
  { date: "2027-03-20", time: "11 AM to 5 PM",    title: "Oddities Market",     place: "[Venue and city]", text: "Sample event: a table of dolls, skulls and curios." }
];

// Events move to "Past Gatherings" on their own once the date has gone by.
(function () {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const when = e => new Date(e.date + "T00:00:00");
  const card = e => `<article class="event">
    <time datetime="${e.date}"><span>${when(e).toLocaleDateString("en-US", { month: "short" })}</span><strong>${when(e).getDate()}</strong><span>${when(e).getFullYear()}</span></time>
    <div><h3>${e.title}</h3><p class="price">${e.time} · ${e.place}</p><p>${e.text}</p></div></article>`;
  const sorted = [...EVENTS].sort((a, b) => when(a) - when(b));
  document.getElementById("upcoming").innerHTML = sorted.filter(e => when(e) >= today).map(card).join("") || "<p>No gatherings are planned yet. Check back soon.</p>";
  document.getElementById("past").innerHTML = sorted.filter(e => when(e) < today).reverse().map(card).join("") || "<p>None yet.</p>";
})();
