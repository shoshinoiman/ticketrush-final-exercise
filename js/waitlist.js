// רשימת המתנה להופעה שאזלה
function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  if (!valid || list.includes(clean)) return list.slice();
  return list.concat(clean);
}

if (typeof module !== 'undefined') {
  module.exports = { joinWaitlist };
}
