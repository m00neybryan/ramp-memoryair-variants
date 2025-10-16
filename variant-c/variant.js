console.log('Integration Showcase Variant - Loading');

// Integration Showcase Section Component
function IntegrationShowcase() {
  return (
    <section 
      id="integration-showcase-section" 
      className="cf:py-16 cf:md:py-20 cf:lg:py-24 cf:px-4 cf:md:px-8 cf:lg:px-12 cf:xl:px-16 cf:bg-white"
    >
      <div className="cf:mx-auto cf:w-full cf:max-w-screen-2xl">
        {/* Heading and Subheading */}
        <div className="cf:mb-12 cf:md:mb-16 cf:text-center">
          <h2 className="cf:text-3xl cf:md:text-4xl cf:lg:text-5xl cf:font-normal cf:text-[oklch(0.1465_0.0057_69.2)] cf:mb-4 cf:leading-tight cf:tracking-tight">
            Works with the tools you already use
          </h2>
          <p className="cf:text-base cf:md:text-lg cf:text-[oklch(0.1465_0.0057_69.2_/_0.6)] cf:max-w-2xl cf:mx-auto">
            Seamlessly connect your existing workflow
          </p>
        </div>

        {/* Logo Grid - 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="cf:grid cf:grid-cols-1 cf:md:grid-cols-2 cf:lg:grid-cols-3 cf:gap-6 cf:md:gap-8 cf:mb-12">
          <LogoCard 
            name="QuickBooks" 
            logoUrl="https://i.ibb.co/RTTyYwjv/image-removebg-preview.png"
            maxHeight="none"
          />
          <LogoCard 
            name="NetSuite" 
            logoUrl="https://upload.wikimedia.org/wikipedia/commons/1/17/2024_NetSuite_logo.png"
            height={58}
          />
          <LogoCard 
            name="Xero" 
            logoUrl="https://i.ibb.co/wNkzGnrM/icons8-xero-96.png"
          />
          <LogoCard 
            name="Slack" 
            logoUrl="https://www.logo.wine/a/logo/Slack_Technologies/Slack_Technologies-Black-Logo.wine.svg"
          />
          <LogoCard 
            name="Salesforce" 
            logoUrl="https://i.ibb.co/wZwRX8yj/download-removebg-preview.png"
          />
          <LogoCard 
            name="Google Workspace" 
            logoUrl="https://hiviewsolutions.com/wp-content/uploads/2024/08/HiView-Solutions-Google-Workspace-Reseller.-Google-Workspace-Logo-Gray-Full-resolution-3320-x-512-1024x131.png"
          />
        </div>

        {/* CTA Button */}
        <div className="cf:flex cf:justify-center">
          <a 
            href="/integrations" 
            className="cf:relative cf:inline-flex cf:justify-center cf:items-center cf:text-center cf:rounded-md cf:transition cf:ease-in-out cf:duration-300 cf:disabled:cursor-not-allowed cf:text-nowrap cf:bg-[oklch(0.9199_0.2009_113.99)] cf:hover:bg-[oklch(0.95_0.2009_113.99)] cf:text-[oklch(0.1465_0.0057_69.2)] cf:px-6 cf:py-3 cf:text-sm cf:md:text-base cf:font-medium cf:leading-tight"
          >
            See All Integrations
          </a>
        </div>
      </div>
    </section>
  );
}

// Logo Card Component with grayscale to color hover effect
function LogoCard({ name, logoUrl, height, maxHeight }) {
  const imageStyle = {};
  if (height) imageStyle.height = `${height}px`;
  if (maxHeight) imageStyle.maxHeight = maxHeight;
  
  return (
    <div className="cf:group cf:flex cf:items-center cf:justify-center cf:p-8 cf:rounded-xl cf:bg-[oklch(0.97_0_0)] cf:hover:bg-[oklch(0.95_0_0)] cf:transition-all cf:duration-300 cf:cursor-pointer cf:border cf:border-transparent cf:hover:border-[oklch(0.85_0_0)]">
      <div className="cf:w-full cf:h-24 cf:flex cf:items-center cf:justify-center cf:text-center cf:filter cf:grayscale cf:opacity-60 cf:group-hover:grayscale-0 cf:group-hover:opacity-100 cf:transition-all cf:duration-300">
        {logoUrl ? (
          <img 
            src={logoUrl} 
            alt={`${name} logo`}
            className="cf:max-w-full cf:max-h-full cf:object-contain"
            style={imageStyle}
          />
        ) : (
          <span className="cf:text-xl cf:md:text-2xl cf:font-semibold cf:text-[oklch(0.3_0_0)] cf:group-hover:text-[oklch(0.45_0.15_250)]">
            {name}
          </span>
        )}
      </div>
    </div>
  );
}

// Wait for hero section and insert the new section after it
function insertIntegrationShowcase() {
  const heroSection = document.querySelector('#hero-section');
  
  if (!heroSection) {
    console.error('Hero section not found');
    return false;
  }

  try {
    // Create the integration showcase section
    const showcaseSection = <IntegrationShowcase />;
    
    // Insert after the hero section
    heroSection.after(showcaseSection);
    
    console.log('✅ Integration Showcase section inserted successfully');
    return true;
  } catch (error) {
    console.error('❌ Error inserting Integration Showcase section:', error);
    return false;
  }
}

// Execute insertion
const success = insertIntegrationShowcase();

if (success) {
  // Emit success event
  window.CFQ = window.CFQ || [];
  window.CFQ.push({ emit: 'variantRendered' });
} else {
  console.error('Failed to insert Integration Showcase section');
}