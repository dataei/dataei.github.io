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
  },{id: "nav-research",
          title: "research",
          description: "What I work on, what I have found so far, and what I want to study in graduate school.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed work. † marks equal contribution.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research systems, engineering builds, and the teams behind them.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Research, engineering, and teaching experience.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Grading, workshops, outreach, and mentoring.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Code behind the projects on this site.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "post-ieee-itsc-2025",
        
          title: 'IEEE ITSC 2025 <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.linkedin.com/posts/denise-ataei_this-november-i-had-the-privilege-of-attending-activity-7400422763360075776-MP_I?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEoR7pUBWxeoXlLg-C3108BGPeDOeTPkLMM", "_blank");
          
        },
      },{id: "post-software-defined-radio-audio-demo",
        
          title: 'Software-Defined Radio Audio Demo <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.linkedin.com/posts/denise-ataei_this-summer-i-dove-into-the-elusive-field-activity-7372084142689169409-xesI?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEoR7pUBWxeoXlLg-C3108BGPeDOeTPkLMM", "_blank");
          
        },
      },{id: "post-first-publication-acceptance",
        
          title: 'First Publication Acceptance <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.linkedin.com/posts/denise-ataei_im-pleased-to-share-that-our-paper-enhancing-activity-7346427213312901120-J-Qw?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEoR7pUBWxeoXlLg-C3108BGPeDOeTPkLMM", "_blank");
          
        },
      },{id: "post-cornell-university-fellowship",
        
          title: 'Cornell University Fellowship <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://www.linkedin.com/posts/denise-ataei_i-am-delighted-to-announce-that-i-will-be-activity-7302447962087993344-2T54?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEoR7pUBWxeoXlLg-C3108BGPeDOeTPkLMM", "_blank");
          
        },
      },{id: "news-started-at-uc-santa-cruz-as-a-college-scholars-award-recipient-one-of-250-selected-from-nearly-80-000-applicants",
          title: 'Started at UC Santa Cruz as a College Scholars Award recipient, one of...',
          description: "",
          section: "News",},{id: "news-joined-the-augmented-design-lab-at-uc-santa-cruz-to-work-with-prof-jim-whitehead-on-how-language-models-reason-about-autonomous-vehicle-test-scenarios",
          title: 'Joined the Augmented Design Lab at UC Santa Cruz to work with Prof....',
          description: "",
          section: "News",},{id: "news-selected-as-a-break-through-tech-ai-ml-fellow-at-cornell-tech-read-the-announcement",
          title: 'Selected as a Break Through Tech AI/ML Fellow at Cornell Tech. Read the...',
          description: "",
          section: "News",},{id: "news-started-as-a-software-engineer-intern-at-the-naval-air-warfare-center-weapons-division-in-point-mugu",
          title: 'Started as a Software Engineer Intern at the Naval Air Warfare Center Weapons...',
          description: "",
          section: "News",},{id: "news-our-paper-enhancing-autonomous-vehicle-test-scenario-reasoning-in-language-models-was-accepted-to-ieee-itsc-2025-it-is-my-first-publication-read-the-announcement",
          title: 'Our paper, Enhancing Autonomous Vehicle Test Scenario Reasoning in Language Models, was accepted...',
          description: "",
          section: "News",},{id: "news-taught-a-hands-on-software-defined-radio-lesson-to-40-high-school-students-at-the-same-navy-stem-camp-and-was-featured-in-a-u-s-navy-story",
          title: 'Taught a hands-on software-defined radio lesson to 40 high school students at the...',
          description: "",
          section: "News",},{id: "news-wrapped-up-my-summer-at-nawcwd-by-presenting-my-software-defined-radio-work-for-game-of-drones-to-the-chief-engineers-hear-the-audio-demo",
          title: 'Wrapped up my summer at NAWCWD by presenting my software-defined-radio work for Game...',
          description: "",
          section: "News",},{id: "news-presented-our-paper-at-ieee-itsc-2025-in-gold-coast-australia-watch-the-q-amp-amp-a-see-the-slides-or-read-my-recap",
          title: 'Presented our paper at IEEE ITSC 2025 in Gold Coast, Australia. Watch the...',
          description: "",
          section: "News",},{id: "news-led-the-three-person-team-that-built-cot-watchdog-a-real-time-chain-of-thought-monitor-for-ai-agents-at-the-nvidia-asus-nemoclaw-hackathon-at-uc-santa-cruz",
          title: 'Led the three-person team that built CoT Watchdog, a real-time chain-of-thought monitor for...',
          description: "",
          section: "News",},{id: "news-joined-immix-biopharma-as-an-ai-engineer-intern-to-build-nxc-scheduler-a-logistics-platform-for-car-t-cell-therapy-clinical-trials",
          title: 'Joined Immix Biopharma as an AI Engineer Intern to build NXC Scheduler, a...',
          description: "",
          section: "News",},{id: "news-started-as-an-ai-engineer-intern-at-krml-an-independent-community-radio-station-in-the-monterey-bay-area-building-a-language-model-system-that-turns-one-interview-into-a-newsletter-article-social-posts-and-a-radio-script",
          title: 'Started as an AI Engineer Intern at KRML, an independent community radio station...',
          description: "",
          section: "News",},{id: "projects-cot-watchdog",
          title: 'CoT Watchdog',
          description: "Real-time chain-of-thought monitoring for autonomous AI agents, running fully on-device.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cot-watchdog/";
            },},{id: "projects-game-of-drones",
          title: 'Game of Drones',
          description: "The software-defined-radio layer I built for a Navy drone-training setup, with machine-learning anomaly detection. Naval Air Warfare Center, summer 2025.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/game-of-drones/";
            },},{id: "projects-a-spiking-neuron-in-verilog",
          title: 'A Spiking Neuron in Verilog',
          description: "An 8-bit leaky integrate-and-fire neuron written in Verilog for Tiny Tapeout.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lif-neuron/";
            },},{id: "projects-cruzway-scenario-reasoner",
          title: 'Cruzway Scenario Reasoner',
          description: "How well do language models reason about real driving scenarios, and what do benchmark scores hide? Published at IEEE ITSC 2025.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/scenario-reasoner/";
            },},{id: "projects-slugbotics-autonomous-arm",
          title: 'Slugbotics Autonomous Arm',
          description: "Managing the student team behind a camera-guided robot arm as it grew from under 10 members to more than 60.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/slugbotics-arm/";
            },},{id: "projects-sluggers-of-the-lost-goal",
          title: 'Sluggers of the Lost Goal',
          description: "An autonomous competition robot with mecanum drive, beacon tracking, and a launcher, built for ECE 118.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sluggers-robot/";
            },},{id: "projects-temporal-learning-in-spiking-networks",
          title: 'Temporal Learning in Spiking Networks',
          description: "Training spiking neural networks to answer with their first spike, and measuring what that speed costs in accuracy.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/temporal-snn/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%65%6E%69%73%65.%61%74%61%65%69%31%30%31%30@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/denise-ataei", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/dataei", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Tqvl1j0AAAAJ", "_blank");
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
