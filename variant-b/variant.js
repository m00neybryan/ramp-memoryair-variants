// How It Works Section - 3 steps below the hero
// Responsive layout: vertical on mobile, horizontal on desktop

console.log('Initializing How It Works section');

// Step card component
function StepCard({ number, title, description }) {
  return (
    <div className="cf:flex cf:flex-col cf:items-center cf:text-center cf:gap-4">
      {/* Numbered badge */}
      <div className="cf:flex cf:items-center cf:justify-center cf:w-14 cf:h-14 cf:rounded-full cf:bg-[#f6fab2] cf:text-primary cf:font-bold cf:text-2xl cf:flex-shrink-0">
        {number}
      </div>
      
      {/* Title */}
      <h3 className="cf:text-lg cf:font-semibold cf:text-primary cf:leading-tight">
        {title}
      </h3>
      
      {/* Description */}
      <p className="cf:text-base cf:text-hushed cf:leading-relaxed">
        {description}
      </p>
    </div>
  );
}

// How It Works container
function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Connect Your Accounts',
      description: 'Integrate Ramp with your existing financial systems and accounting tools in minutes.'
    },
    {
      number: '2',
      title: 'Set Your Policies',
      description: 'Define spending rules, approval workflows, and controls tailored to your needs.'
    },
    {
      number: '3',
      title: 'Start Saving',
      description: 'Automate your finances and watch your team save time and money immediately.'
    }
  ];

  return (
    <section className="cf:bg-white cf:py-12 cf:px-4 cf:md:py-16 cf:md:px-8 cf:lg:py-24 cf:lg:px-12 cf:xl:px-16">
      <div className="cf:mx-auto cf:w-full cf:max-w-screen-2xl">
        {/* Section header */}
        <div className="cf:mb-12 cf:text-center cf:md:mb-16">
          <h2 className="cf:text-3xl cf:md:text-4xl cf:font-bold cf:text-primary cf:mb-3 cf:leading-tight">
            How It Works
          </h2>
          <p className="cf:text-base cf:md:text-lg cf:text-hushed cf:max-w-2xl cf:mx-auto">
            Get up and running with Ramp in three simple steps
          </p>
        </div>

        {/* Steps grid - vertical on mobile, horizontal on desktop */}
        <div className="cf:flex cf:flex-col cf:gap-10 cf:lg:flex-row cf:lg:gap-8">
          {steps.map((step) => (
            <div key={step.number} className="cf:flex-1">
              <StepCard 
                number={step.number} 
                title={step.title} 
                description={step.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Insert the section after the hero
const heroSection = document.querySelector('#hero-section');
if (heroSection) {
  // Create container for the new section
  const newSection = document.createElement('div');
  newSection.id = 'how-it-works-section';
  
  // Insert after hero section (before the next sibling or at the end)
  const nextElement = heroSection.nextElementSibling;
  if (nextElement) {
    nextElement.parentNode.insertBefore(newSection, nextElement);
  } else {
    heroSection.parentNode.appendChild(newSection);
  }
  
  // Render the How It Works component
  newSection.append(<HowItWorks />);
  
  console.log('How It Works section added successfully');
  
  // Emit success event
  window.CFQ = window.CFQ || [];
  window.CFQ.push({ emit: 'variantRendered' });
} else {
  console.error('Hero section not found - cannot insert How It Works');
}