import type { IntroConfig } from './types';

export const INTRO_CONFIG: IntroConfig = {
  // Stage 1 (Welcome): 3.0s progress + 200ms 100% hold + 300ms exit
  welcomeDuration: 3000,
  welcomeHoldDuration: 200,
  welcomeTransitionDuration: 300,

  // Stage 2 (macOS Terminal Preloader): ~2.8s + 300ms fade
  terminalDuration: 2800,
  terminalExitDuration: 300,

  // Stage 3 (Multi-Language Kinetic Preloader + Curtain Reveal): ~2.6s total
  // 4 scripts (~450ms cadence: 0, 450, 900, 1350ms) + 450ms English hold + 800ms curtain lift
  revealStepDuration: 450,
  revealHoldDuration: 450,
  revealExitDuration: 800,

  // Stage 1 Content
  copyrightText: "© DEV KUMAR",
  welcomeTitle: "WELCOME TO MY WORLD",
  statusMessages: [
    "Launching creativity...",
    "Designing possibilities...",
    "Going global..."
  ],

  // Stage 2 Terminal Script
  terminalLines: [
    "$ git init && git add .",
    '$ git present --portfolio="DEV KUMAR"',
    "$ compiling...",
    "localhost:5173 -> Ready"
  ],

  // Stage 3 Multi-Script Sequence: Bengali -> Telugu -> Hindi -> English
  revealScripts: [
    "দেবকুমার পোর্টফোলিও",
    "దేవకుమార్ పోర్ట్‌ఫోలియో",
    "देवकुमार पोर्टफोलियो",
    "DEV KUMAR PORTFOLIO"
  ]
};
