console.log('Variant: Replacing background image for #lp-pom-box-417');

// Target the element by ID
const targetElement = document.querySelector('#lp-pom-box-417');
if (targetElement) {
  console.log('Found element #lp-pom-box-417', targetElement);
  
  // Replace only the background-image property, keeping all other styles intact
  targetElement.style.backgroundImage = 'url("https://i.ibb.co/F4HwgQbW/Chat-GPT-Image-Oct-16-2025-05-27-51-PM.png")';
  
  console.log('Background image updated successfully');
  
  // Emit variant rendered event
  window.CFQ = window.CFQ || [];
  window.CFQ.push({ emit: 'variantRendered' });
} else {
  console.error('Element #lp-pom-box-417 not found on page');
}

// Target the image container by ID and replace its child image src
console.log('Variant: Replacing image src for child of #lp-pom-image-120');

const imageContainer = document.querySelector('#lp-pom-image-120');
if (imageContainer) {
  console.log('Found element #lp-pom-image-120', imageContainer);
  
  // Find the img element within the container
  const imgElement = imageContainer.querySelector('img');
  if (imgElement) {
    console.log('Found img element within #lp-pom-image-120', imgElement);
    
    const newImageUrl = 'https://i.ibb.co/F4HwgQbW/Chat-GPT-Image-Oct-16-2025-05-27-51-PM.png';
    
    // Replace the src attribute
    imgElement.src = newImageUrl;
    
    // Remove srcset attribute if it exists
    if (imgElement.hasAttribute('srcset')) {
      imgElement.removeAttribute('srcset');
      console.log('Removed srcset attribute');
    }
    
    // Replace all data-src-* attributes
    const attributes = imgElement.attributes;
    for (let i = 0; i < attributes.length; i++) {
      const attrName = attributes[i].name;
      if (attrName.startsWith('data-src')) {
        imgElement.setAttribute(attrName, newImageUrl);
        console.log(`Updated ${attrName} attribute`);
      }
    }
    
    // Add CSS properties to the image
    imgElement.style.width = '100%';
    imgElement.style.height = 'auto';
    imgElement.style.marginTop = '-50px';
    console.log('Applied custom CSS styles to image');
    
    console.log('Image src and all data-src attributes updated successfully');
  } else {
    console.error('No img element found within #lp-pom-image-120');
  }
} else {
  console.error('Element #lp-pom-image-120 not found on page');
}