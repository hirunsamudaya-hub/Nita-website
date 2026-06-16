/**
 * NITA (Nilu IT Academy) - Core JavaScript Controller
 * Powers the interactive components of NITA's public landing page.
 */

// ============================================================================
// 1. Data Models
// ============================================================================

const COURSES_DATA = [
  {
    id: "nvq3",
    title: "NVQ Level 3 Information & Communication Technology",
    category: "NVQ Course",
    mode: "physical", // physical, online, hybrid
    modeLabel: "Physical Class",
    description: "Entry-level qualification covering basic computer operations, word processing, spreadsheets, presentations, and foundational internet operations. Essential for junior office and data entry roles.",
    duration: "6 Months",
    instructor: "Mr. Nilu Perera",
    icon: "monitor"
  },
  {
    id: "nvq4",
    title: "NVQ Level 4 ICT Technician",
    category: "NVQ Course",
    mode: "physical",
    modeLabel: "Physical Class",
    description: "In-depth training program covering operating system setups, client-server network installation, PC hardware troubleshooting, active database management, and technical customer help desk support.",
    duration: "1 Year",
    instructor: "Mr. Nilu Perera",
    icon: "cpu"
  },
  {
    id: "nvqteach",
    title: "NVQ Teaching Methodology (Pedagogy)",
    category: "NVQ Course",
    mode: "physical",
    modeLabel: "Physical Class",
    description: "Specialized vocational training course for individuals seeking to become certified technical trainers, teachers, and assessors in the Tertiary and Vocational education systems.",
    duration: "3 Months",
    instructor: "Mrs. Priyanthi Silva",
    icon: "award"
  },
  {
    id: "python",
    title: "Python Programming & Data Structures",
    category: "Professional",
    mode: "online",
    modeLabel: "Online Class",
    description: "Learn logical programming from absolute scratch using Python. Covers core syntax, conditions, arrays, file operations, algorithms, and basic Object-Oriented Programming (OOP) paradigms.",
    duration: "4 Months",
    instructor: "Mr. Amila Jayawardena",
    icon: "code"
  },
  {
    id: "webdev",
    title: "Full Stack Web Development",
    category: "Professional",
    mode: "hybrid",
    modeLabel: "Physical & Online",
    description: "Build interactive responsive web pages. Covers modern HTML5 semantic markup, fluid CSS grids, ES6 JavaScript fundamentals, REST APIs, databases, and deployment pipelines.",
    duration: "5 Months",
    instructor: "Mr. Amila Jayawardena",
    icon: "layout"
  },
  {
    id: "design",
    title: "Graphic Design & Brand Identity",
    category: "Professional",
    mode: "hybrid",
    modeLabel: "Physical & Online",
    description: "Master industry-standard creative tools including Adobe Photoshop, Illustrator, and Figma. Learn typography rules, grid alignment, layout systems, logo design, and marketing banners.",
    duration: "3 Months",
    instructor: "Miss Kaveesha Fernando",
    icon: "figma"
  },
  {
    id: "school69",
    title: "Grade 6-9 ICT Classes (Local Syllabus)",
    category: "School ICT",
    mode: "hybrid",
    modeLabel: "Physical & Online",
    description: "Dedicated curriculum alignments matching secondary school ICT syllabuses. Includes term-test preparation, workbook practices, and interactive hands-on lab exercises.",
    duration: "Ongoing",
    instructor: "Mrs. Priyanthi Silva",
    icon: "book"
  },
  {
    id: "schoolol",
    title: "O/L ICT Examination Prep Classes",
    category: "School ICT",
    mode: "hybrid",
    modeLabel: "Physical & Online",
    description: "Structured exam-oriented curriculum focusing on G.C.E. O/L syllabus. Includes past paper discussions, model paper walkthroughs, writing classes, and programming logic help.",
    duration: "1 Year",
    instructor: "Mrs. Priyanthi Silva",
    icon: "file-text"
  },
  {
    id: "schoolintl",
    title: "International School ICT (Edexcel & Cambridge)",
    category: "School ICT",
    mode: "online",
    modeLabel: "Online Class",
    description: "Specialized school tutoring aligned with Cambridge IGCSE and Pearson Edexcel ICT specifications. Covers digital literacy concepts, hardware, and HTML/Python coding labs.",
    duration: "Ongoing",
    instructor: "Mr. Amila Jayawardena",
    icon: "globe"
  }
];

const TESTIMONIALS_DATA = [
  {
    quote: "NITA provided a fantastic learning atmosphere. The practical labs at the Nilu IT Centre helped me clear my NVQ Level 4 exam easily, and now I am employed as an IT Executive!",
    name: "Dilshan Fernando",
    desc: "NVQ Level 4 Graduate - Now IT Executive"
  },
  {
    quote: "I joined the O/L ICT classes and Mrs. Priyanthi's lessons made programming so easy. I secured an 'A' grade in my exam and went on to select software engineering as my career path.",
    name: "Shalini Cooray",
    desc: "O/L ICT Student - Achieved 'A' Grade"
  },
  {
    quote: "The programming courses are highly practical. Mr. Amila's projects prepared me for real workplace assignments. Excellent physical facilities and very helpful instructors.",
    name: "Mahela Senanayake",
    desc: "Programming Student - Junior Web Developer"
  }
];

const PATHWAY_DATA = [
  {
    level: "NVQ Level 3",
    title: "ICT Assistant / Data Entry Operator",
    duration: "6 Months",
    prereq: "Prerequisite: Basic school education (Grade 9+)",
    desc: "The foundational certification establishing computer literacy, office productivity software command, basic hardware troubleshooting, internet navigation, and document formatting capabilities. Prepares students for entry-level clerical and technical roles.",
    outcomes: ["Data Entry Specialist", "Junior Office Assistant", "IT Lab Assistant"]
  },
  {
    level: "NVQ Level 4",
    title: "ICT Technician / Systems Support",
    duration: "1 Year",
    prereq: "Prerequisite: NVQ Level 3 or G.C.E. O/L Examination",
    desc: "Demonstrates capability in operating system setup, database maintenance, client-server network installation, network cabling, device repair, and active user database operations. Fully qualifies students for core computer technician jobs.",
    outcomes: ["Computer Technician", "Network Support Assistant", "Systems Administrator"]
  },
  {
    level: "NVQ Level 5 & 6",
    title: "National Diploma / Higher National Diploma (HND)",
    duration: "1.5 to 2 Years",
    prereq: "Prerequisite: NVQ Level 4 or G.C.E. A/L Examination",
    desc: "Advanced engineering training covering systems analysis, software engineering workflows, complex network design, cyber security audits, and vocational pedagogy methodologies. Essential for leadership and vocational teaching paths.",
    outcomes: ["IT Operations Manager", "Associate Software Engineer", "Certified NVQ Instructor"]
  },
  {
    level: "NVQ Level 7",
    title: "Bachelor of Technology (B.Tech) / Degree Pathway",
    duration: "1.5 Years (Top-Up)",
    prereq: "Prerequisite: NVQ Level 5/6 Diploma",
    desc: "Top-tier vocational engineering degree representing academic mastery in tech system architectures, enterprise software, cloud scaling, and management science. Direct pathway to management and consultancies.",
    outcomes: ["Full Stack Software Engineer", "Network Security Specialist", "IT Consultant / Academy Director"]
  }
];

// ============================================================================
// 2. SVG Icon Helper Function
// ============================================================================

function getSVGIcon(name) {
  const icons = {
    code: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>`,
    layout: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" /></svg>`,
    figma: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.53 16.122A3 3 0 0010.5 17.75h3a3 3 0 00.97-1.628l1.32-4.5a3 3 0 00-.23-2.02l-1.32-2.7a3 3 0 00-2.68-1.652h-1.52A3 3 0 006.5 6.75v3A3 3 0 009.5 12.75h.03a3 3 0 01-.03 3.372z" /></svg>`,
    book: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-16.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-16.25v14.25" /></svg>`,
    monitor: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" /></svg>`,
    cpu: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 3v1.5M12 3v1.5m3.75-1.5v1.5M19.5 8.25H21M19.5 12H21m-1.5 3.75H21m-3 4.5V21m-3.75-4.5V21m-3.75-4.5V21M3 15.75h1.5M3 12h1.5M3 8.25h1.5M6 6h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" /></svg>`,
    award: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-6.75a1.125 1.125 0 00-1.125 1.125v3.375m9 0h-9m9 0h3a2 2 0 002-2V7.875a2 2 0 00-2-2h-3m-9 12.875h-3a2 2 0 01-2-2V7.875a2 2 0 012-2h3m9 0a2 2 0 00-2-2h-3a2 2 0 00-2 2m9 0v1.5c0 .621-.504 1.125-1.125 1.125h-6.75A1.125 1.125 0 017.5 9V7.875M12 12v3" /></svg>`,
    "file-text": `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>`,
    globe: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.905 0-5.54-1.033-7.593-2.736m15.186 0A11.956 11.956 0 0112 14.25c-2.905 0-5.54-1.033-7.593-2.736m15.186 0A11.953 11.953 0 0112 17.25c-2.905 0-5.54-1.033-7.593-2.736" /></svg>`,
    clock: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    user: `<svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>`,
    quote: `<svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.996 3.638-3.996 5.849h3.996v10h-9.978zm-11.996 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>`
  };
  return icons[name] || icons.code;
}

// ============================================================================
// 3. Application Setup
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  
  // Elements Selectors
  const navbar = document.getElementById("navbar");
  const hamburgerToggle = document.getElementById("hamburger-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const menuLinks = document.querySelectorAll(".menu-link");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  
  const coursesGrid = document.getElementById("courses-grid");
  const catalogFilters = document.getElementById("catalog-filters");
  
  const pathwayTimeline = document.getElementById("pathway-timeline");
  const pathwayDetailBox = document.getElementById("pathway-detail-box");
  
  const carouselContainer = document.getElementById("carousel-container");
  const carouselDots = document.getElementById("carousel-dots");
  const carouselPrev = document.getElementById("carousel-prev");
  const carouselNext = document.getElementById("carousel-next");
  
  const contactForm = document.getElementById("contact-form");

  // Active States
  let activeCategory = "All";
  let activePathwayIndex = 0;
  let activeTestimonialIndex = 0;
  let testimonialAutoTimer = null;

  // ==========================================================================
  // Header Sticky Scroll & Active ScrollSpy
  // ==========================================================================
  
  window.addEventListener("scroll", () => {
    // Sticky Class
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // ScrollSpy Highlight
    let currentSection = "home";
    const scrollPosition = window.scrollY + 100;
    
    document.querySelectorAll("section").forEach(sec => {
      const secTop = sec.offsetTop;
      const secHeight = sec.clientHeight;
      if (scrollPosition >= secTop && scrollPosition < secTop + secHeight) {
        currentSection = sec.getAttribute("id");
      }
    });

    menuLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });

  // Mobile Drawer Toggle
  hamburgerToggle.addEventListener("click", () => {
    mobileDrawer.classList.toggle("active");
    
    // Animate hamburger lines in style
    const icon = hamburgerToggle.querySelector("svg path");
    if (mobileDrawer.classList.contains("active")) {
      icon.setAttribute("d", "M6 18L18 6M6 6l12 12");
    } else {
      icon.setAttribute("d", "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5");
    }
  });

  // Close Mobile Drawer on Link Click
  [...mobileLinks].forEach(link => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("active");
      const icon = hamburgerToggle.querySelector("svg path");
      icon.setAttribute("d", "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5");
    });
  });

  // ==========================================================================
  // Course Catalog Filter & Rendering
  // ==========================================================================

  function renderCourses() {
    // Filter array
    const filtered = activeCategory === "All" 
      ? COURSES_DATA 
      : COURSES_DATA.filter(c => c.category === activeCategory);

    // Render cards
    coursesGrid.innerHTML = "";
    
    if (filtered.length === 0) {
      coursesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No courses found in this category.</p>`;
      return;
    }

    filtered.forEach(course => {
      const card = document.createElement("article");
      card.className = "course-card";
      card.innerHTML = `
        <div class="course-banner">
          <div class="course-banner-gradient"></div>
          ${getSVGIcon(course.icon)}
        </div>
        <div class="course-body">
          <div class="course-meta">
            <span class="course-cat">${course.category}</span>
            <span class="course-mode ${course.mode}">${course.modeLabel}</span>
          </div>
          <h3>${course.title}</h3>
          <p>${course.description}</p>
          <div class="course-stats">
            <div class="c-stat-item">
              ${getSVGIcon('clock')}
              <span>${course.duration}</span>
            </div>
            <div class="c-stat-item">
              ${getSVGIcon('user')}
              <span>${course.instructor}</span>
            </div>
          </div>
        </div>
      `;
      coursesGrid.appendChild(card);
    });
  }

  // Filter Event Listeners
  if (catalogFilters) {
    catalogFilters.addEventListener("click", (e) => {
      const tab = e.target.closest(".filter-tab");
      if (!tab) return;
      
      // Update Active Classes
      catalogFilters.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      activeCategory = tab.getAttribute("data-category");
      
      // Animate transition (simple fade out/in grid)
      coursesGrid.style.opacity = 0;
      coursesGrid.style.transform = "translateY(8px)";
      coursesGrid.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      
      setTimeout(() => {
        renderCourses();
        coursesGrid.style.opacity = 1;
        coursesGrid.style.transform = "translateY(0)";
      }, 200);
    });
  }

  // ==========================================================================
  // NVQ Career Pathway Interactive Logic
  // ==========================================================================

  function renderPathwayNodes() {
    pathwayTimeline.innerHTML = "";
    
    PATHWAY_DATA.forEach((node, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pathway-node ${index === activePathwayIndex ? 'active' : ''}`;
      btn.setAttribute("data-index", index);
      btn.innerHTML = `
        <div class="node-badge">${index + 3}</div>
        <div class="node-text">
          <h4>${node.level}</h4>
          <p>${node.title}</p>
        </div>
      `;
      pathwayTimeline.appendChild(btn);
    });
  }

  function renderPathwayDetails() {
    const node = PATHWAY_DATA[activePathwayIndex];
    if (!node) return;

    pathwayDetailBox.innerHTML = `
      <div class="detail-header">
        <span class="detail-level">Roadmap Stage</span>
        <h3>${node.level}: ${node.title}</h3>
        <div class="detail-meta">
          <div class="d-meta-item">
            ${getSVGIcon('clock')}
            <span>Duration: ${node.duration}</span>
          </div>
          <div class="d-meta-item">
            ${getSVGIcon('award')}
            <span>${node.prereq}</span>
          </div>
        </div>
      </div>
      <div class="detail-body">
        <p>${node.desc}</p>
        <div class="detail-outcomes">
          <h5>Key Career Opportunities & Job Outcomes:</h5>
          <ul class="outcomes-list">
            ${node.outcomes.map(out => `<li>${out}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  // Node Clicking Event
  pathwayTimeline.addEventListener("click", (e) => {
    const btn = e.target.closest(".pathway-node");
    if (!btn) return;

    activePathwayIndex = parseInt(btn.getAttribute("data-index"));
    
    // Update active classes
    pathwayTimeline.querySelectorAll(".pathway-node").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Fade detail transition
    pathwayDetailBox.style.opacity = 0;
    pathwayDetailBox.style.transform = "translateX(8px)";
    pathwayDetailBox.style.transition = "opacity 0.2s ease, transform 0.2s ease";

    setTimeout(() => {
      renderPathwayDetails();
      pathwayDetailBox.style.opacity = 1;
      pathwayDetailBox.style.transform = "translateX(0)";
    }, 200);
  });

  // ==========================================================================
  // Testimonials Carousel
  // ==========================================================================

  function renderTestimonials() {
    carouselContainer.innerHTML = "";
    carouselDots.innerHTML = "";

    TESTIMONIALS_DATA.forEach((slide, index) => {
      // Create slide markup
      const div = document.createElement("div");
      div.className = `testimonial-slide ${index === activeTestimonialIndex ? '' : 'hidden'}`;
      div.innerHTML = `
        <div class="quote-icon">
          ${getSVGIcon('quote')}
        </div>
        <q>${slide.quote}</q>
        <cite>
          <span class="student-name">${slide.name}</span>
          <span class="student-desc">${slide.desc}</span>
        </cite>
      `;
      carouselContainer.appendChild(div);

      // Create dots indicators
      const dot = document.createElement("span");
      dot.className = `dot ${index === activeTestimonialIndex ? 'active' : ''}`;
      dot.setAttribute("data-slide", index);
      carouselDots.appendChild(dot);
    });
  }

  function showTestimonialSlide(index) {
    activeTestimonialIndex = index;
    
    // Update slides visibility
    const slides = carouselContainer.querySelectorAll(".testimonial-slide");
    slides.forEach((slide, i) => {
      if (i === activeTestimonialIndex) {
        slide.classList.remove("hidden");
      } else {
        slide.classList.add("hidden");
      }
    });

    // Update dots classes
    const dots = carouselDots.querySelectorAll(".dot");
    dots.forEach((dot, i) => {
      if (i === activeTestimonialIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    testimonialAutoTimer = setInterval(() => {
      let nextIndex = activeTestimonialIndex + 1;
      if (nextIndex >= TESTIMONIALS_DATA.length) nextIndex = 0;
      showTestimonialSlide(nextIndex);
    }, 5000);
  }

  function stopAutoPlay() {
    if (testimonialAutoTimer) clearInterval(testimonialAutoTimer);
  }

  // Controls Event Listeners
  carouselPrev.addEventListener("click", () => {
    stopAutoPlay();
    let prevIndex = activeTestimonialIndex - 1;
    if (prevIndex < 0) prevIndex = TESTIMONIALS_DATA.length - 1;
    showTestimonialSlide(prevIndex);
    startAutoPlay();
  });

  carouselNext.addEventListener("click", () => {
    stopAutoPlay();
    let nextIndex = activeTestimonialIndex + 1;
    if (nextIndex >= TESTIMONIALS_DATA.length) nextIndex = 0;
    showTestimonialSlide(nextIndex);
    startAutoPlay();
  });

  carouselDots.addEventListener("click", (e) => {
    const dot = e.target.closest(".dot");
    if (!dot) return;
    stopAutoPlay();
    const slideIndex = parseInt(dot.getAttribute("data-slide"));
    showTestimonialSlide(slideIndex);
    startAutoPlay();
  });

  // ==========================================================================
  // Inquiry Form & Toasts
  // ==========================================================================

  function showToast(message) {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
      <svg fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = "fadeIn 0.25s reverse forwards";
      setTimeout(() => {
        toast.remove();
        if (container.children.length === 0) container.remove();
      }, 250);
    }, 4000);
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("form-name").value;
    const phone = document.getElementById("form-phone").value;
    const course = document.getElementById("form-course").value;
    
    // Check validation (basic browser validation is already on, but double check)
    if (!name.trim() || !phone.trim() || !course) return;

    // Simulate submission delay
    const submitBtn = contactForm.querySelector(".submit-btn");
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Submitting...</span>`;

    setTimeout(() => {
      showToast(`Thank you, ${name}! Your inquiry for ${course} was sent.`);
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 1000);
  });

  // ==========================================================================
  // Initialization Calls
  // ==========================================================================
  
  renderCourses();
  renderPathwayNodes();
  renderPathwayDetails();
  renderTestimonials();
  startAutoPlay();
});
