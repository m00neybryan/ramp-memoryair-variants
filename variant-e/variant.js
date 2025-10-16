console.log('Modifying element heights for #lp-pom-box-415 and #lp-pom-block-414');

// Wait for elements to be available
function waitForElements() {
  const box415 = document.querySelector('#lp-pom-box-415');
  const block414 = document.querySelector('#lp-pom-block-414');
  
  return box415 && block414;
}

// Apply the changes
function applyChanges() {
  const box415 = document.querySelector('#lp-pom-box-415');
  const block414 = document.querySelector('#lp-pom-block-414');
  
  if (box415 && block414) {
    // Set height directly via style attribute
    box415.style.height = '970px';
    block414.style.height = '1066px';
    
    // Update height of lp-pom-root by adding 224px
    const rootElement = document.querySelector('#lp-pom-root');
    if (rootElement) {
      const currentHeight = window.getComputedStyle(rootElement).height;
      const currentHeightValue = parseFloat(currentHeight) || 0;
      const newHeightValue = currentHeightValue + 224;
      rootElement.style.height = newHeightValue + 'px';
      console.log(`Updated #lp-pom-root height from ${currentHeightValue}px to ${newHeightValue}px`);
    }
    
    // Update height of lp-pom-block-393 by adding 224px
    const block393 = document.querySelector('#lp-pom-block-393');
    if (block393) {
      const currentHeight = window.getComputedStyle(block393).height;
      const currentHeightValue = parseFloat(currentHeight) || 0;
      const newHeightValue = currentHeightValue + 224;
      block393.style.height = newHeightValue + 'px';
      console.log(`Updated #lp-pom-block-393 height from ${currentHeightValue}px to ${newHeightValue}px`);
    }
    
    // Update top position of lp-pom-box-237
    const box237 = document.querySelector('#lp-pom-box-237');
    if (box237) {
      const currentTop = window.getComputedStyle(box237).top;
      const currentTopValue = parseFloat(currentTop) || 0;
      const newTopValue = currentTopValue + 224;
      box237.style.top = newTopValue + 'px';
      console.log(`Updated #lp-pom-box-237 top from ${currentTopValue}px to ${newTopValue}px`);
    }
    
    // Update top position of lp-pom-text-238
    const text238 = document.querySelector('#lp-pom-text-238');
    if (text238) {
      const currentTop = window.getComputedStyle(text238).top;
      const currentTopValue = parseFloat(currentTop) || 0;
      const newTopValue = currentTopValue + 224;
      text238.style.top = newTopValue + 'px';
      console.log(`Updated #lp-pom-text-238 top from ${currentTopValue}px to ${newTopValue}px`);
    }
    
    // Update top position of lp-pom-text-207
    const text207 = document.querySelector('#lp-pom-text-207');
    if (text207) {
      const currentTop = window.getComputedStyle(text207).top;
      const currentTopValue = parseFloat(currentTop) || 0;
      const newTopValue = currentTopValue + 224;
      text207.style.top = newTopValue + 'px';
      console.log(`Updated #lp-pom-text-207 top from ${currentTopValue}px to ${newTopValue}px`);
    }
    
    // Update top position of additional elements
    const elementsToUpdate = [
      'lp-pom-image-212',
      'lp-pom-text-213',
      'lp-pom-text-215',
      'lp-pom-text-225',
      'lp-pom-image-222',
      'lp-pom-text-226',
      'lp-pom-image-231',
      'lp-pom-text-232',
      'lp-pom-text-233',
      'lp-pom-text-235',
      'lp-pom-text-236',
      'lp-pom-image-234',
      'lp-pom-button-282',
      'lp-pom-text-35',
      'lp-pom-box-265',
      'lp-pom-image-279',
      'lp-pom-text-280',
      'lp-pom-text-275',
      'lp-pom-image-274',
      'lp-pom-text-273',
      'lp-pom-image-277',
      'lp-pom-text-278',
      'lp-pom-button-281',
      'lp-pom-box-270',
      'lp-pom-box-268',
      'lp-pom-text-284',
      'lp-pom-image-288',
      'lp-pom-image-292',
      'lp-pom-image-296',
      'lp-pom-image-297',
      'lp-pom-image-302',
      'lp-pom-image-303',
      'lp-pom-image-308',
      'lp-pom-image-309',
      'lp-pom-image-316',
      'lp-pom-image-317',
      'lp-pom-text-321',
      'lp-pom-box-328',
      'lp-pom-box-332',
      'lp-pom-box-340',
      'lp-pom-box-348',
      'lp-pom-box-352',
      'lp-pom-box-356',
      'lp-pom-button-362',
      'lp-pom-text-364',
      'lp-pom-box-367',
      'lp-pom-box-374',
      'lp-pom-box-381',
      'lp-pom-box-388',
      'lp-pom-button-392',
      'lp-pom-text-397',
      'lp-pom-button-399',
      'lp-pom-text-398',
      'lp-pom-image-403',
      'lp-pom-image-404',
      'lp-pom-image-407',
      'lp-pom-text-411',
      'lp-pom-text-412'
    ];
    
    elementsToUpdate.forEach(id => {
      const element = document.querySelector(`#${id}`);
      if (element) {
        const currentTop = window.getComputedStyle(element).top;
        const currentTopValue = parseFloat(currentTop) || 0;
        const newTopValue = currentTopValue + 224;
        element.style.top = newTopValue + 'px';
        console.log(`Updated #${id} top from ${currentTopValue}px to ${newTopValue}px`);
      }
    });
    
    // Create and append new div inside #lp-pom-box-415
    const newDiv = document.createElement('div');
    newDiv.id = 'cf-custom-div';
    newDiv.style.height = '250px';
    newDiv.style.width = '100%';
    newDiv.style.position = 'absolute';
    newDiv.style.display = 'block';
    newDiv.style.top = '700px';
    
    // Add benefits section with icons
    newDiv.appendChild(<BenefitsSection />);
    
    box415.appendChild(newDiv);
    
    // Add mobile benefits section under lp-pom-block-194
    const block194 = document.querySelector('#lp-pom-block-194');
    if (block194) {
      const mobileBenefitsDiv = document.createElement('div');
      mobileBenefitsDiv.id = 'cf-mobile-benefits';
      mobileBenefitsDiv.style.width = '100%';
      mobileBenefitsDiv.style.position = 'relative';
      mobileBenefitsDiv.style.display = 'block';
      
      // Add vertical benefits section for mobile
      mobileBenefitsDiv.appendChild(<MobileBenefitsSection />);
      
      block194.appendChild(mobileBenefitsDiv);
      console.log('Added mobile benefits section under #lp-pom-block-194');
    }
    
    console.log('Successfully applied height modifications to elements');
    
    // Emit variantRendered event
    window.CFQ = window.CFQ || [];
    window.CFQ.push({ emit: 'variantRendered' });
  } else {
    console.error('Elements not found:', {
      box415: !!box415,
      block414: !!block414
    });
  }
}

// Check if elements are already available
if (waitForElements()) {
  applyChanges();
} else {
  // Use MutationObserver to wait for elements
  const observer = new MutationObserver(() => {
    if (waitForElements()) {
      observer.disconnect();
      applyChanges();
    }
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  // Timeout after 10 seconds
  setTimeout(() => {
    observer.disconnect();
    console.error('Timeout: Elements not found after 10 seconds');
  }, 10000);
}

// JSX Components
function BenefitsSection() {
  return (
    <div className="cf:flex cf:flex-wrap cf:justify-center cf:gap-8 cf:p-6 cf:h-full cf:items-start">
      <BenefitItem 
        icon="✓"
        title="226% Memory Improvement"
        description="In healthy adults"
      />
      <BenefitItem 
        icon="✓"
        title="Works While You Sleep"
        description="No effort required"
      />
      <BenefitItem 
        icon="✓"
        title="No Drugs, No Side Effects"
        description="All natural"
      />
    </div>
  );
}

function BenefitItem({ icon, title, description }) {
  return (
    <div className="cf:flex cf:flex-col cf:items-center cf:gap-3 cf:flex-1 cf:min-w-[200px] cf:max-w-[250px] cf:text-center">
      <div className="cf:flex-shrink-0 cf:w-12 cf:h-12 cf:rounded-full cf:bg-black cf:flex cf:items-center cf:justify-center cf:text-white cf:font-bold cf:text-2xl">
        {icon}
      </div>
      <h3 
        className="cf:text-black cf:m-0 cf:leading-tight"
        style={{
          fontSize: '28px',
          fontFamily: '"Bellota Text"',
          fontWeight: '400',
          textAlign: 'center',
          textUnderlinePosition: 'from-font',
          textDecorationSkipInk: 'none',
          textTransform: 'uppercase'
        }}
      >
        {title}
      </h3>
      <p 
        className="cf:text-black cf:m-0 cf:opacity-80"
        style={{
          fontSize: '18px',
          fontFamily: 'Roboto',
          fontWeight: '300',
          textAlign: 'center',
          textUnderlinePosition: 'from-font',
          textDecorationSkipInk: 'none'
        }}
      >
        {description}
      </p>
    </div>
  );
}

// Mobile Benefits Section with vertical layout
function MobileBenefitsSection() {
  return (
    <div className="cf:flex cf:flex-col cf:gap-6 cf:p-6 cf:w-full">
      <MobileBenefitItem 
        icon="✓"
        title="226% Memory Improvement"
        description="In healthy adults"
      />
      <MobileBenefitItem 
        icon="✓"
        title="Works While You Sleep"
        description="No effort required"
      />
      <MobileBenefitItem 
        icon="✓"
        title="No Drugs, No Side Effects"
        description="All natural"
      />
    </div>
  );
}

function MobileBenefitItem({ icon, title, description }) {
  return (
    <div className="cf:flex cf:flex-col cf:items-center cf:gap-3 cf:w-full cf:text-center">
      <div className="cf:flex-shrink-0 cf:w-12 cf:h-12 cf:rounded-full cf:bg-black cf:flex cf:items-center cf:justify-center cf:text-white cf:font-bold cf:text-2xl">
        {icon}
      </div>
      <h3 
        className="cf:text-black cf:m-0 cf:leading-tight"
        style={{
          fontSize: '28px',
          fontFamily: '"Bellota Text"',
          fontWeight: '400',
          textAlign: 'center',
          textUnderlinePosition: 'from-font',
          textDecorationSkipInk: 'none',
          textTransform: 'uppercase'
        }}
      >
        {title}
      </h3>
      <p 
        className="cf:text-black cf:m-0 cf:opacity-80"
        style={{
          fontSize: '18px',
          fontFamily: 'Roboto',
          fontWeight: '300',
          textAlign: 'center',
          textUnderlinePosition: 'from-font',
          textDecorationSkipInk: 'none'
        }}
      >
        {description}
      </p>
    </div>
  );
}