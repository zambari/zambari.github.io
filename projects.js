// One entry per project card. To add a project, copy a block and edit it.
//   repo:     "owner/name" on GitHub. Used for the source link and, when
//             `releases` is true, to fetch the latest release's downloads.
//   image:    path to a screenshot in /images (optional).
//   links:    extra buttons, e.g. { label: "Forum thread", url: "https://..." }.
window.PROJECTS = [
  {
    name: "KitPool",
    tagline: "Sample library and +Drive manager for the Elektron Digitakt",
    description:
      "Dig through a sample library, cut out the good bits and get them onto " +
      "a Digitakt or Digitakt II. Browse and transfer files on the +Drive over " +
      "USB, build slice kits, reorder the sample pool, and move patterns and " +
      "sounds around without menu-diving on the device.",
    image: "images/kitpool.png",
    imageAlt: "KitPool's sample editor with waveform, gain and scalpel panels",
    repo: "zambari/kitpool",
    releases: true,
    tags: ["Rust", "macOS", "Windows", "Elektron"],
    links: [],
  },
  {
    name: "MaterialLab",
    tagline: "Texture and material editing tools inside the Unity Editor",
    description:
      "Edit texture assets in place with levels, curves, invert and a live " +
      "histogram, pack metallic and smoothness maps into one Unity-style map, " +
      "tune packed maps live on the mesh, and build a material from a set of " +
      "textures in one click, with PBR roles inferred from the filenames.",
    image: "images/materiallab.png",
    imageAlt: "MaterialLab's Material tab showing texture roles inferred from filenames",
    repo: "zambari/MaterialLab",
    releases: true,
    tags: ["C#", "Unity", "Editor tool"],
    links: [],
  },
  {
    name: "zAudioScope",
    tagline: "Realtime audio analyser for tuning bass and checking samples",
    description:
      "Stacked analyser modules fed from a live audio input: a trigger-locked " +
      "scope with dBFS and LUFS readouts, a tuner with note and cents, a " +
      "spectrogram, a 3D waterfall, and a MIDI note history alongside. Play a " +
      "note on repeat and see its pitch and harmonics.",
    image: "images/zaudioscope.webp",
    imageAlt: "zAudioScope with scope, tuner and spectrogram modules stacked",
    repo: "zambari/zAudioScope",
    releases: true,
    tags: ["Rust", "macOS", "Windows", "Audio"],
    links: [],
  },
  {
    name: "T9 KeyScale",
    tagline: "Key track and scale remap mod for the Digitakt mk1",
    description:
      "An Elekloader firmware mod for the original Digitakt. Track 9 becomes a " +
      "key track that transposes the tracks you choose, and a free 12-note " +
      "scale remap lets you bend any note onto any other.",
    image: "images/t9-keyscale.jpg",
    imageAlt: "The scale editor on the Digitakt's screen",
    repo: "zambari/t9-keyscale",
    releases: true,
    tags: ["C", "Firmware", "Elektron"],
    links: [],
  },
];
