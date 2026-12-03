// Mission rows shown on the homepage and the Projects page (propulsion
// work). `slug` links each row to its project page; Active/Complete comes
// from that project's frontmatter status. Every figure here is taken from
// the project pages; don't add one that isn't sourced there, and don't
// imply hardware has been fired or flown when it hasn't.
//
// `image` is relative to public/images/. `cutout: true` images are
// transparent renders shown on a dark viewport; photos (cutout: false)
// are shown full-bleed in grayscale.

export type Phase = { label: string; state: "done" | "now" | "next" };
export const GHOST_PHASES: Phase[] = [
  { label: "Design · in progress", state: "now" },
  { label: "Manufacturing", state: "next" },
  { label: "Hot fire", state: "next" },
];

// One entry per mission row, in display order. `slug` links the row to its
// project page; status comes from that project's frontmatter. `cutout`
// images are transparent renders shown on the dark viewport panel;
// photos (cutout: false) are shown full-bleed in grayscale.
export const MISSIONS = [
  {
    slug: "regen-engine-tvc",
    title: "Ghost thrust vector control",
    role: "TVC owner",
    summary:
      "Two linear actuators, 90° apart, gimbal the engine through a two-axis joint inside a fixed test-stand envelope. Kinematics, loads, actuator selection, the gimbal joint and every joint margin run from one model.",
    specs: [["Range", "±7° per axis"], ["Actuator", "DAIER LA03 1500 N"], ["Reach", "±12.25°"], ["Joint min FoS", "3.25"]],
    phases: GHOST_PHASES,
    image: "home/cut-iso.webp",
    alt: "Ghost engine render showing the TVC lugs",
    cutout: true,
  },
  {
    slug: "injector-plate-topology-optimization",
    title: "Ghost injector",
    role: "Designer, then co-designer",
    summary:
      "Unlike-doublet plate printed in Inconel by an outside vendor. I took it through five iterations as an individual design challenge; the vendor's DFM review then drove a team redesign for additive manufacturing.",
    specs: [["Doublets", "24 pairs"], ["Film", "48 orifices"], ["ΔP / Pc", "20% (70 psi)"], ["Material", "Inconel AM"]],
    phases: GHOST_PHASES,
    image: "home/cut-top.webp",
    alt: "Ghost injector manifold, top view",
    cutout: true,
  },
  {
    slug: "regeneratively-cooled-engine",
    title: "Ghost regen engine",
    role: "Chamber & cooling",
    summary:
      "Chamber sizing, thrust chamber CAD and regenerative cooling analysis for CU SRL's 2,000 lbf RP-1/LOX engine. Preliminary design review coming up.",
    specs: [["Thrust", "2,000 lbf"], ["Pc", "350 psia"], ["Throat", "Ø58.86 mm"], ["ε", "4.59"]],
    phases: GHOST_PHASES,
    image: "home/cut-side.webp",
    alt: "Ghost regen engine, side view",
    cutout: true,
  },
  {
    slug: "rocketinjectortaipan",
    title: "Taipan",
    role: "Injector & CEA",
    summary:
      "Moved a 650 lbf engine from ethanol/N₂O to RP-1/LOX: a new injector plate at a fixed 700 psi in the original envelope, plus a Python/CEA sizing toolset.",
    specs: [["Thrust", "650 lbf"], ["Pc", "700 psi"], ["Props", "RP-1 / LOX"], ["Tools", "Python, CEA"]],
    phases: [
      { label: "Trade study", state: "done" },
      { label: "Injector", state: "done" },
      { label: "Software", state: "done" },
      { label: "Hot fire", state: "next" },
    ] as Phase[],
    image: "home/cut-taipan.webp",
    alt: "Taipan injector plate",
    cutout: true,
  },
  {
    slug: "daq",
    title: "DIABLO test-stand DAQ",
    role: "Firmware",
    summary:
      "Zephyr firmware for SRL's test-stand DAQ and valve controller, rewritten from Rust to C, on a custom STM32H743 board commanded over Ethernet. Handed to SRL avionics in 2026.",
    specs: [["MCU", "STM32H743"], ["RTOS", "Zephyr"], ["Language", "C"], ["On stand", "2027"]],
    phases: [
      { label: "Bring-up", state: "done" },
      { label: "Firmware", state: "done" },
      { label: "Handoff", state: "done" },
      { label: "On stand · 2027", state: "next" },
    ] as Phase[],
    image: "test-stand-photo.jpg",
    alt: "DIABLO on the liquid test stand",
    cutout: false,
  },
];

