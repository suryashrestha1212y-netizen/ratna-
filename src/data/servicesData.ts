export interface HeroHotspotItem {
  id: string;
  number: string;
  label: string;
  shortTitle: string;
  xPercent: number;
  yPercent: number;
  image: string;
  description: string;
  repairFocus: string[];
  accent: 'blue' | 'red' | 'yellow';
}

export interface ExplorerPartItem {
  id: string;
  code: string;
  partLabel: string;
  serviceName: string;
  image: string;
  explanation: string;
  symptoms: string[];
  xPercent: number;
  yPercent: number;
  requestProblemMatch: string;
}

export interface EditorialServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
  inspectionPoints: string[];
  image: string;
  accent: 'blue' | 'red' | 'yellow';
  requestProblemMatch: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  spanClass: string;
  aspectClass: string;
}

export const BUSINESS_INFO = {
  name: 'LED LCD Repair Ratna Electronics',
  shortName: 'Ratna Electronics',
  location: 'Kathmandu, Nepal',
  phoneDisplay: '+9779851216859',
  phoneFormatted: '+977 9851216859',
  phoneHref: 'tel:+9779851216859',
  whatsappHref: 'https://wa.me/9779851216859',
} as const;

export const HERO_STUDIO_IMAGE = '/src/assets/images/hero_tv_light_studio_1795843639862.jpg';
export const EXPLORER_CUTAWAY_IMAGE = '/src/assets/images/explorer_tv_cutaway_1795843640955.jpg';
export const ABOUT_STUDIO_IMAGE = '/src/assets/images/gallery_smart_tv_calibration_1795842536465.jpg';

export const HERO_HOTSPOTS: HeroHotspotItem[] = [
  {
    id: 'tv-display',
    number: '01',
    label: '01 — TV DISPLAY',
    shortTitle: 'TV Display',
    xPercent: 52,
    yPercent: 34,
    image: '/src/assets/images/gallery_smart_tv_calibration_1795842536465.jpg',
    description:
      'Inspection and troubleshooting of LED and LCD display behavior, T-Con timing boards, ribbon connections, and signal integrity.',
    repairFocus: [
      'Vertical or horizontal display lines',
      'Color distortion, ghosting, or blank panel',
      'T-Con board and LVDS flex verification',
    ],
    accent: 'blue',
  },
  {
    id: 'led-backlight',
    number: '02',
    label: '02 — LED BACKLIGHT',
    shortTitle: 'LED Backlight',
    xPercent: 36,
    yPercent: 45,
    image: '/src/assets/images/gallery_backlight_panel_1795842535156.jpg',
    description:
      'Optical chassis servicing for dim screens, dark zones, or televisions where audio plays normally while the picture stays black.',
    repairFocus: [
      'Sound plays with dark or faint screen',
      'Uneven brightness or bluish screen tint',
      'LED strip current and diffuser check',
    ],
    accent: 'yellow',
  },
  {
    id: 'mainboard',
    number: '03',
    label: '03 — MAINBOARD',
    shortTitle: 'Mainboard',
    xPercent: 50,
    yPercent: 55,
    image: '/src/assets/images/intro_board_diagnostics_1795842534372.jpg',
    description:
      'Component-level inspection of television motherboards managing video processing, audio codecs, HDMI switching, and system startup.',
    repairFocus: [
      'Stuck on startup logo or reboot loop',
      'No signal or unresponsive system menus',
      'Processor rail and regulator diagnostics',
    ],
    accent: 'red',
  },
  {
    id: 'power-supply',
    number: '04',
    label: '04 — POWER SUPPLY',
    shortTitle: 'Power Supply',
    xPercent: 49,
    yPercent: 72,
    image: '/src/assets/images/gallery_power_supply_1795842535069.jpg',
    description:
      'Testing switch-mode power supply boards, standby voltage rails, capacitors, and protection stages after power surges or wear.',
    repairFocus: [
      'No standby light or refuses to power on',
      'Blinking power indicator or clicking noise',
      'Sudden shutdowns after turning on',
    ],
    accent: 'blue',
  },
  {
    id: 'connectivity',
    number: '05',
    label: '05 — CONNECTIVITY',
    shortTitle: 'Connectivity',
    xPercent: 64,
    yPercent: 48,
    image: '/src/assets/images/explorer_tv_cutaway_1795843640955.jpg',
    description:
      'Diagnosis of Smart TV connectivity modules including HDMI, USB, optical audio, and wireless network hardware.',
    repairFocus: [
      'Dead HDMI or external input ports',
      'Smart TV Wi-Fi or network dropouts',
      'Audio/video handshake issues',
    ],
    accent: 'red',
  },
];

export const EXPLORER_PARTS: ExplorerPartItem[] = [
  {
    id: 'led-display',
    code: '01',
    partLabel: 'LED Display Panel',
    serviceName: 'LED Display Problems',
    image: '/src/assets/images/gallery_smart_tv_calibration_1795842536465.jpg',
    explanation:
      'Structured display diagnosis for LED televisions showing abnormal picture lines, double frames, flickering, or missing video output.',
    symptoms: [
      'Vertical or horizontal lines across the screen',
      'Distorted colors, ghosting, or half-screen image',
      'TV turns on with backlight glow but no picture',
    ],
    xPercent: 66,
    yPercent: 42,
    requestProblemMatch: 'Display issue',
  },
  {
    id: 'lcd-display',
    code: '02',
    partLabel: 'LCD Display & Inverter',
    serviceName: 'LCD Display Problems',
    image: '/src/assets/images/hero_tv_precision_1795842533937.jpg',
    explanation:
      'Dedicated inspection for LCD televisions experiencing illumination drop-offs, slow brightness warm-up, or display signal faults.',
    symptoms: [
      'Screen flashes on briefly and goes dark',
      'Dim or washed-out picture clarity',
      'Intermittent display flicker during viewing',
    ],
    xPercent: 62,
    yPercent: 62,
    requestProblemMatch: 'Display issue',
  },
  {
    id: 'backlight',
    code: '03',
    partLabel: 'Backlight Array',
    serviceName: 'Backlight Problems',
    image: '/src/assets/images/gallery_backlight_panel_1795842535156.jpg',
    explanation:
      'Careful panel disassembly and LED backlight array servicing when the television produces sound normally without visible brightness.',
    symptoms: [
      'Clear audio with completely black or very faint screen',
      'Dark corners, uneven shadows, or purple/blue tint',
      'Image visible only when shining a flashlight closely',
    ],
    xPercent: 56,
    yPercent: 28,
    requestProblemMatch: 'Backlight issue',
  },
  {
    id: 'motherboard',
    code: '04',
    partLabel: 'Main Motherboard',
    serviceName: 'Motherboard Issues',
    image: '/src/assets/images/intro_board_diagnostics_1795842534372.jpg',
    explanation:
      'Circuit-level evaluation of television main logic boards, video scalers, audio stages, and control processors.',
    symptoms: [
      'TV freezes on brand logo or restarts endlessly',
      'No sound and unresponsive remote or side buttons',
      'All external inputs fail to detect connected devices',
    ],
    xPercent: 45,
    yPercent: 45,
    requestProblemMatch: 'Motherboard issue',
  },
  {
    id: 'power-supply',
    code: '05',
    partLabel: 'Power Input & SMPS',
    serviceName: 'Power Supply Problems',
    image: '/src/assets/images/gallery_power_supply_1795842535069.jpg',
    explanation:
      'Voltage rail and component testing on switch-mode power supply boards affected by electrical surges or component fatigue.',
    symptoms: [
      'No indicator light and zero response to power button',
      'Blinking red standby light without starting up',
      'TV clicks repeatedly or shuts off unexpectedly',
    ],
    xPercent: 37,
    yPercent: 72,
    requestProblemMatch: 'No power',
  },
  {
    id: 'smart-connectivity',
    code: '06',
    partLabel: 'HDMI & Smart Ports',
    serviceName: 'Smart TV Connectivity Issues',
    image: '/src/assets/images/explorer_tv_cutaway_1795843640955.jpg',
    explanation:
      'Troubleshooting Smart TV connectivity ports, wireless network boards, HDMI receivers, and system software stability.',
    symptoms: [
      'HDMI or USB ports not recognizing devices',
      'Wi-Fi disconnects or fails to scan networks',
      'Smart apps crash or system slows dramatically',
    ],
    xPercent: 39,
    yPercent: 48,
    requestProblemMatch: 'Motherboard issue',
  },
];

export const EDITORIAL_SERVICES: EditorialServiceItem[] = [
  {
    id: 'led-tv-repair',
    number: '01',
    title: 'LED TV Repair',
    category: 'Core Television Service',
    summary:
      'Comprehensive inspection and repair solutions for modern LED televisions across all screen formats.',
    detail:
      'We examine power rails, main logic boards, T-Con timing signals, and LED backlight strips to isolate the true cause before repairing.',
    inspectionPoints: [
      'Standby & startup voltage verification',
      'Backlight driver & LED strip load test',
      'Audio, video & input port check',
    ],
    image: '/src/assets/images/hero_tv_light_studio_1795843639862.jpg',
    accent: 'blue',
    requestProblemMatch: 'Display issue',
  },
  {
    id: 'lcd-tv-repair',
    number: '02',
    title: 'LCD TV Repair',
    category: 'Display & Inverter Care',
    summary:
      'Targeted diagnostics for LCD televisions facing power, inverter, or display signal faults.',
    detail:
      'LCD sets require careful inspection of high-voltage inverter stages, multi-rail power boards, and scalar logic to restore steady viewing.',
    inspectionPoints: [
      'Inverter transformer & lamp stability check',
      'Power supply capacitor ESR testing',
      'Color & contrast signal verification',
    ],
    image: '/src/assets/images/hero_tv_precision_1795842533937.jpg',
    accent: 'red',
    requestProblemMatch: 'Display issue',
  },
  {
    id: 'smart-tv-repair',
    number: '03',
    title: 'Smart TV Repair',
    category: 'Connected Systems',
    summary:
      'Hardware and system troubleshooting for Android TV, webOS, Tizen, and connected Smart displays.',
    detail:
      'Addresses boot loops, HDMI controller faults, wireless module failures, and sudden freezes affecting Smart television usability.',
    inspectionPoints: [
      'Main processor & memory health check',
      'HDMI, USB & Wi-Fi interface inspection',
      'System stability & thermal review',
    ],
    image: '/src/assets/images/explorer_tv_cutaway_1795843640955.jpg',
    accent: 'yellow',
    requestProblemMatch: 'Motherboard issue',
  },
  {
    id: 'tv-motherboard-repair',
    number: '04',
    title: 'TV Motherboard Repair',
    category: 'Logic & Signal',
    summary:
      'Precision board-level inspection for main logic boards, voltage regulators, and audio/video ICs.',
    detail:
      'By isolating failed surface-mount regulators, short circuits, and signal paths, we aim for practical board-level restoration.',
    inspectionPoints: [
      'DC-DC buck converter rail measurement',
      'HDMI & tuner signal path tracing',
      'Audio amplifier & codec diagnostics',
    ],
    image: '/src/assets/images/intro_board_diagnostics_1795842534372.jpg',
    accent: 'blue',
    requestProblemMatch: 'Motherboard issue',
  },
  {
    id: 'power-supply-board-repair',
    number: '05',
    title: 'Power Supply Board Repair',
    category: 'SMPS & Power Rails',
    summary:
      'Testing and repair of switch-mode power boards damaged by voltage fluctuations or worn components.',
    detail:
      'We inspect primary rectifier stages, switching MOSFETs, standby power rails, and filter capacitors with calibrated test meters.',
    inspectionPoints: [
      'Primary AC & PFC stage testing',
      'Standby 3.3V / 5V / 12V rail check',
      'Protection circuit fault isolation',
    ],
    image: '/src/assets/images/gallery_power_supply_1795842535069.jpg',
    accent: 'red',
    requestProblemMatch: 'No power',
  },
  {
    id: 'tv-backlight-repair',
    number: '06',
    title: 'TV Backlight Repair',
    category: 'Optical Illumination',
    summary:
      'Delicate screen disassembly and LED backlight servicing for televisions with sound but no picture.',
    detail:
      'Careful handling protects thin display glass while inspecting and servicing faulty LED backlight strips and optical diffusers.',
    inspectionPoints: [
      'Backlight constant-current driver test',
      'Individual LED strip illumination check',
      'Uniform optical diffuser alignment',
    ],
    image: '/src/assets/images/gallery_backlight_panel_1795842535156.jpg',
    accent: 'yellow',
    requestProblemMatch: 'Backlight issue',
  },
  {
    id: 'tv-display-problem-diagnosis',
    number: '07',
    title: 'TV Display Problem Diagnosis',
    category: 'T-Con & Panel Inspection',
    summary:
      'Structured evaluation of lines, ghosting, inverted colors, and blank screen faults before repair.',
    detail:
      'We test T-Con timing boards, LVDS flex cables, and panel voltage rails to distinguish recoverable signal faults from panel damage.',
    inspectionPoints: [
      'T-Con VGH / VGL voltage verification',
      'LVDS ribbon & COF connector check',
      'Clear pre-repair feasibility feedback',
    ],
    image: '/src/assets/images/gallery_smart_tv_calibration_1795842536465.jpg',
    accent: 'blue',
    requestProblemMatch: 'Display issue',
  },
  {
    id: 'television-troubleshooting',
    number: '08',
    title: 'Television Troubleshooting',
    category: 'Full-System Fault Isolation',
    summary:
      'Step-by-step diagnosis for intermittent shutdowns, audio issues, or unpredictable TV behavior.',
    detail:
      'When symptoms overlap across power, sound, and display subsystems, systematic troubleshooting pinpoints the exact fault clearly.',
    inspectionPoints: [
      'Thermal & extended load observation',
      'Audio stage & speaker impedance test',
      'Complete system diagnostic summary',
    ],
    image: '/src/assets/images/intro_board_diagnostics_1795842534372.jpg',
    accent: 'red',
    requestProblemMatch: 'Other',
  },
];

export const CONFIGURATOR_BRANDS = [
  'Samsung',
  'LG',
  'Sony',
  'Panasonic',
  'TCL',
  'Hisense',
  'Other',
] as const;

export const CONFIGURATOR_TYPES = ['LED', 'LCD', 'Smart TV', 'Other'] as const;

export const CONFIGURATOR_PROBLEMS = [
  'Display issue',
  'No power',
  'Sound issue',
  'Backlight issue',
  'Motherboard issue',
  'Other',
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-1',
    title: 'LED Backlight & Multimeter Inspection',
    category: 'Technical Capability Visual',
    caption:
      'Representative studio view of open-chassis LED backlight array inspection and rail testing.',
    image: '/src/assets/images/gallery_backlight_panel_1795842535156.jpg',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-2',
    title: 'TV Motherboard & T-Con Architecture',
    category: 'Component Focus Visual',
    caption:
      'Representative close-up of mainboard processor traces and T-Con display timing interfaces.',
    image: '/src/assets/images/intro_board_diagnostics_1795842534372.jpg',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-3',
    title: 'Switch-Mode Power Supply Components',
    category: 'Board Inspection Visual',
    caption:
      'Representative technical view of high-voltage capacitors, copper coils, and power stages.',
    image: '/src/assets/images/gallery_power_supply_1795842535069.jpg',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-4',
    title: 'Display Geometry & Optical Verification',
    category: 'Display Focus Visual',
    caption:
      'Representative studio view of Smart LED television screen uniformity and alignment check.',
    image: '/src/assets/images/gallery_smart_tv_calibration_1795842536465.jpg',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/9]',
  },
];
