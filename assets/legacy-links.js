// Preserve older shared homepage fragment URLs following the migration to separate pages.
const redirects={legislation:"legislation.html",impact:"assessment.html#impact",retirees:"retirees.html#retirees",issues:"issues.html#issues","live-monitor":"monitor.html#live-monitor",watch:"sources.html#watch",sources:"sources.html#sources"};
const fragment=location.hash.slice(1);
if(Object.hasOwn(redirects,fragment)) location.replace(redirects[fragment]);
