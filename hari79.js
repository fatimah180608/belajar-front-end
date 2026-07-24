// Console methods
console.log("Info");
console.warn("Peringatan");
console.error("Error");
console.table([{nama:"A"},{nama:"B"}]);
console.group("Group");
console.log("Dalam group");
console.groupEnd();

// Performance
console.time("proses");
// ... kode yang diukur ...
console.timeEnd("proses");

// Browser DevTools
// - Breakpoints di Sources tab
// - Network tab untuk API calls
// - Elements tab untuk DOM
// - Performance tab untuk profiling
// - Lighthouse untuk audit