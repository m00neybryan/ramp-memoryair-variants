// Find the H1 headline "Time is money. Save both." in the hero section
const h1 = document.querySelector('#hero-section h1.headline-xl.text-primaryReverse');

if (h1) {
  // Replace the text content while keeping all CSS properties intact
  h1.textContent = 'Stop Overspending. Start Saving.';
  
  // Set font size to 62px on desktop (viewport >= 1024px)
  if (window.innerWidth >= 1024) {
    h1.style.fontSize = '62px';
  }
  
  // Emit success event after applying the change
  window.CFQ = window.CFQ || [];
  window.CFQ.push({ emit: 'variantRendered' });
  console.log('Headline updated successfully');
} else {
  // Log error if element not found
  console.error('H1 headline not found in hero section');
}