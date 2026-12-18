// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "news-i-created-this-website",
          title: 'I created this website.',
          description: "",
          section: "News",},{id: "news-i-started-the-2026-ci-compass-fellowship-summer-program-at-chess-cornell-high-energy-synchrotron-source",
          title: 'I started the 2026 CI Compass Fellowship Summer Program at CHESS (Cornell High...',
          description: "",
          section: "News",},{id: "news-i-finished-the-2026-ci-compass-fellowship-summer-program",
          title: 'I finished the 2026 CI Compass Fellowship Summer Program.',
          description: "",
          section: "News",},{id: "news-i-was-selected-for-the-2026-2027-undergraduate-research-scholars-program-ursp",
          title: 'I was selected for the 2026-2027 Undergraduate Research Scholars Program (URSP).',
          description: "",
          section: "News",},{id: "news-i-was-accepted-to-the-ucla-california-alliance-for-maximizing-potential-camp-gre-prep-course",
          title: 'I was accepted to the UCLA California Alliance for Maximizing Potential (CAMP) GRE...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/vega_cv.pdf", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/emma-vega", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/vega5", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
