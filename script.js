const massSlider = document.querySelector("#massSlider");
const ageSlider = document.querySelector("#ageSlider");
const speedSlider = document.querySelector("#speedSlider");
const massValue = document.querySelector("#massValue");
const ageValue = document.querySelector("#ageValue");
const ageDetail = document.querySelector("#ageDetail");
const phaseValue = document.querySelector("#phaseValue");
const lifetimeValue = document.querySelector("#lifetimeValue");
const infoText = document.querySelector("#infoText");
const star = document.querySelector("#star");
const starCanvas = document.querySelector("#starCanvas");
const ageFill = document.querySelector("#ageFill");
const timelineMarker = document.querySelector("#timelineMarker");
const timelineSegments = document.querySelector("#timelineSegments");
const timelineLabels = document.querySelector("#timelineLabels");
const phaseLegend = document.querySelector("#phaseLegend");
const phaseHint = document.querySelector("#phaseHint");
const showSupernovaButton = document.querySelector("#showSupernovaButton");
const showBlackHoleButton = document.querySelector("#showBlackHoleButton");
const temperatureValue = document.querySelector("#temperatureValue");
const radiusValue = document.querySelector("#radiusValue");
const shellStack = document.querySelector("#shellStack");
const shellTitle = document.querySelector("#shellTitle");
const shellDescription = document.querySelector("#shellDescription");
const shellList = document.querySelector("#shellList");
const speedValue = document.querySelector("#speedValue");
const playButton = document.querySelector("#playButton");
const resetButton = document.querySelector("#resetButton");
const timelapseStatus = document.querySelector("#timelapseStatus");
const presetButtons = document.querySelectorAll(".preset-button");
const massLesson = document.querySelector("#massLesson");
const endingLesson = document.querySelector("#endingLesson");
const timelineLesson = document.querySelector("#timelineLesson");
const surfaceGravityValue = document.querySelector("#surfaceGravityValue");
const surfaceGravityDetail = document.querySelector("#surfaceGravityDetail");
const surfaceGravityMeter = document.querySelector("#surfaceGravityMeter");
const densityValue = document.querySelector("#densityValue");
const densityDetail = document.querySelector("#densityDetail");
const densityMeter = document.querySelector("#densityMeter");
const escapeVelocityValue = document.querySelector("#escapeVelocityValue");
const escapeVelocityDetail = document.querySelector("#escapeVelocityDetail");
const escapeVelocityMeter = document.querySelector("#escapeVelocityMeter");
const fusionStateValue = document.querySelector("#fusionStateValue");
const fusionStateDetail = document.querySelector("#fusionStateDetail");
const fusionStateMeter = document.querySelector("#fusionStateMeter");
const hrMarker = document.querySelector("#hrMarker");
const hrMarkerLabel = document.querySelector("#hrMarkerLabel");
const hrStarField = document.querySelector("#hrStarField");
const hrChart = document.querySelector("#hrChart");
const hrModeBadge = document.querySelector("#hrModeBadge");
const hrTitle = document.querySelector("#hrTitle");
const hrText = document.querySelector("#hrText");
const hrTemperature = document.querySelector("#hrTemperature");
const hrLuminosity = document.querySelector("#hrLuminosity");
const hrRadius = document.querySelector("#hrRadius");
const comparisonStage = document.querySelector("#comparisonStage");
const planetLayer = document.querySelector("#planetLayer");
const orbitLayer = document.querySelector("#orbitLayer");
const stellarReferenceLayer = document.querySelector("#stellarReferenceLayer");
const scaleStar = document.querySelector("#scaleStar");
const scaleStarTitle = document.querySelector("#scaleStarTitle");
const scaleStarLabel = document.querySelector("#scaleStarLabel");
const comparisonTitle = document.querySelector("#comparisonTitle");
const comparisonText = document.querySelector("#comparisonText");
const comparisonScaleInfo = document.querySelector("#comparisonScaleInfo");
const comparisonRatio = document.querySelector("#comparisonRatio");
const comparisonPhysicsState = document.querySelector("#comparisonPhysicsState");
const comparisonPhysicsProfile = document.querySelector("#comparisonPhysicsProfile");
const comparisonDangerZone = document.querySelector("#comparisonDangerZone");
const comparisonTimeReadout = document.querySelector("#comparisonTimeReadout");
const comparisonTidalLabel = document.querySelector("#comparisonTidalLabel");
const comparisonDangerLabel = document.querySelector("#comparisonDangerLabel");
const physicsButton = document.querySelector("#physicsButton");
const orbitPlanetsButton = document.querySelector("#orbitPlanetsButton");
const scaleModeButton = document.querySelector("#scaleModeButton");
const resetPlanetsButton = document.querySelector("#resetPlanetsButton");
const comparisonSpeedSlider = document.querySelector("#comparisonSpeedSlider");
const comparisonSpeedValue = document.querySelector("#comparisonSpeedValue");
const comparisonTimeStatus = document.querySelector("#comparisonTimeStatus");

const ctx = starCanvas.getContext("2d");
let isPlaying = false;
let timelapseFrame = 0;
let lastFrameTime = 0;
let canvasFrame = 0;
let backgroundStars = [];
let plasmaParticles = [];
let currentPalette = null;
let currentPhaseKey = "main";
let currentMass = 1;
let currentRadiusSolar = 1;
let selectedPlanetName = "Erde";
let activeDrag = null;
let dragOffset = { x: 0, y: 0 };
let physicsRunning = false;
let lastPhysicsTime = 0;
let comparisonScaleMode = "realistic";
let comparisonElapsedYears = 0;
let stellarReferenceSignature = "";
let comparisonOrbitSignature = "";
let lastComparisonPhaseKey = "";

const comparisonStarPosition = { x: 48, y: 50 };
const comparisonYearsPerSecond = 0.12;
let currentEarthPixelScale = 2.4;
const solarRadiusKm = 695700;
const earthDiameterKm = 12742;
const schwarzschildRadiusPerSolarMassKm = 2.95;
const neutronStarRadiusKm = 12;
const solarMeanDensity = 1.408;
const solarEscapeVelocityKmS = 617.7;
const speedOfLightKmS = 299792;
const hrPlotBounds = {
  left: 12,
  right: 88,
  top: 14,
  bottom: 84
};
const hrTemperatureStops = [50000, 30000, 10000, 7500, 6500, 5000, 3500, 2000, 1000];

const defaultPlanetPositions = [
  [54, 28],
  [68, 62],
  [75, 38],
  [84, 72],
  [45, 76],
  [58, 82],
  [82, 22],
  [36, 24],
  [90, 48]
];

const referenceStarData = [
  { name: "Sonne", radiusSolar: 1, hot: "#fff6bd", mid: "#ffc95b", rim: "#f77f3f" },
  { name: "Roter Riese", radiusSolar: 100, hot: "#ffe0a0", mid: "#f77f3f", rim: "#702727" },
  { name: "Blauer Ueberriese", radiusSolar: 80, hot: "#ffffff", mid: "#8dd6df", rim: "#405f8f" },
  { name: "Roter Ueberriese", radiusSolar: 800, hot: "#fff0b8", mid: "#cf4d45", rim: "#4b2028" },
  { name: "Hyperriese", radiusSolar: 1500, hot: "#fff7d0", mid: "#ff9c49", rim: "#2a1518" }
];

const planetData = [
  {
    name: "Merkur",
    diameterEarth: 0.383,
    diameterKm: 4879,
    x: 54,
    y: 28,
    texture: "radial-gradient(circle at 42% 38%, #c5b9ad 0 18%, #80756d 55%, #353230 100%)",
    detail: "radial-gradient(circle at 32% 52%, rgba(35, 31, 29, 0.55) 0 8%, transparent 10%), radial-gradient(circle at 65% 34%, rgba(255, 255, 255, 0.18) 0 5%, transparent 7%), radial-gradient(circle at 55% 72%, rgba(20, 18, 18, 0.36) 0 6%, transparent 8%)",
    clouds: "transparent",
    cloudOpacity: 0,
    atmosphere: "rgba(191, 178, 164, 0.15)",
    ringOpacity: 0
  },
  {
    name: "Venus",
    diameterEarth: 0.949,
    diameterKm: 12104,
    x: 68,
    y: 62,
    texture: "radial-gradient(circle at 42% 38%, #ffe2a4 0 16%, #d09a55 54%, #6f4632 100%)",
    detail: "repeating-linear-gradient(18deg, rgba(255, 243, 191, 0.24) 0 8%, rgba(153, 91, 48, 0.18) 8% 15%)",
    clouds: "radial-gradient(ellipse at 30% 35%, rgba(255, 255, 218, 0.38), transparent 28%), radial-gradient(ellipse at 68% 62%, rgba(255, 231, 168, 0.28), transparent 25%)",
    cloudOpacity: 0.88,
    atmosphere: "rgba(255, 205, 112, 0.3)",
    ringOpacity: 0
  },
  {
    name: "Erde",
    diameterEarth: 1,
    diameterKm: 12742,
    x: 75,
    y: 38,
    texture: "radial-gradient(circle at 36% 32%, #d8f6ff 0 10%, #2f8ec9 32%, #1e5c98 62%, #132a55 100%)",
    detail: "radial-gradient(ellipse at 33% 54%, #2f9b64 0 13%, transparent 15%), radial-gradient(ellipse at 62% 38%, #7fc46e 0 9%, transparent 11%), radial-gradient(ellipse at 58% 70%, #2c875a 0 8%, transparent 10%)",
    clouds: "radial-gradient(ellipse at 28% 30%, rgba(255, 255, 255, 0.72), transparent 24%), radial-gradient(ellipse at 70% 52%, rgba(255, 255, 255, 0.58), transparent 22%), repeating-linear-gradient(18deg, transparent 0 18%, rgba(255, 255, 255, 0.26) 18% 23%, transparent 23% 35%)",
    cloudOpacity: 0.86,
    atmosphere: "rgba(99, 190, 255, 0.34)",
    ringOpacity: 0
  },
  {
    name: "Mars",
    diameterEarth: 0.532,
    diameterKm: 6779,
    x: 84,
    y: 72,
    texture: "radial-gradient(circle at 38% 34%, #f5bd8c 0 16%, #b65337 54%, #5d2724 100%)",
    detail: "radial-gradient(ellipse at 56% 44%, rgba(91, 39, 36, 0.58) 0 14%, transparent 17%), radial-gradient(circle at 28% 70%, rgba(255, 220, 170, 0.36) 0 7%, transparent 9%), radial-gradient(circle at 72% 24%, rgba(90, 39, 36, 0.36) 0 6%, transparent 8%)",
    clouds: "radial-gradient(ellipse at 42% 20%, rgba(255, 232, 204, 0.28), transparent 18%)",
    cloudOpacity: 0.38,
    atmosphere: "rgba(238, 116, 71, 0.22)",
    ringOpacity: 0
  },
  {
    name: "Jupiter",
    diameterEarth: 11.21,
    diameterKm: 139820,
    x: 45,
    y: 76,
    texture: "repeating-linear-gradient(180deg, #e5c79a 0 9%, #9f6a47 9% 17%, #ead0a1 17% 29%, #b98258 29% 37%, #6d4937 37% 46%)",
    detail: "radial-gradient(ellipse at 67% 58%, rgba(177, 67, 47, 0.9) 0 10%, rgba(246, 188, 122, 0.42) 11% 16%, transparent 18%), repeating-linear-gradient(176deg, rgba(255, 255, 255, 0.15) 0 4%, transparent 4% 9%)",
    clouds: "radial-gradient(ellipse at 36% 36%, rgba(255, 255, 255, 0.22), transparent 25%)",
    cloudOpacity: 0.58,
    atmosphere: "rgba(234, 198, 150, 0.24)",
    ringOpacity: 0
  },
  {
    name: "Saturn",
    diameterEarth: 9.45,
    diameterKm: 116460,
    x: 58,
    y: 82,
    texture: "repeating-linear-gradient(180deg, #f1dfad 0 12%, #c6a66c 12% 22%, #f0d995 22% 34%, #9d8058 34% 46%)",
    detail: "repeating-linear-gradient(178deg, rgba(255, 255, 255, 0.16) 0 5%, transparent 5% 11%)",
    clouds: "radial-gradient(ellipse at 32% 26%, rgba(255, 255, 255, 0.2), transparent 24%)",
    cloudOpacity: 0.42,
    atmosphere: "rgba(242, 217, 151, 0.24)",
    ringColor: "rgba(235, 215, 165, 0.86)",
    ringOpacity: 0.95
  },
  {
    name: "Uranus",
    diameterEarth: 4.01,
    diameterKm: 50724,
    x: 82,
    y: 22,
    texture: "radial-gradient(circle at 36% 32%, #e0ffff 0 14%, #8dd6df 48%, #3a8999 100%)",
    detail: "linear-gradient(105deg, transparent 0 40%, rgba(255, 255, 255, 0.2) 42% 47%, transparent 50% 100%)",
    clouds: "radial-gradient(ellipse at 55% 28%, rgba(255, 255, 255, 0.22), transparent 24%)",
    cloudOpacity: 0.34,
    atmosphere: "rgba(141, 214, 223, 0.3)",
    ringColor: "rgba(190, 232, 235, 0.35)",
    ringOpacity: 0.25
  },
  {
    name: "Neptun",
    diameterEarth: 3.88,
    diameterKm: 49244,
    x: 36,
    y: 24,
    texture: "radial-gradient(circle at 36% 32%, #c6e0ff 0 13%, #3369c8 48%, #152e72 100%)",
    detail: "radial-gradient(ellipse at 66% 62%, rgba(11, 26, 74, 0.55) 0 12%, transparent 15%), repeating-linear-gradient(166deg, rgba(255, 255, 255, 0.16) 0 5%, transparent 5% 14%)",
    clouds: "radial-gradient(ellipse at 28% 30%, rgba(255, 255, 255, 0.36), transparent 18%), radial-gradient(ellipse at 64% 44%, rgba(195, 225, 255, 0.28), transparent 17%)",
    cloudOpacity: 0.52,
    atmosphere: "rgba(72, 130, 255, 0.3)",
    ringOpacity: 0
  },
  {
    name: "Mond",
    diameterEarth: 0.273,
    diameterKm: 3475,
    x: 90,
    y: 48,
    texture: "radial-gradient(circle at 38% 34%, #ece6dd 0 18%, #9c958d 54%, #4e4b49 100%)",
    detail: "radial-gradient(circle at 34% 42%, rgba(54, 51, 49, 0.42) 0 9%, transparent 11%), radial-gradient(circle at 64% 62%, rgba(54, 51, 49, 0.36) 0 7%, transparent 9%), radial-gradient(circle at 58% 28%, rgba(255, 255, 255, 0.22) 0 4%, transparent 6%)",
    clouds: "transparent",
    cloudOpacity: 0,
    atmosphere: "rgba(236, 230, 221, 0.08)",
    ringOpacity: 0
  }
];

const phasePalettes = {
  cloud: {
    hot: "#c9d6d7",
    mid: "#8fca6b",
    cool: "#55646b",
    rim: "#1a2226",
    glow: "rgba(143, 202, 107, 0.58)"
  },
  protostar: {
    hot: "#fff0af",
    mid: "#ffc95b",
    cool: "#f77f3f",
    rim: "#8f362f",
    glow: "rgba(255, 201, 91, 0.82)"
  },
  main: {
    hot: "#fff6bd",
    mid: "#ffc95b",
    cool: "#f77f3f",
    rim: "#9f312d",
    glow: "rgba(255, 201, 91, 0.82)"
  },
  blueMain: {
    hot: "#ffffff",
    mid: "#bcecf2",
    cool: "#ffc95b",
    rim: "#d65f45",
    glow: "rgba(141, 214, 223, 0.84)"
  },
  redGiant: {
    hot: "#ffe0a0",
    mid: "#f77f3f",
    cool: "#cf4d45",
    rim: "#702727",
    glow: "rgba(247, 127, 63, 0.88)"
  },
  supergiant: {
    hot: "#fff7d0",
    mid: "#ff9c49",
    cool: "#c83d45",
    rim: "#4b2028",
    glow: "rgba(255, 116, 71, 0.9)"
  },
  planetaryNebula: {
    hot: "#ffffff",
    mid: "#8dd6df",
    cool: "#8fca6b",
    rim: "#283941",
    glow: "rgba(141, 214, 223, 0.76)"
  },
  supernova: {
    hot: "#ffffff",
    mid: "#ffc95b",
    cool: "#cf4d45",
    rim: "#1c1113",
    glow: "rgba(255, 201, 91, 1)"
  },
  remnant: {
    hot: "#ffffff",
    mid: "#8dd6df",
    cool: "#39424a",
    rim: "#101216",
    glow: "rgba(141, 214, 223, 0.8)"
  }
};

const phaseInfo = {
  cloud: {
    name: "Molekuelwolke",
    short: "Wolke",
    color: "#596471",
    shellTitle: "Molekuelwolke: Sternmaterial sammelt sich",
    shellDescription: "Eine kalte Gas- und Staubwolke wird dichter. Es gibt noch keinen Sternkern, nur Bereiche mit hoeherer Dichte.",
    shellLayers: ["Gas und Staub", "Verdichtung", "kalter Kern"],
    facts: ["Die Schwerkraft zieht Material zusammen", "Staub schirmt Licht ab, deshalb ist die Wolke dunkel", "Erst bei genug Dichte beginnt die Protosternphase"]
  },
  protostar: {
    name: "Protostern",
    short: "Proto",
    color: "#8fca6b",
    shellTitle: "Protostern: Verdichtung",
    shellDescription: "Der Kern wird heisser, weil Gas nach innen faellt. Noch ist die Kernfusion nicht stabil.",
    shellLayers: ["Gaswolke", "Akkretionshuelle", "heisser Kern"],
    facts: ["Energie entsteht vor allem durch Zusammenziehen", "Ein Teil des Materials kann als Jet ausgestossen werden", "Massereiche Sterne kommen sehr schnell durch diese Phase"]
  },
  main: {
    name: "Hauptreihe",
    short: "Hauptreihe",
    color: "#ffc95b",
    shellTitle: "Wasserstofffusion im Kern",
    shellDescription: "Der Stern ist in seiner stabilsten Lebensphase. Im Kern verschmilzt Wasserstoff zu Helium.",
    shellLayers: ["Konvektionszone", "Strahlungszone", "H-Fusion"],
    facts: ["Schwerkraft und Strahlungsdruck halten sich fast die Waage", "Die Sonne ist aktuell in dieser Phase", "Je mehr Masse, desto schneller wird Wasserstoff verbraucht"]
  },
  redDwarf: {
    name: "Roter Zwerg",
    short: "Roter Zwerg",
    color: "#f2a057",
    shellTitle: "Roter Zwerg: langsame Fusion",
    shellDescription: "Kleine Sterne mischen ihr Material sehr gut durch. Dadurch nutzen sie ihren Wasserstoff extrem langsam.",
    shellLayers: ["kuehle Huelle", "durchmischtes Plasma", "H-Fusion"],
    facts: ["Rote Zwerge koennen hunderte Milliarden Jahre leben", "Ihre Oberflaeche ist kuehler und roetlicher", "Im echten Universum ist noch kein Roter Zwerg alt genug fuer sein Endstadium"]
  },
  redGiant: {
    name: "Roter Riese",
    short: "Riese",
    color: "#f77f3f",
    shellTitle: "Roter Riese: Schalenbrennen",
    shellDescription: "Der Kern schrumpft, die Huelle blaehte sich auf. Fusion findet nun in einer Schale um den Kern statt.",
    shellLayers: ["aufgeblaehte Huelle", "H-Schalenbrennen", "Heliumkern"],
    facts: ["Die Oberflaeche wird kuehler und roeter", "Der Radius steigt stark an", "Sonnenaehnliche Sterne verlieren hier viel Masse"]
  },
  supergiant: {
    name: "Blauer/Roter Superriese",
    short: "Superriese",
    color: "#ff9c49",
    shellTitle: "Superriese: hoher Druck im Inneren",
    shellDescription: "Massereiche Sterne werden extrem hell. In ihrem Inneren bereiten sich mehrere Brennschalen vor.",
    shellLayers: ["Wasserstoffhuelle", "Heliumschale", "Kohlenstoffkern"],
    facts: ["Die Lebensdauer liegt oft nur bei wenigen Millionen Jahren", "Der Stern verliert starke Sternwinde", "Der Kern wird immer heisser und dichter"]
  },
  advancedShells: {
    name: "Zwiebelschalen",
    short: "Schalen",
    color: "#cf4d45",
    shellTitle: "Massereicher Stern: Zwiebelschalenmodell",
    shellDescription: "Mehrere Fusionsschalen liegen wie Schichten einer Zwiebel uebereinander. Innen entstehen schwerere Elemente.",
    shellLayers: ["Wasserstoff", "Helium", "Kohlenstoff", "Neon", "Sauerstoff", "Silizium", "Eisenkern"],
    facts: ["Die inneren Schalen sind am heissesten", "Fusion bis Eisen liefert keine nutzbare Energie mehr", "Wenn der Eisenkern kollabiert, folgt eine Supernova"]
  },
  planetaryNebula: {
    name: "Planetarischer Nebel",
    short: "Nebel",
    color: "#8dd6df",
    shellTitle: "Planetarischer Nebel: Huelle wird abgestossen",
    shellDescription: "Die aeusseren Schichten treiben ins All. Der heisse Restkern bringt den Nebel zum Leuchten.",
    shellLayers: ["leuchtender Nebel", "abgestossene Huelle", "heisser Restkern"],
    facts: ["Der Name hat nichts mit Planeten zu tun", "Der Nebel verteilt neue Elemente im All", "Zurueck bleibt ein Weisser Zwerg"]
  },
  whiteDwarf: {
    name: "Weisser Zwerg",
    short: "Zwerg",
    color: "#f5f1e8",
    shellTitle: "Weisser Zwerg: kompakter Sternrest",
    shellDescription: "Der Kern ist sehr klein und heiss. Es findet keine normale Kernfusion mehr statt.",
    shellLayers: ["alter Nebelrest", "Kohlenstoff/Sauerstoff", "kompakter Kern"],
    facts: ["Etwa erdgross, aber mit sternartiger Masse", "Er kuehlt ueber sehr lange Zeit ab", "Das ist das wahrscheinliche Endstadium der Sonne"]
  },
  supernova: {
    name: "Supernova",
    short: "Supernova",
    color: "#fff1a8",
    shellTitle: "Supernova: Kernkollaps",
    shellDescription: "Der Eisenkern kann keine Energie mehr gewinnen. Er kollabiert, die Huelle wird explosionsartig abgestossen.",
    shellLayers: ["Schockwelle", "ausgestossene Huelle", "kollabierender Kern"],
    facts: ["Eine Supernova kann kurz heller sein als eine ganze Galaxie", "Dabei entstehen und verteilen sich schwere Elemente", "Der Rest wird ein Neutronenstern oder Schwarzes Loch"]
  },
  neutronStar: {
    name: "Neutronenstern",
    short: "Neutron",
    color: "#8dd6df",
    shellTitle: "Neutronenstern: extrem dichter Rest",
    shellDescription: "Nach der Supernova bleibt ein winziger, sehr dichter Sternrest zurueck.",
    shellLayers: ["Supernova-Rest", "Neutronenkruste", "ultradichter Kern"],
    facts: ["Nur etwa stadtgross, aber massereicher als die Sonne", "Kann sehr schnell rotieren", "Starke Magnetfelder koennen Pulsare erzeugen"]
  },
  blackHole: {
    name: "Schwarzes Loch",
    short: "Loch",
    color: "#3b434d",
    shellTitle: "Schwarzes Loch: Kollaps ohne Oberflaeche",
    shellDescription: "Bei sehr hoher Restmasse kollabiert der Kern so stark, dass Licht nicht mehr entkommen kann.",
    shellLayers: ["Supernova-Rest", "Akkretionszone", "Ereignishorizont"],
    facts: ["Es ist kein normaler Stern mehr", "Nur ausserhalb des Ereignishorizonts kann Materie sichtbar leuchten", "Sehr massereiche Sterne koennen so enden"]
  }
};

function formatNumber(value, decimals = 1) {
  return value.toLocaleString("de-DE", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function getLifetimeYears(mass) {
  const billionYears = 10 / Math.pow(mass, 2.5);
  return Math.max(4_000_000, Math.min(1_200_000_000_000, billionYears * 1_000_000_000));
}

function formatYears(years) {
  if (years < 1_000) {
    return `${formatNumber(years, 0)} Jahre`;
  }

  if (years < 1_000_000) {
    return `${formatNumber(years / 1_000, 1)} Tsd. Jahre`;
  }

  if (years < 1_000_000_000) {
    return `${formatNumber(years / 1_000_000, 1)} Mio. Jahre`;
  }

  return `${formatNumber(years / 1_000_000_000, 1)} Mrd. Jahre`;
}

function formatSimulatedYears(years) {
  if (years < 1) return `${formatNumber(years, 2)} Jahre`;
  if (years < 1_000) return `${formatNumber(years, 1)} Jahre`;
  return formatYears(years);
}

function formatLightYears(years) {
  if (years < 0.01) return `${formatNumber(years, 4)} Lj`;
  if (years < 1) return `${formatNumber(years, 3)} Lj`;
  if (years < 1_000) return `${formatNumber(years, 2)} Lj`;
  return `${formatCompact(years)} Lj`;
}

function formatKilometers(value) {
  if (value < 1) return `${formatNumber(value, 2)} km`;
  if (value < 1000) return `${formatNumber(value, 1)} km`;
  return `${formatNumber(value, 0)} km`;
}

function formatLuminosity(value) {
  if (value === null) return "keine Sternleuchtkraft";
  if (value === 0) return "0 L Sonne";
  if (value < 0.01) return `${formatNumber(value, 4)} L Sonne`;
  if (value < 1) return `${formatNumber(value, 3)} L Sonne`;
  if (value < 1000) return `${formatNumber(value, 1)} L Sonne`;
  if (value < 1_000_000) return `${formatNumber(value / 1000, 1)} Tsd. L Sonne`;
  return `${formatNumber(value / 1_000_000, 1)} Mio. L Sonne`;
}

function formatCompact(value) {
  if (value >= 1_000_000) return `${formatNumber(value / 1_000_000, 1)} Mio.`;
  if (value >= 1_000) return `${formatNumber(value / 1_000, 1)} Tsd.`;
  if (value >= 10) return formatNumber(value, 0);
  if (value >= 1) return formatNumber(value, 1);
  return formatNumber(value, 3);
}

function getPlanetSize(diameterEarth) {
  return Math.max(14, Math.min(92, 12 + Math.log2(diameterEarth + 1) * 20));
}

function getBlackHoleRadiusKm(mass) {
  return Math.max(3, mass * schwarzschildRadiusPerSolarMassKm);
}

function getCompactRemnantRadiusKm(mass, phaseKey) {
  if (phaseKey === "blackHole") return getBlackHoleRadiusKm(mass);
  if (phaseKey === "neutronStar") return neutronStarRadiusKm;
  return null;
}

function getScaleStarLabel(radiusSolar, phaseKey) {
  const remnantRadiusKm = getCompactRemnantRadiusKm(currentMass, phaseKey);

  if (phaseKey === "cloud") {
    return "kalte Gaswolke, keine feste Oberflaeche";
  }

  if (phaseKey === "planetaryNebula") {
    return "Nebelhuelle und heisser Restkern";
  }

  if (phaseKey === "supernova") {
    return "expandierende Explosionshuelle";
  }

  if (phaseKey === "blackHole") {
    return `Ereignishorizont ca. ${formatKilometers(remnantRadiusKm * 2)} Durchmesser`;
  }

  if (phaseKey === "neutronStar") {
    return `Neutronenstern ca. ${formatKilometers(remnantRadiusKm * 2)} Durchmesser`;
  }

  return `${formatNumber(radiusSolar, radiusSolar < 0.1 ? 4 : 1)} Sonnenradien`;
}

function getScaleStarTitle(phaseKey) {
  if (phaseKey === "cloud") return "Molekuelwolke";
  if (phaseKey === "protostar") return "Protostern";
  if (phaseKey === "redDwarf") return "Roter Zwerg";
  if (phaseKey === "redGiant") return "Roter Riese";
  if (phaseKey === "supergiant") return "Superriese";
  if (phaseKey === "advancedShells") return "Zwiebelschalen";
  if (phaseKey === "planetaryNebula") return "Planetarischer Nebel";
  if (phaseKey === "whiteDwarf") return "Weisser Zwerg";
  if (phaseKey === "supernova") return "Supernova";
  if (phaseKey === "blackHole") return "Schwarzes Loch";
  if (phaseKey === "neutronStar") return "Neutronenstern";
  return "Aktueller Stern";
}

function getComparisonObjectName(phaseKey) {
  if (phaseKey === "cloud") return "Wolke";
  if (phaseKey === "protostar") return "Protostern";
  if (phaseKey === "redDwarf") return "Roter Zwerg";
  if (phaseKey === "redGiant") return "Roter Riese";
  if (phaseKey === "supergiant") return "Superriese";
  if (phaseKey === "advancedShells") return "Ueberriesenhuelle";
  if (phaseKey === "planetaryNebula") return "Nebelhuelle";
  if (phaseKey === "whiteDwarf") return "Weisser Zwerg";
  if (phaseKey === "supernova") return "Explosionshuelle";
  if (phaseKey === "blackHole") return "Ereignishorizont";
  if (phaseKey === "neutronStar") return "Neutronenstern";
  return "Stern";
}

function getComparisonTargetText(phaseKey) {
  if (phaseKey === "cloud") return "der Wolke";
  if (phaseKey === "protostar") return "dem Protostern";
  if (phaseKey === "redDwarf") return "dem Roten Zwerg";
  if (phaseKey === "redGiant") return "dem Roten Riesen";
  if (phaseKey === "supergiant") return "dem Superriesen";
  if (phaseKey === "advancedShells") return "der Ueberriesenhuelle";
  if (phaseKey === "planetaryNebula") return "der Nebelhuelle";
  if (phaseKey === "whiteDwarf") return "dem Weissen Zwerg";
  if (phaseKey === "supernova") return "der Explosionshuelle";
  if (phaseKey === "blackHole") return "dem Ereignishorizont";
  if (phaseKey === "neutronStar") return "dem Neutronenstern";
  return "dem Stern";
}

function getStageTemperatureText(phaseKey, temperature) {
  if (phaseKey === "blackHole") return "keine Oberflaeche";
  if (phaseKey === "cloud") return `${temperature.toLocaleString("de-DE")} K Gas`;
  if (phaseKey === "supernova") return "Explosionsfront";
  if (phaseKey === "planetaryNebula") return `${temperature.toLocaleString("de-DE")} K Restkern`;
  if (phaseKey === "neutronStar") return `${temperature.toLocaleString("de-DE")} K Restwaerme`;
  return `${temperature.toLocaleString("de-DE")} K`;
}

function getStageRadiusText(phaseKey, radiusSolar, mass) {
  if (phaseKey === "cloud") {
    return "Ausdehnung einer Gaswolke, kein Sternradius";
  }

  if (phaseKey === "blackHole") {
    return `Ereignishorizont-Radius ca. ${formatKilometers(getBlackHoleRadiusKm(mass))}`;
  }

  if (phaseKey === "neutronStar") {
    return `Radius ca. ${formatKilometers(neutronStarRadiusKm)}`;
  }

  if (phaseKey === "planetaryNebula") {
    return `Nebelhuelle ca. ${formatNumber(radiusSolar, 1)} Sonnenradien`;
  }

  if (phaseKey === "supernova") {
    return `Explosionshuelle ca. ${formatNumber(radiusSolar, 0)} Sonnenradien`;
  }

  return `Radius ca. ${formatNumber(radiusSolar, radiusSolar < 0.1 ? 4 : 1)} Sonnenradien`;
}

function getPhysicalDiameterEarth(radiusSolar, phaseKey, mass) {
  const remnantRadiusKm = getCompactRemnantRadiusKm(mass, phaseKey);
  if (remnantRadiusKm) {
    return (remnantRadiusKm * 2) / earthDiameterKm;
  }

  return Math.max(0.0001, radiusSolar * 109.2);
}

function getRealisticEarthScale(radiusSolar, phaseKey) {
  if (phaseKey === "blackHole" || phaseKey === "neutronStar") return 5.5;

  const starDiameterEarth = Math.max(0.001, radiusSolar * 109.2);
  return Math.min(6, 260 / starDiameterEarth);
}

function getPlanetDisplaySize(diameterEarth) {
  if (comparisonScaleMode === "compact") {
    return getPlanetSize(diameterEarth);
  }

  return Math.max(2, Math.min(120, diameterEarth * currentEarthPixelScale));
}

function getComparisonStarSize(radiusSolar, phaseKey) {
  if (phaseKey === "blackHole") return 66;
  if (phaseKey === "neutronStar") return 58;
  const diameterEarth = Math.max(0.001, radiusSolar * 109.2);

  if (comparisonScaleMode === "realistic") {
    return Math.max(24, Math.min(360, diameterEarth * getRealisticEarthScale(radiusSolar, phaseKey)));
  }

  return Math.max(64, Math.min(310, 58 + Math.log10(diameterEarth + 1) * 82));
}

function getVisibleTrueScaleSize(trueSizePx) {
  return clamp(trueSizePx, 2.5, 28);
}

function getPlanetByName(name) {
  return planetData.find((planet) => planet.name === name) || planetData[2];
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function initializePlanetPhysics(planet) {
  planet.vx ??= 0;
  planet.vy ??= 0;
  planet.heat ??= 0;
  planet.deformation ??= 0;
  planet.swallowed ??= false;
  planet.status ??= "stabil";
  planet.rotation ??= 0;
  planet.orbit ??= null;
}

function getTimeline(mass) {
  if (mass < 0.8) {
    return [
      { key: "cloud", start: 0, end: 3 },
      { key: "protostar", start: 3, end: 8 },
      { key: "redDwarf", start: 8, end: 92 },
      { key: "planetaryNebula", start: 92, end: 97 },
      { key: "whiteDwarf", start: 97, end: 100 }
    ];
  }

  if (mass < 8) {
    return [
      { key: "cloud", start: 0, end: 3 },
      { key: "protostar", start: 3, end: 8 },
      { key: "main", start: 8, end: 70 },
      { key: "redGiant", start: 70, end: 84 },
      { key: "planetaryNebula", start: 84, end: 92 },
      { key: "whiteDwarf", start: 92, end: 100 }
    ];
  }

  return [
    { key: "cloud", start: 0, end: 3 },
    { key: "protostar", start: 3, end: 8 },
    { key: "main", start: 8, end: 54 },
    { key: "supergiant", start: 54, end: 72 },
    { key: "advancedShells", start: 72, end: 86 },
    { key: "supernova", start: 86, end: 94 },
    { key: mass >= 20 ? "blackHole" : "neutronStar", start: 94, end: 100 }
  ];
}

function getCurrentSegment(mass, agePercent) {
  const timeline = getTimeline(mass);
  return timeline.find((segment) => agePercent >= segment.start && agePercent < segment.end) || timeline[timeline.length - 1];
}

function getPalette(phaseKey, mass) {
  if (phaseKey === "main" && mass >= 2) return phasePalettes.blueMain;
  if (phaseKey === "redDwarf") return phasePalettes.redGiant;
  if (phaseKey === "whiteDwarf" || phaseKey === "neutronStar" || phaseKey === "blackHole") return phasePalettes.remnant;
  return phasePalettes[phaseKey] || phasePalettes.main;
}

function getTemperature(mass, phaseKey) {
  let temperature = 5800 * Math.pow(mass, 0.48);

  if (phaseKey === "cloud") temperature = 25;
  if (phaseKey === "protostar") temperature *= 0.65;
  if (phaseKey === "redDwarf") temperature = 3200 + mass * 1200;
  if (phaseKey === "redGiant") temperature *= 0.58;
  if (phaseKey === "supergiant") temperature = clamp(3600 + mass * 32, 3800, 5200);
  if (phaseKey === "advancedShells") temperature = clamp(4000 + mass * 24, 4300, 5600);
  if (phaseKey === "planetaryNebula") temperature = 85000;
  if (phaseKey === "whiteDwarf") temperature = 22000;
  if (phaseKey === "supernova") temperature = 1_000_000_000;
  if (phaseKey === "neutronStar") temperature = 900000;
  if (phaseKey === "blackHole") temperature = 0;

  return Math.round(temperature);
}

function getRadius(mass, phaseKey) {
  let radius = Math.pow(mass, 0.8);

  if (phaseKey === "cloud") radius = 20000;
  if (phaseKey === "protostar") radius *= 2.2;
  if (phaseKey === "redDwarf") radius = Math.max(0.18, mass * 0.8);
  if (phaseKey === "redGiant") radius *= 55;
  if (phaseKey === "supergiant") radius *= 70;
  if (phaseKey === "advancedShells") radius *= 85;
  if (phaseKey === "planetaryNebula") radius *= 180;
  if (phaseKey === "whiteDwarf") radius = 0.012;
  if (phaseKey === "supernova") radius *= 500;
  if (phaseKey === "neutronStar") radius = neutronStarRadiusKm / solarRadiusKm;
  if (phaseKey === "blackHole") radius = getBlackHoleRadiusKm(mass) / solarRadiusKm;

  return radius;
}

function getLuminosity(radiusSolar, temperature, phaseKey) {
  if (phaseKey === "cloud") return null;
  if (phaseKey === "blackHole") return null;
  if (phaseKey === "supernova") return null;

  const safeTemperature = Math.max(1, temperature);
  const luminosity = Math.pow(radiusSolar, 2) * Math.pow(safeTemperature / 5800, 4);
  return Math.max(0.000001, luminosity);
}

function getEffectiveMassSolar(mass, phaseKey) {
  if (phaseKey === "whiteDwarf" || phaseKey === "planetaryNebula") {
    return clamp(0.52 + Math.max(0, mass - 0.8) * 0.08, 0.5, 1.35);
  }

  if (phaseKey === "neutronStar") {
    return clamp(1.25 + Math.max(0, mass - 8) * 0.035, 1.25, 2.2);
  }

  if (phaseKey === "blackHole") {
    return clamp(mass * 0.35, 3, 15);
  }

  if (phaseKey === "supernova") {
    return clamp(mass * 0.8, 6, 30);
  }

  return mass;
}

function formatRelativeToSun(value) {
  if (value >= 1_000_000_000) return `${formatNumber(value / 1_000_000_000, 1)} Mrd. x Sonne`;
  if (value >= 1_000_000) return `${formatNumber(value / 1_000_000, 1)} Mio. x Sonne`;
  if (value >= 1_000) return `${formatNumber(value / 1_000, 1)} Tsd. x Sonne`;
  if (value >= 10) return `${formatNumber(value, 0)}x Sonne`;
  if (value >= 0.1) return `${formatNumber(value, 2)}x Sonne`;
  if (value < 0.0001) return `${value.toExponential(2).replace(".", ",")}x Sonne`;
  return `${formatNumber(value, 4)}x Sonne`;
}

function formatDensity(value) {
  if (value >= 1_000_000_000_000) return `${formatNumber(value / 1_000_000_000_000, 1)} Bio. g/cm3`;
  if (value >= 1_000_000_000) return `${formatNumber(value / 1_000_000_000, 1)} Mrd. g/cm3`;
  if (value >= 1_000_000) return `${formatNumber(value / 1_000_000, 1)} Mio. g/cm3`;
  if (value >= 1_000) return `${formatNumber(value / 1_000, 1)} Tsd. g/cm3`;
  if (value >= 0.001) return `${formatNumber(value, value < 0.1 ? 4 : 2)} g/cm3`;
  return `${value.toExponential(2).replace(".", ",")} g/cm3`;
}

function formatAstronomicalUnits(value) {
  if (value < 0.01) return formatNumber(value, 4);
  if (value < 1) return formatNumber(value, 2);
  if (value < 100) return formatNumber(value, 1);
  return formatNumber(value, 0);
}

function getHabitableZoneText(luminosity, phaseKey) {
  if (["cloud", "protostar"].includes(phaseKey)) return "Bewohnbare Zone: noch nicht stabil";
  if (phaseKey === "planetaryNebula") return "Bewohnbare Zone: Nebelphase, nicht stabil";
  if (phaseKey === "supernova") return "Bewohnbare Zone: durch Explosion zerstoert";
  if (phaseKey === "neutronStar") return "Bewohnbare Zone: starke Strahlung";
  if (phaseKey === "blackHole") return "Bewohnbare Zone: keine Sternstrahlung";
  if (!Number.isFinite(luminosity) || luminosity <= 0) return "Bewohnbare Zone: nicht bestimmbar";

  const innerAu = Math.sqrt(luminosity / 1.1);
  const outerAu = Math.sqrt(luminosity / 0.53);
  const suffix = phaseKey === "whiteDwarf"
    ? " (Restwaerme)"
    : ["redGiant", "supergiant", "advancedShells"].includes(phaseKey)
      ? " (wandert schnell)"
      : "";

  return `Bewohnbare Zone: ${formatAstronomicalUnits(innerAu)} bis ${formatAstronomicalUnits(outerAu)} AU${suffix}`;
}

function getFusionState(phaseKey) {
  const states = {
    cloud: { label: "Keine Fusion", meter: 3 },
    protostar: { label: "Gravitationsenergie", meter: 18 },
    main: { label: "Wasserstofffusion", meter: 52 },
    redDwarf: { label: "langsame H-Fusion", meter: 34 },
    redGiant: { label: "Schalenbrennen", meter: 66 },
    supergiant: { label: "mehrstufige Fusion", meter: 82 },
    advancedShells: { label: "Fusion bis Eisen", meter: 96 },
    planetaryNebula: { label: "Fusion beendet", meter: 10 },
    whiteDwarf: { label: "Restwaerme", meter: 7 },
    supernova: { label: "Kernkollaps", meter: 100 },
    neutronStar: { label: "Restwaerme / Pulsar", meter: 12 },
    blackHole: { label: "Keine Kernfusion", meter: 0 }
  };

  return states[phaseKey] || states.main;
}

function getLogMeterValue(value, minimumPower, maximumPower) {
  if (!Number.isFinite(value) || value <= 0) return 0;
  const normalized = (Math.log10(value) - minimumPower) / (maximumPower - minimumPower);
  return clamp(normalized * 100, 3, 100);
}

function updateDiagnostics(mass, radiusSolar, temperature, phaseKey) {
  const effectiveMass = getEffectiveMassSolar(mass, phaseKey);
  const luminosity = getLuminosity(radiusSolar, temperature, phaseKey);
  const hasSurface = !["cloud", "planetaryNebula", "supernova", "blackHole"].includes(phaseKey);
  const gravityRelative = effectiveMass / Math.pow(Math.max(radiusSolar, 0.0000001), 2);
  const density = solarMeanDensity * effectiveMass / Math.pow(Math.max(radiusSolar, 0.0000001), 3);
  const escapeVelocity = phaseKey === "blackHole"
    ? speedOfLightKmS
    : solarEscapeVelocityKmS * Math.sqrt(effectiveMass / Math.max(radiusSolar, 0.0000001));
  const fusionState = getFusionState(phaseKey);

  if (hasSurface) {
    surfaceGravityValue.textContent = formatRelativeToSun(gravityRelative);
    surfaceGravityDetail.textContent = ["redGiant", "supergiant", "advancedShells"].includes(phaseKey)
      ? "Die weit aufgeblaehte Huelle senkt die Oberflaechengravitation"
      : ["whiteDwarf", "neutronStar"].includes(phaseKey)
        ? "Kompakter Reststern mit extrem starker Gravitation"
        : "An der sichtbaren Sternoberflaeche";
    surfaceGravityMeter.style.setProperty("--meter-fill", `${getLogMeterValue(gravityRelative, -4, 10)}%`);
  } else {
    surfaceGravityValue.textContent = phaseKey === "blackHole" ? "extrem" : "nicht definiert";
    surfaceGravityDetail.textContent = phaseKey === "blackHole"
      ? "Am Ereignishorizont gibt es keine ruhende Oberflaeche"
      : "Dieser Zustand besitzt keine feste Sternoberflaeche";
    surfaceGravityMeter.style.setProperty("--meter-fill", phaseKey === "blackHole" ? "100%" : "0%");
  }

  if (phaseKey === "blackHole") {
    densityValue.textContent = "keine Materiedichte";
    densityDetail.textContent = "Masse ist hinter dem Ereignishorizont konzentriert";
    densityMeter.style.setProperty("--meter-fill", "100%");
  } else {
    densityValue.textContent = formatDensity(density);
    densityDetail.textContent = phaseKey === "cloud"
      ? "Vereinfachter Mittelwert fuer den dichten Wolkenkern"
      : phaseKey === "supernova"
        ? "Faellt schnell, waehrend die Explosionshuelle expandiert"
        : "Masse verteilt auf das dargestellte Volumen";
    densityMeter.style.setProperty("--meter-fill", `${getLogMeterValue(density, -15, 15)}%`);
  }

  escapeVelocityValue.textContent = phaseKey === "blackHole"
    ? `${formatNumber(speedOfLightKmS, 0)} km/s`
    : `${formatNumber(Math.min(escapeVelocity, speedOfLightKmS), 0)} km/s`;
  escapeVelocityDetail.textContent = phaseKey === "blackHole"
    ? "Am Horizont entspricht sie der Lichtgeschwindigkeit"
    : phaseKey === "supernova"
      ? "Momentwert vor der weiter expandierenden Schockfront"
      : "Noetig, um der Gravitation zu entkommen";
  escapeVelocityMeter.style.setProperty("--meter-fill", `${getLogMeterValue(Math.min(escapeVelocity, speedOfLightKmS), 0, Math.log10(speedOfLightKmS))}%`);

  fusionStateValue.textContent = fusionState.label;
  fusionStateDetail.textContent = getHabitableZoneText(luminosity, phaseKey);
  fusionStateMeter.style.setProperty("--meter-fill", `${fusionState.meter}%`);
}

function getHrComment(phaseKey, luminosity) {
  if (phaseKey === "cloud") {
    return "Eine Molekuelwolke ist noch kein Stern. Sie hat keine Sternoberflaeche und wird deshalb als Vorstufe ausserhalb der normalen HR-Klassen markiert.";
  }

  if (phaseKey === "protostar") {
    return "Ein Protostern ist noch nicht stabil auf der Hauptreihe. Er wandert erst in Richtung Hauptreihe, wenn die Wasserstofffusion einsetzt.";
  }

  if (phaseKey === "blackHole") {
    return "Ein Schwarzes Loch hat keine Sternoberflaeche und keine eigene Sternleuchtkraft. Im HR-Diagramm ist es deshalb kein normaler Punkt.";
  }

  if (phaseKey === "neutronStar") {
    return "Ein Neutronenstern ist ein kompakter Sternrest nach der Supernova. Er kann sehr heiss sein, ist aber kein normaler Fusionsstern mehr.";
  }

  if (phaseKey === "whiteDwarf") {
    return "Weisse Zwerge sind heiss, aber klein. Darum stehen sie unten links: hohe Temperatur, geringe Leuchtkraft.";
  }

  if (phaseKey === "supergiant") {
    return "Der Superriese ist ein echter HR-Punkt: kuehle bis maessig warme Oberflaeche, aber wegen des riesigen Radius sehr hohe Leuchtkraft im Ueberriesenbereich.";
  }

  if (phaseKey === "advancedShells") {
    return "Das Zwiebelschalenmodell passiert tief im Inneren eines massereichen, aufgeblaehten Sterns. Aussen bleibt er im hellen Ueberriesenbereich des HR-Diagramms.";
  }

  if (phaseKey === "redGiant") {
    return "Riesensterne sind kuehler an der Oberflaeche, aber durch ihren riesigen Radius sehr leuchtkraeftig.";
  }

  if (phaseKey === "planetaryNebula") {
    return "Beim planetarischen Nebel sieht man Nebelgas und einen heissen Restkern. Der Marker zeigt deshalb den Restkern/Nebel-Zustand, nicht einen normalen Stern.";
  }

  if (phaseKey === "supernova") {
    return "Eine Supernova ist keine stabile Sternoberflaeche mehr. Sie wird deshalb ausserhalb der normalen HR-Tabelle markiert, statt als Sternklasse einsortiert.";
  }

  if (luminosity > 1000) {
    return "Der Stern ist sehr hell und heiss. Er liegt weit oben auf der massereichen Hauptreihe.";
  }

  return "Auf der Hauptreihe gilt grob: heissere Sterne leuchten staerker, kuehlere Sterne schwacher.";
}

function getInfo(mass, ageYears, lifetimeYears, phaseKey) {
  const phase = phaseInfo[phaseKey];
  const speedText = mass >= 8
    ? "Bei dieser Masse wird der Brennstoff im Kern extrem schnell verbraucht."
    : mass < 0.8
      ? "Dieser Stern brennt so langsam, dass seine Lebensdauer weit ueber dem heutigen Alter des Universums liegt."
      : "Bei sonnenaehnlicher Masse verlaeuft die Entwicklung ueber Milliarden Jahre.";

  return `Dieser Stern hat ${formatNumber(mass, 2)} Sonnenmassen. Er ist jetzt etwa ${formatYears(ageYears)} alt und befindet sich in der Phase: ${phase.name}. Die vereinfachte Gesamtlebensdauer betraegt etwa ${formatYears(lifetimeYears)}. ${speedText}`;
}

function updateTimeline(timeline, agePercent, lifetimeYears, phaseKey) {
  timelineSegments.innerHTML = "";
  phaseLegend.innerHTML = "";

  timeline.forEach((segment) => {
    const phase = phaseInfo[segment.key];
    const node = document.createElement("span");
    node.className = "timeline-segment";
    node.dataset.label = phase.short;
    node.title = phase.name;
    node.style.width = `${segment.end - segment.start}%`;
    node.style.setProperty("--segment-color", phase.color);
    timelineSegments.appendChild(node);

    const chip = document.createElement("button");
    chip.className = "phase-chip";
    chip.type = "button";
    chip.classList.toggle("is-current", segment.key === phaseKey);
    chip.textContent = phase.name;
    chip.title = `${phase.name} zeigen`;
    chip.style.setProperty("--chip-color", phase.color);
    chip.addEventListener("click", () => {
      stopTimelapse();
      ageSlider.value = ((segment.start + segment.end) / 2).toFixed(1);
      update();
    });
    phaseLegend.appendChild(chip);
  });

  ageFill.style.width = `${agePercent}%`;
  timelineMarker.style.left = `${agePercent}%`;

  const mainStart = timeline.find((segment) => segment.key === "main" || segment.key === "redDwarf");
  const mainAge = mainStart ? formatYears(lifetimeYears * (mainStart.start / 100)) : "kurz nach Geburt";

  timelineLabels.innerHTML = "";
  [
    "0 Jahre",
    `Hauptreihe ab ${mainAge}`,
    `Ende nach ${formatYears(lifetimeYears)}`
  ].forEach((label) => {
    const node = document.createElement("span");
    node.textContent = label;
    timelineLabels.appendChild(node);
  });
}

function updateShells(phaseKey) {
  const phase = phaseInfo[phaseKey];
  const colors = [
    "#cf4d45",
    "#f77f3f",
    "#ffc95b",
    "#8fca6b",
    "#8dd6df",
    "#596471",
    "#15181d"
  ];

  shellTitle.textContent = phase.shellTitle;
  shellDescription.textContent = phase.shellDescription;
  shellStack.innerHTML = "";

  phase.shellLayers.forEach((layer, index) => {
    const ring = document.createElement("div");
    const label = document.createElement("span");
    const ringCount = phase.shellLayers.length;
    const size = ringCount === 1 ? 82 : 100 - index * (74 / Math.max(1, ringCount - 1));
    const labelTop = ringCount === 1 ? 50 : 8 + index * (84 / Math.max(1, ringCount - 1));

    ring.className = "shell-ring";
    ring.style.setProperty("--ring-size", `${Math.max(24, size)}%`);
    ring.style.setProperty("--ring-color", colors[index] || "#30343b");
    ring.style.setProperty("--ring-text", index >= ringCount - 2 ? "#fff8d8" : "#101216");
    ring.style.zIndex = index + 1;

    label.className = "shell-label";
    label.textContent = layer;
    label.style.setProperty("--label-top", `${labelTop}%`);
    label.style.setProperty("--label-color", colors[index] || "#30343b");

    shellStack.appendChild(ring);
    shellStack.appendChild(label);
  });

  shellList.innerHTML = "";
  phase.facts.forEach((fact) => {
    const item = document.createElement("li");
    item.textContent = fact;
    shellList.appendChild(item);
  });
}

function updateStarVisual(mass, phaseKey) {
  const radius = getRadius(mass, phaseKey);
  const palette = getPalette(phaseKey, mass);
  const visualScale = ["whiteDwarf", "neutronStar", "blackHole"].includes(phaseKey)
    ? 0.44
    : Math.max(0.58, Math.min(1.9, Math.pow(radius, 0.16)));

  currentPalette = palette;
  currentPhaseKey = phaseKey;
  currentMass = mass;

  star.className = "star";
  star.classList.add(`is-${phaseKey}`);
  if (phaseKey === "main" && mass >= 2) {
    star.classList.add("is-blue-main");
  }

  star.style.setProperty("--star-scale", visualScale);
  star.style.setProperty("--star-hot", palette.hot);
  star.style.setProperty("--star-mid", palette.mid);
  star.style.setProperty("--star-cool", palette.cool);
  star.style.setProperty("--star-rim", palette.rim);
  star.style.setProperty("--star-glow", palette.glow);
  const phaseShadow = {
    blackHole: "0 0 16px rgba(141, 214, 223, 0.42), 0 0 86px rgba(0, 0, 0, 0.9), inset 0 0 34px rgba(0, 0, 0, 0.96)",
    neutronStar: "0 0 26px rgba(141, 214, 223, 0.9), 0 0 92px rgba(141, 214, 223, 0.28), inset -14px -18px 28px rgba(0, 0, 0, 0.46)",
    whiteDwarf: "0 0 26px rgba(245, 241, 232, 0.84), 0 0 86px rgba(141, 214, 223, 0.26), inset -14px -18px 28px rgba(0, 0, 0, 0.32)",
    supernova: "0 0 44px rgba(255, 241, 168, 0.95), 0 0 140px rgba(207, 77, 69, 0.68)"
  }[phaseKey];
  star.style.boxShadow = phaseShadow || `0 0 32px ${palette.glow}, 0 0 92px rgba(247, 127, 63, 0.5)`;
}

function updateLessons(mass, phaseKey, lifetimeYears) {
  massLesson.textContent = mass >= 8
    ? "Der Kern ist so stark zusammengedrueckt, dass Fusion sehr schnell laeuft. Deshalb lebt ein massereicher Stern nur Millionen Jahre."
    : mass < 0.8
      ? "Ein Roter Zwerg nutzt seinen Brennstoff langsam und gruendlich. Darum kann er hunderte Milliarden Jahre leuchten."
      : "Die Sonne ist ein Mittelweg: genug Masse fuer stabile Fusion, aber nicht so viel, dass sie ihren Vorrat sofort verbraucht.";

  endingLesson.textContent = mass >= 20
    ? "Dieser Stern endet im Modell als Schwarzes Loch, nachdem der Kern kollabiert und die Huelle abgestossen wurde."
    : mass >= 8
      ? "Nach der Supernova bleibt ein Neutronenstern zurueck: winzig, heiss und unglaublich dicht."
      : "Nach Riesenphase und planetarischem Nebel bleibt ein Weisser Zwerg zurueck, der langsam abkuehlt.";

  timelineLesson.textContent = `Die komplette Entwicklung ist hier auf 100 Prozent gestaucht. Bei dieser Masse entspricht das etwa ${formatYears(lifetimeYears)} echter Sternzeit. Aktuell sichtbar: ${phaseInfo[phaseKey].name}.`;
  phaseHint.textContent = mass >= 20
    ? "Bei dieser Masse endet die Timeline mit Supernova und Schwarzem Loch. Nutze die Buttons, um direkt dorthin zu springen."
    : mass >= 8
      ? "Bei dieser Masse endet die Timeline mit Supernova und Neutronenstern. Fuer ein Schwarzes Loch waehle mindestens 20 Sonnenmassen."
      : "Supernova und Schwarzes Loch entstehen in diesem Modell nur bei massereichen Sternen. Waehle den massereichen Stern oder den Button Schwarzes Loch zeigen.";
}

function getHrXFromTemperature(temperature) {
  const value = clamp(temperature, hrTemperatureStops[hrTemperatureStops.length - 1], hrTemperatureStops[0]);
  const step = (hrPlotBounds.right - hrPlotBounds.left) / (hrTemperatureStops.length - 1);

  for (let index = 0; index < hrTemperatureStops.length - 1; index++) {
    const hot = hrTemperatureStops[index];
    const cool = hrTemperatureStops[index + 1];

    if (value <= hot && value >= cool) {
      const ratio = (hot - value) / (hot - cool);
      return hrPlotBounds.left + (index + ratio) * step;
    }
  }

  return value > hrTemperatureStops[0] ? hrPlotBounds.left : hrPlotBounds.right;
}

function getHrYFromLuminosity(luminosity) {
  const logLuminosity = Math.log10(Math.max(0.0001, luminosity ?? 0.0001));
  const normalized = (6 - clamp(logLuminosity, -4, 6)) / 10;
  return hrPlotBounds.top + normalized * (hrPlotBounds.bottom - hrPlotBounds.top);
}

function getHrBadge(phaseKey, specialState) {
  if (specialState) return specialState.badge;
  if (phaseKey === "supergiant") return "HR-Position: Ueberriesenbereich";
  if (phaseKey === "advancedShells") return "HR-Position: heller Ueberriese";
  if (phaseKey === "redGiant") return "HR-Position: Riesenast";
  if (phaseKey === "whiteDwarf") return "HR-Position: Weisser-Zwerg-Bereich";
  return "HR-Position: normale Sternoberflaeche";
}

function updateHrDiagram(mass, temperature, radiusSolar, phaseKey) {
  const luminosity = getLuminosity(radiusSolar, temperature, phaseKey);
  const phase = phaseInfo[phaseKey];
  const specialStates = {
    cloud: {
      x: 84,
      y: 86,
      badge: "Vorstufe: noch kein Stern",
      markerLabel: "Wolke",
      temperatureText: `${temperature.toLocaleString("de-DE")} K Gas`,
      luminosityText: "keine Sternleuchtkraft",
      radiusText: "Gaswolke, kein Sternradius",
      className: "is-nonstellar"
    },
    protostar: {
      x: 74,
      y: 44,
      badge: "Protostern: unterwegs zur Hauptreihe",
      markerLabel: "Proto",
      className: "is-prestellar"
    },
    planetaryNebula: {
      x: 18,
      y: 34,
      badge: "Nebel + heisser Restkern",
      markerLabel: "Nebel",
      luminosityText: "Nebel + Restkern, nicht direkt vergleichbar",
      radiusText: "Nebelhuelle, kein Sternradius",
      className: "is-nebula"
    },
    supernova: {
      x: 50,
      y: 7,
      badge: "Explosion: keine stabile HR-Position",
      markerLabel: "SN",
      temperatureText: "Explosionsfront, keine Sternoberflaeche",
      luminosityText: "kurz extrem hell, nicht als Sternleuchtkraft",
      radiusText: "expandierende Huelle, kein Sternradius",
      className: "is-off-chart"
    },
    neutronStar: {
      x: 14,
      y: 78,
      badge: "Kompakter Rest: keine normale Sternklasse",
      markerLabel: "Neutron",
      temperatureText: "extrem heiss, kein Hauptreihenstern",
      luminosityText: "Restwaerme statt stabiler Sternleuchtkraft",
      radiusText: `${formatKilometers(neutronStarRadiusKm)} Radius`,
      className: "is-compact-remnant"
    },
    blackHole: {
      x: 50,
      y: 18,
      badge: "Kein HR-Punkt: keine Sternoberflaeche",
      markerLabel: "kein HR",
      temperatureText: "keine Oberflaeche",
      luminosityText: "keine eigene Sternleuchtkraft",
      radiusText: `${formatKilometers(getBlackHoleRadiusKm(mass))} Ereignishorizont-Radius`,
      className: "is-nonstellar"
    }
  };
  const specialState = specialStates[phaseKey] || null;
  const x = specialState ? specialState.x : getHrXFromTemperature(temperature);
  const y = specialState ? specialState.y : getHrYFromLuminosity(luminosity);

  hrMarker.style.setProperty("--hr-x", `${x}%`);
  hrMarker.style.setProperty("--hr-y", `${y}%`);
  hrMarker.classList.toggle("is-remnant", ["whiteDwarf", "neutronStar", "blackHole"].includes(phaseKey));
  hrMarker.classList.toggle("is-explosive", phaseKey === "supernova");
  hrMarker.classList.toggle("is-off-chart", specialState?.className === "is-off-chart");
  hrMarker.classList.toggle("is-nonstellar", specialState?.className === "is-nonstellar");
  hrMarker.classList.toggle("is-prestellar", specialState?.className === "is-prestellar");
  hrMarker.classList.toggle("is-nebula", specialState?.className === "is-nebula");
  hrMarker.classList.toggle("is-compact-remnant", specialState?.className === "is-compact-remnant");
  hrChart.classList.toggle("is-special-phase", Boolean(specialState));
  hrModeBadge.textContent = getHrBadge(phaseKey, specialState);
  hrMarkerLabel.textContent = specialState?.markerLabel || phase.short;
  hrTitle.textContent = phase.name;
  hrText.textContent = getHrComment(phaseKey, luminosity);
  hrTemperature.textContent = specialState?.temperatureText || `${temperature.toLocaleString("de-DE")} K`;
  hrLuminosity.textContent = specialState?.luminosityText || formatLuminosity(luminosity);
  hrRadius.textContent = specialState?.radiusText || (getCompactRemnantRadiusKm(mass, phaseKey)
    ? `${formatKilometers(getCompactRemnantRadiusKm(mass, phaseKey))} Radius`
    : `${formatNumber(radiusSolar, radiusSolar < 0.1 ? 4 : 1)} R Sonne`);
}

function createSeededRandom(seed = 42) {
  let state = seed;

  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function getHrPointColor(x) {
  if (x < 18) return "#b7ceff";
  if (x < 32) return "#e8f0ff";
  if (x < 48) return "#fff7b4";
  if (x < 66) return "#ffc45a";
  return "#ff5b32";
}

function addHrPoint(x, y, size, color) {
  const point = document.createElement("span");
  point.className = "hr-star-point";
  point.style.setProperty("--point-x", `${clamp(x, 8, 92)}%`);
  point.style.setProperty("--point-y", `${clamp(y, 7, 92)}%`);
  point.style.setProperty("--point-size", `${size}px`);
  point.style.setProperty("--point-color", color);
  hrStarField.appendChild(point);
}

function renderHrStarField() {
  if (!hrStarField || hrStarField.children.length) return;

  const random = createSeededRandom(9);

  for (let index = 0; index < 250; index++) {
    const x = 9 + index * (82 / 249);
    const y = 18 + x * 0.72 + (random() - 0.5) * 9;
    addHrPoint(x, y, 2 + random() * 1.5, getHrPointColor(x));
  }

  for (let index = 0; index < 64; index++) {
    const x = 52 + random() * 26;
    const y = 12 + random() * 34;
    addHrPoint(x, y, 2.2 + random() * 1.8, getHrPointColor(x));
  }

  for (let index = 0; index < 48; index++) {
    const x = 14 + random() * 28;
    const y = 70 + random() * 20;
    addHrPoint(x, y, 1.8 + random() * 1.3, "#dceaff");
  }

  for (let index = 0; index < 30; index++) {
    const x = 48 + random() * 26;
    const y = 43 + random() * 18;
    addHrPoint(x, y, 2 + random() * 1.5, getHrPointColor(x));
  }
}

function updatePresetState(mass) {
  presetButtons.forEach((button) => {
    const presetMass = Number(button.dataset.mass);
    button.classList.toggle("is-active", Math.abs(presetMass - mass) < 0.05);
  });
}

function updateComparisonTimeReadouts() {
  const speed = Number(comparisonSpeedSlider.value);
  const simulatedRate = comparisonYearsPerSecond * speed;
  const stateText = physicsRunning ? "Laeuft" : "Pausiert";
  const timeText = formatSimulatedYears(comparisonElapsedYears);
  const lightText = formatLightYears(comparisonElapsedYears);

  comparisonSpeedValue.textContent = `${formatNumber(speed, 1)}x`;
  comparisonTimeReadout.textContent = `${timeText} / ${lightText}`;
  comparisonTimeStatus.textContent = `${stateText}: Sim-Zeit ${timeText}, Lichtweg ${lightText}. 1 echte Sekunde = ${formatNumber(simulatedRate, 2)} simulierte Jahre.`;
}

function getComparisonOrbitSignature() {
  return `${currentPhaseKey}-${comparisonScaleMode}-${currentMass.toFixed(2)}-${currentRadiusSolar.toFixed(5)}`;
}

function hasActiveOrbits() {
  return planetData.some((planet) => planet.orbit && !planet.swallowed);
}

function getComparisonPhysicsProfile(phaseKey, mass, starRadiusPercent) {
  const normalSwallow = Math.max(5.5, starRadiusPercent * 0.82);
  const normalTidal = Math.max(12, starRadiusPercent + 8);
  const base = {
    phaseKey,
    starRadiusPercent,
    isBlackHole: phaseKey === "blackHole",
    isNeutronStar: phaseKey === "neutronStar",
    isCompactRemnant: phaseKey === "blackHole" || phaseKey === "neutronStar",
    isCloud: phaseKey === "cloud",
    isNebula: phaseKey === "planetaryNebula",
    isSupernova: phaseKey === "supernova",
    gravityStrength: clamp(7 + mass * 5, 8, 120),
    tidalRange: normalTidal,
    swallowRange: normalSwallow,
    heatFactor: 0.45,
    deformationFactor: 0.55,
    orbitDecay: 0,
    orbitExpansion: 0,
    orbitStatus: "stabile Umlaufbahn",
    heatedStatus: "erhitzte Umlaufbahn",
    deformedStatus: "stark verformt",
    fallingStatus: "faellt langsam nach innen",
    swallowedStatus: "in der Sternhuelle verdampft",
    freeFallMultiplier: 14
  };

  if (phaseKey === "cloud") {
    return {
      ...base,
      gravityStrength: 7,
      tidalRange: 17,
      swallowRange: 3.2,
      heatFactor: 0.08,
      deformationFactor: 0.12,
      orbitExpansion: 0.015,
      orbitStatus: "treibt durch Gas und Staub",
      heatedStatus: "im Gas leicht erwaermt",
      deformedStatus: "durch Gasstroemung verschoben",
      fallingStatus: "treibt durch Gas und Staub",
      swallowedStatus: "in der Gaswolke verborgen",
      freeFallMultiplier: 4
    };
  }

  if (phaseKey === "planetaryNebula") {
    return {
      ...base,
      gravityStrength: 11,
      tidalRange: 20,
      swallowRange: 4.2,
      heatFactor: 0.28,
      deformationFactor: 0.22,
      orbitExpansion: 0.035,
      orbitStatus: "driftet durch die Nebelhuelle",
      heatedStatus: "durch Nebelhuelle erhitzt",
      deformedStatus: "vom Nebelstrom verschoben",
      fallingStatus: "driftet durch die Nebelhuelle",
      swallowedStatus: "im Nebel ueberstrahlt",
      freeFallMultiplier: 5
    };
  }

  if (phaseKey === "supernova") {
    return {
      ...base,
      gravityStrength: 0,
      tidalRange: 34,
      swallowRange: 2.8,
      heatFactor: 1.25,
      deformationFactor: 0.9,
      orbitExpansion: 1.45,
      orbitStatus: "von Schockwelle nach aussen getrieben",
      heatedStatus: "von Schockwelle nach aussen getrieben",
      deformedStatus: "von Schockwelle verformt",
      fallingStatus: "von Schockwelle nach aussen getrieben",
      swallowedStatus: "in der Explosion ueberstrahlt",
      freeFallMultiplier: 0
    };
  }

  if (phaseKey === "blackHole") {
    return {
      ...base,
      gravityStrength: 1250,
      tidalRange: 28,
      swallowRange: 6.4,
      heatFactor: 1.1,
      deformationFactor: 1.25,
      orbitDecay: 0.65,
      orbitStatus: "Spiralbahn zum Ereignishorizont",
      heatedStatus: "Akkretionsbahn erhitzt",
      deformedStatus: "durch Gezeitenkraefte zerrissen",
      fallingStatus: "faellt zum Ereignishorizont",
      swallowedStatus: "verschluckt am Ereignishorizont",
      freeFallMultiplier: 1
    };
  }

  if (phaseKey === "neutronStar") {
    return {
      ...base,
      gravityStrength: 720,
      tidalRange: 23,
      swallowRange: 4.8,
      heatFactor: 0.82,
      deformationFactor: 0.95,
      orbitDecay: 0.28,
      orbitStatus: "enge Bahn um den Neutronenstern",
      heatedStatus: "erhitzte Bahn um den Neutronenstern",
      deformedStatus: "durch Neutronenstern-Gezeiten verformt",
      fallingStatus: "faellt zum Neutronenstern",
      swallowedStatus: "auf den Neutronenstern gestuerzt",
      freeFallMultiplier: 3
    };
  }

  if (phaseKey === "whiteDwarf") {
    return {
      ...base,
      gravityStrength: 45,
      tidalRange: 11,
      swallowRange: 4.6,
      heatFactor: 0.4,
      deformationFactor: 0.45,
      orbitStatus: "enge Bahn um den Weissen Zwerg",
      heatedStatus: "vom Weissen Zwerg erhitzt",
      deformedStatus: "Gezeiten am Weissen Zwerg",
      fallingStatus: "faellt zum Weissen Zwerg",
      swallowedStatus: "auf den Weissen Zwerg gestuerzt",
      freeFallMultiplier: 12
    };
  }

  if (["redGiant", "supergiant", "advancedShells"].includes(phaseKey)) {
    return {
      ...base,
      gravityStrength: clamp(18 + mass * 5, 18, 160),
      tidalRange: Math.max(normalTidal, starRadiusPercent + 10),
      swallowRange: Math.max(normalSwallow, starRadiusPercent * 0.72),
      heatFactor: 0.52,
      deformationFactor: 0.5,
      orbitStatus: "weite Bahn am Huelle-Rand",
      heatedStatus: "von der Sternhuelle erhitzt",
      deformedStatus: "durch Sternwind verformt",
      fallingStatus: "sinkt Richtung Sternhuelle",
      swallowedStatus: "in der Sternhuelle verdampft",
      freeFallMultiplier: 10
    };
  }

  return base;
}

function getCurrentPhysicsProfile() {
  const rect = comparisonStage.getBoundingClientRect();
  const starSize = getComparisonStarSize(currentRadiusSolar, currentPhaseKey);
  const starRadiusPercent = (starSize / 2 / Math.max(1, rect.width)) * 100;
  return getComparisonPhysicsProfile(currentPhaseKey, currentMass, starRadiusPercent);
}

function getComparisonPhysicsProfileLabel(profile) {
  if (profile.isSupernova) return "Schockwellen-Auswurf";
  if (profile.isBlackHole) return "Spiralbahn am Ereignishorizont";
  if (profile.isNeutronStar) return "enge Reststernbahn";
  if (profile.isCloud) return "Gas- und Staubdrift";
  if (profile.isNebula) return "Nebelstroemung";
  if (profile.phaseKey === "whiteDwarf") return "kompakter Reststern";
  if (["redGiant", "supergiant", "advancedShells"].includes(profile.phaseKey)) return "weite Huelle mit Sternwind";
  return "stabile Sternbahn";
}

function getComparisonZoneSummary(profile) {
  const influence = formatNumber(profile.tidalRange, 1);
  const danger = formatNumber(profile.swallowRange, 1);

  if (profile.isSupernova) {
    return `Schockfront ${influence}% Buehnenradius`;
  }

  if (profile.isBlackHole) {
    return `Horizont ${danger}% / Gezeiten ${influence}%`;
  }

  if (profile.isNeutronStar) {
    return `Sturzgrenze ${danger}% / Gezeiten ${influence}%`;
  }

  if (profile.isCloud) {
    return `Dichtekern ${danger}% / Gasfeld ${influence}%`;
  }

  if (profile.isNebula) {
    return `Restkern ${danger}% / Nebel ${influence}%`;
  }

  return `Huelle ${danger}% / Einfluss ${influence}%`;
}

function updateComparisonZoneVisuals(profile) {
  const tidalSize = clamp(profile.tidalRange * 2, 0, 104);
  const dangerSize = clamp(profile.swallowRange * 2, 0, 88);
  const phaseZoneKeys = ["cloud", "planetaryNebula", "supernova", "blackHole", "neutronStar"];

  comparisonStage.style.setProperty("--tidal-zone-size", `${tidalSize}%`);
  comparisonStage.style.setProperty("--danger-zone-size", `${dangerSize}%`);
  comparisonStage.classList.add("has-physics-zones");
  phaseZoneKeys.forEach((key) => {
    comparisonStage.classList.toggle(`is-zone-${key}`, profile.phaseKey === key);
  });

  comparisonTidalLabel.textContent = profile.isSupernova
    ? "Schockfront"
    : profile.isCloud
      ? "Gasfeld"
      : profile.isNebula
        ? "Nebelhuelle"
        : "Einflusszone";
  comparisonDangerLabel.textContent = profile.isBlackHole
    ? "Ereignishorizont"
    : profile.isSupernova
      ? "Explosionskern"
      : profile.isCloud
        ? "Dichtekern"
        : "Kernzone";
}

function getOrbitConfigs(physics = getCurrentPhysicsProfile()) {
  const starRadiusPercent = physics.starRadiusPercent;
  const innerGap = physics.isCompactRemnant ? 9 : physics.isSupernova ? 12 : physics.isCloud || physics.isNebula ? 7 : 5;
  const innerRadius = clamp(starRadiusPercent + innerGap, 16, physics.isSupernova ? 31 : 30);
  const outerRadius = physics.isSupernova ? 47 : physics.isCompactRemnant ? 38 : 42;
  const orbitStep = Math.max(1.8, (outerRadius - innerRadius) / 8);
  const radii = Array.from({ length: planetData.length }, (_, index) => {
    if (planetData[index].name === "Mond") return Math.max(14, innerRadius - 2);
    return innerRadius + index * orbitStep;
  });
  const startAngles = [-0.9, -0.42, 0.06, 0.54, 1.02, 1.5, 1.98, 2.46, -1.38];
  const eccentricity = physics.isSupernova ? 0.18 : physics.isCloud || physics.isNebula ? 0.14 : 0.08;
  const earthOrbitRadius = radii[2] || 23;
  const orbitType = physics.isSupernova
    ? "shock"
    : physics.isCloud || physics.isNebula
      ? "drift"
      : physics.isCompactRemnant
        ? "spiral"
        : "stable";

  return planetData.map((planet, index) => {
    const radiusX = radii[index] || 16;
    const radiusY = physics.isSupernova
      ? radiusX * 0.72
      : physics.isCloud || physics.isNebula
        ? radiusX * 0.86
        : radiusX;

    return {
      name: planet.name,
      radiusX,
      radiusY,
      angle: startAngles[index] || 0,
      eccentricity,
      periodYears: Math.max(physics.isSupernova ? 0.42 : 0.26, Math.pow(radiusX / earthOrbitRadius, 1.5)),
      direction: index % 2 === 0 ? 1 : -1,
      orbitType
    };
  });
}

function applyOrbitPathStyles(path, config) {
  const centerX = comparisonStarPosition.x + config.eccentricity * config.radiusX;
  const focusInPath = 50 - (config.eccentricity * 50);

  path.style.setProperty("--orbit-left", `${centerX}%`);
  path.style.setProperty("--orbit-top", `${comparisonStarPosition.y}%`);
  path.style.setProperty("--orbit-width", `${config.radiusX * 2}%`);
  path.style.setProperty("--orbit-height", `${config.radiusY * 2}%`);
  path.style.setProperty("--orbit-focus-x", `${focusInPath}%`);
}

function renderOrbitPaths(configs) {
  orbitLayer.innerHTML = "";

  configs.forEach((config) => {
    const path = document.createElement("span");

    path.className = "orbit-path";
    path.dataset.name = config.name;
    applyOrbitPathStyles(path, config);
    orbitLayer.appendChild(path);
  });
}

function syncOrbitPath(config) {
  let path = document.querySelector(`.orbit-path[data-name="${config.name}"]`);

  if (!path) {
    path = document.createElement("span");
    path.className = "orbit-path";
    path.dataset.name = config.name;
    orbitLayer.appendChild(path);
  }

  applyOrbitPathStyles(path, config);
}

function clearPlanetOrbit(planet) {
  planet.orbit = null;
  document.querySelector(`.orbit-path[data-name="${planet.name}"]`)?.remove();
}

function adaptActiveOrbitsToCurrentStar() {
  if (!hasActiveOrbits()) return;

  const physics = getCurrentPhysicsProfile();
  const configs = getOrbitConfigs(physics);
  const activeConfigs = [];

  planetData.forEach((planet, index) => {
    if (!planet.orbit || planet.swallowed) return;

    const previousOrbit = planet.orbit;
    planet.orbit = {
      ...configs[index],
      angle: previousOrbit.angle,
      direction: previousOrbit.direction
    };
    placePlanetOnOrbit(planet);
    planet.status = physics.orbitStatus;
    activeConfigs.push(planet.orbit);
  });

  renderOrbitPaths(activeConfigs);
}

function reviveDestroyedPlanetsIfNeeded(phaseKey) {
  if (!lastComparisonPhaseKey || lastComparisonPhaseKey === phaseKey) {
    lastComparisonPhaseKey = phaseKey;
    return;
  }

  const phaseChanged = lastComparisonPhaseKey !== phaseKey;
  if (phaseChanged) {
    planetData.forEach((planet, index) => {
      if (!planet.swallowed) return;

      const position = defaultPlanetPositions[index];
      planet.x = position[0];
      planet.y = position[1];
      planet.vx = 0;
      planet.vy = 0;
      planet.heat = 0;
      planet.deformation = 0;
      planet.swallowed = false;
      planet.status = "stabil";
      planet.rotation = 0;
      planet.orbit = null;
    });
    orbitLayer.innerHTML = "";
    comparisonOrbitSignature = "";
  }

  lastComparisonPhaseKey = phaseKey;
}

function placePlanetOnOrbit(planet) {
  const orbit = planet.orbit;
  if (!orbit) return;

  planet.x = clamp(
    comparisonStarPosition.x + orbit.eccentricity * orbit.radiusX + Math.cos(orbit.angle) * orbit.radiusX,
    5,
    95
  );
  planet.y = clamp(
    comparisonStarPosition.y + Math.sin(orbit.angle) * orbit.radiusY,
    7,
    93
  );
}

function updateOrbitalPlanet(planet, dtYears, physics) {
  const orbit = planet.orbit;
  if (!orbit) return false;

  const angularSpeed = (Math.PI * 2 / orbit.periodYears) * orbit.direction;
  orbit.angle = (orbit.angle + angularSpeed * dtYears) % (Math.PI * 2);

  if (physics.orbitDecay > 0) {
    const closeBoost = physics.isBlackHole ? 5.6 : 2.8;
    const decay = dtYears * (physics.orbitDecay + closeBoost / Math.max(5, orbit.radiusX));
    orbit.radiusX = Math.max(0.6, orbit.radiusX - decay);
    orbit.radiusY = Math.max(0.4, orbit.radiusY - decay * 0.58);
    syncOrbitPath(orbit);
  }

  if (physics.orbitExpansion > 0) {
    const expansion = dtYears * physics.orbitExpansion * (1 + 8 / Math.max(6, orbit.radiusX));
    orbit.radiusX = Math.min(48, orbit.radiusX + expansion);
    orbit.radiusY = Math.min(34, orbit.radiusY + expansion * 0.7);
    syncOrbitPath(orbit);
  }

  placePlanetOnOrbit(planet);

  const dx = comparisonStarPosition.x - planet.x;
  const dy = comparisonStarPosition.y - planet.y;
  const distance = Math.max(0.8, Math.hypot(dx, dy));
  const stress = clamp((physics.tidalRange - distance) / physics.tidalRange, 0, 1);
  const heatGain = stress * physics.heatFactor;

  planet.heat = clamp(planet.heat + heatGain * dtYears * 7 - dtYears * 0.14, 0, 1);
  planet.deformation = clamp(stress * physics.deformationFactor, 0, 1.35);
  planet.rotation = Math.atan2(dy, dx) * 180 / Math.PI;
  planet.vx = 0;
  planet.vy = 0;

  if (physics.swallowRange > 0 && distance < physics.swallowRange) {
    clearPlanetOrbit(planet);
    planet.swallowed = true;
    planet.status = physics.swallowedStatus;
    planet.heat = 1;
    planet.deformation = 0;
    return true;
  }

  if (planet.deformation > 0.82) {
    planet.status = physics.deformedStatus;
  } else if (planet.heat > 0.56) {
    planet.status = physics.heatedStatus;
  } else {
    planet.status = physics.orbitStatus;
  }

  return true;
}

function getAdaptiveReferenceStars(radiusSolar) {
  if (radiusSolar < 6) {
    return referenceStarData.slice(0, 3);
  }

  if (radiusSolar < 180) {
    return [referenceStarData[0], referenceStarData[1], referenceStarData[2], referenceStarData[3]];
  }

  return [referenceStarData[1], referenceStarData[2], referenceStarData[3], referenceStarData[4]];
}

function updateStellarReferences(radiusSolar, phaseKey) {
  if (comparisonScaleMode !== "realistic" || phaseKey === "blackHole" || phaseKey === "neutronStar") {
    if (stellarReferenceSignature !== "empty") {
      stellarReferenceLayer.innerHTML = "";
      stellarReferenceSignature = "empty";
    }
    return;
  }

  const signature = `${comparisonScaleMode}-${phaseKey}-${currentMass.toFixed(2)}-${radiusSolar.toFixed(3)}`;
  if (stellarReferenceSignature === signature) {
    return;
  }

  stellarReferenceSignature = signature;
  stellarReferenceLayer.innerHTML = "";

  const selectedReferences = getAdaptiveReferenceStars(radiusSolar).filter((reference) => {
    const largerRadius = Math.max(reference.radiusSolar, radiusSolar);
    return Math.abs(reference.radiusSolar - radiusSolar) / largerRadius > 0.06;
  });
  const palette = getPalette(phaseKey, currentMass);
  const currentReference = {
    name: "Aktueller Stern",
    radiusSolar,
    hot: palette.hot,
    mid: palette.mid,
    rim: palette.rim,
    current: true
  };
  const references = [currentReference, ...selectedReferences];
  const maxRadius = Math.max(...references.map((item) => item.radiusSolar));
  const scale = 68 / Math.max(1, maxRadius);

  references.forEach((item) => {
    const node = document.createElement("span");
    const body = document.createElement("span");
    const label = document.createElement("span");
    const size = Math.max(7, Math.min(76, item.radiusSolar * scale));

    node.className = "reference-star";
    node.classList.toggle("is-current", item.current);
    body.className = "reference-star-body";
    body.style.setProperty("--reference-star-size", `${size}px`);
    body.style.setProperty("--reference-star-hot", item.hot);
    body.style.setProperty("--reference-star-mid", item.mid);
    body.style.setProperty("--reference-star-rim", item.rim);
    label.className = "reference-star-label";
    label.textContent = `${item.name} ${formatCompact(item.radiusSolar)} R\u2609`;

    node.appendChild(body);
    node.appendChild(label);
    stellarReferenceLayer.appendChild(node);
  });
}

function renderPlanets() {
  planetLayer.innerHTML = "";

  planetData.forEach((planet) => {
    initializePlanetPhysics(planet);

    const node = document.createElement("div");
    const ring = document.createElement("span");
    const body = document.createElement("span");
    const label = document.createElement("span");

    node.className = "planet";
    node.dataset.name = planet.name;
    node.tabIndex = 0;
    node.setAttribute("role", "button");
    node.setAttribute("aria-label", `${planet.name} bewegen`);
    node.style.setProperty("--planet-x", `${planet.x}%`);
    node.style.setProperty("--planet-y", `${planet.y}%`);
    const planetSize = getPlanetDisplaySize(planet.diameterEarth);
    node.style.setProperty("--planet-size", `${planetSize}px`);
    node.style.setProperty("--planet-ring-width", `${planetSize * 2.05}px`);
    node.style.setProperty("--planet-ring-height", `${planetSize * 0.62}px`);
    node.style.setProperty("--planet-texture", planet.texture);
    node.style.setProperty("--planet-detail", planet.detail || "transparent");
    node.style.setProperty("--planet-clouds", planet.clouds || "transparent");
    node.style.setProperty("--planet-cloud-opacity", planet.cloudOpacity ?? 0);
    node.style.setProperty("--planet-atmosphere", planet.atmosphere || "transparent");
    node.style.setProperty("--planet-ring-color", planet.ringColor || "transparent");
    node.style.setProperty("--planet-ring-opacity", planet.ringOpacity || 0);
    syncPlanetNode(planet, node);

    ring.className = "planet-ring";
    body.className = "planet-body";
    body.innerHTML = `
      <span class="planet-atmosphere"></span>
      <span class="planet-detail"></span>
      <span class="planet-clouds"></span>
      <span class="planet-shade"></span>
      <span class="planet-specular"></span>
    `;
    label.className = "planet-name";
    label.textContent = planet.name;

    node.appendChild(ring);
    node.appendChild(body);
    node.appendChild(label);
    planetLayer.appendChild(node);

    node.addEventListener("pointerdown", (event) => beginPlanetDrag(event, node, planet));
    node.addEventListener("pointermove", (event) => movePlanetDrag(event, node, planet));
    node.addEventListener("pointerup", (event) => endPlanetDrag(event, node));
    node.addEventListener("pointercancel", (event) => endPlanetDrag(event, node));
    node.addEventListener("keydown", (event) => movePlanetWithKeyboard(event, node, planet));
    node.addEventListener("click", () => {
      selectedPlanetName = planet.name;
      updateComparison(currentRadiusSolar, currentPhaseKey);
    });
  });
}

function syncPlanetNode(planet, node = document.querySelector(`.planet[data-name="${planet.name}"]`)) {
  if (!node) return;

  const stretch = planet.swallowed ? 0 : planet.deformation;
  const heat = clamp(planet.heat, 0, 1);
  const exactPlanetSize = planet.diameterEarth * currentEarthPixelScale;
  const planetSize = getPlanetDisplaySize(planet.diameterEarth);
  node.style.setProperty("--planet-x", `${planet.x}%`);
  node.style.setProperty("--planet-y", `${planet.y}%`);
  node.style.setProperty("--planet-size", `${planetSize}px`);
  node.style.setProperty("--planet-ring-width", `${planetSize * 2.05}px`);
  node.style.setProperty("--planet-ring-height", `${planetSize * 0.62}px`);
  node.style.setProperty("--planet-heat", `${heat.toFixed(2)}`);
  node.style.setProperty("--planet-glow-size", `${(3 + heat * 28).toFixed(1)}px`);
  node.style.setProperty("--planet-saturation", `${(1 + heat * 1.8).toFixed(2)}`);
  node.style.setProperty("--planet-brightness", `${(1 + heat * 0.55).toFixed(2)}`);
  node.style.setProperty("--planet-stretch-x", `${(1 + stretch * 0.85).toFixed(2)}`);
  node.style.setProperty("--planet-stretch-y", `${Math.max(0.42, 1 - stretch * 0.34).toFixed(2)}`);
  node.style.setProperty("--planet-rotate", `${planet.rotation || 0}deg`);
  node.classList.toggle("is-disrupted", planet.deformation > 0.58 && !planet.swallowed);
  node.classList.toggle("is-swallowed", planet.swallowed);
  node.classList.toggle("is-scale-marker", comparisonScaleMode === "realistic" && exactPlanetSize < 2);
}

function beginPlanetDrag(event, node, planet) {
  const nodeRect = node.getBoundingClientRect();
  activeDrag = planet.name;
  planet.swallowed = false;
  planet.status = "bewegt";
  planet.heat = Math.min(planet.heat, 0.25);
  planet.deformation = 0;
  planet.vx = 0;
  planet.vy = 0;
  clearPlanetOrbit(planet);
  dragOffset = {
    x: event.clientX - (nodeRect.left + nodeRect.width / 2),
    y: event.clientY - (nodeRect.top + nodeRect.height / 2)
  };
  selectedPlanetName = planet.name;
  node.setPointerCapture(event.pointerId);
  updateComparison(currentRadiusSolar, currentPhaseKey);
  movePlanetDrag(event, node, planet);
}

function movePlanetDrag(event, node, planet) {
  if (activeDrag !== planet.name) return;

  const rect = comparisonStage.getBoundingClientRect();
  const x = ((event.clientX - rect.left - dragOffset.x) / rect.width) * 100;
  const y = ((event.clientY - rect.top - dragOffset.y) / rect.height) * 100;

  planet.x = clamp(x, 6, 94);
  planet.y = clamp(y, 8, 92);
  syncPlanetNode(planet, node);
}

function endPlanetDrag(event, node) {
  activeDrag = null;
  if (node.hasPointerCapture?.(event.pointerId)) {
    node.releasePointerCapture(event.pointerId);
  }
}

function movePlanetWithKeyboard(event, node, planet) {
  const step = event.shiftKey ? 8 : 3;
  const movement = {
    ArrowLeft: [-step, 0],
    ArrowRight: [step, 0],
    ArrowUp: [0, -step],
    ArrowDown: [0, step]
  }[event.key];

  if (!movement) return;

  event.preventDefault();
  selectedPlanetName = planet.name;
  planet.x = clamp(planet.x + movement[0], 6, 94);
  planet.y = clamp(planet.y + movement[1], 8, 92);
  planet.swallowed = false;
  planet.vx = 0;
  planet.vy = 0;
  clearPlanetOrbit(planet);
  syncPlanetNode(planet, node);
  updateComparison(currentRadiusSolar, currentPhaseKey);
}

function resetPlanetPositions() {
  physicsRunning = false;
  lastPhysicsTime = 0;
  comparisonElapsedYears = 0;
  comparisonOrbitSignature = "";
  orbitLayer.innerHTML = "";
  physicsButton.textContent = "Physik starten";

  planetData.forEach((planet, index) => {
    planet.x = defaultPlanetPositions[index][0];
    planet.y = defaultPlanetPositions[index][1];
    planet.vx = 0;
    planet.vy = 0;
    planet.heat = 0;
    planet.deformation = 0;
    planet.swallowed = false;
    planet.status = "stabil";
    planet.rotation = 0;
    planet.orbit = null;
  });

  renderPlanets();
  updateComparisonTimeReadouts();
  updateComparison(currentRadiusSolar, currentPhaseKey);
}

function togglePlanetPhysics() {
  physicsRunning = !physicsRunning;
  lastPhysicsTime = 0;
  physicsButton.textContent = physicsRunning ? "Physik pausieren" : "Physik starten";
  updateComparisonTimeReadouts();
  updateComparison(currentRadiusSolar, currentPhaseKey);
}

function toggleScaleMode() {
  comparisonScaleMode = comparisonScaleMode === "realistic" ? "compact" : "realistic";
  scaleModeButton.textContent = comparisonScaleMode === "realistic" ? "Skala: realistisch" : "Skala: kompakt";
  updateComparison(currentRadiusSolar, currentPhaseKey);
}

function setPlanetOrbits() {
  const physics = getCurrentPhysicsProfile();
  const orbitConfigs = getOrbitConfigs(physics);

  planetData.forEach((planet, index) => {
    planet.orbit = { ...orbitConfigs[index] };
    placePlanetOnOrbit(planet);
    planet.vx = 0;
    planet.vy = 0;
    planet.heat = 0;
    planet.deformation = 0;
    planet.swallowed = false;
    planet.status = physics.orbitStatus;
    planet.rotation = 0;
    syncPlanetNode(planet);
  });

  physicsRunning = true;
  lastPhysicsTime = 0;
  comparisonElapsedYears = 0;
  comparisonOrbitSignature = getComparisonOrbitSignature();
  renderOrbitPaths(orbitConfigs);
  physicsButton.textContent = "Physik pausieren";
  updateComparisonTimeReadouts();
  updateComparison(currentRadiusSolar, currentPhaseKey);
}

function updatePlanetPhysics(time) {
  const speedMultiplier = Number(comparisonSpeedSlider.value);
  updateComparisonTimeReadouts();

  if (!physicsRunning) {
    lastPhysicsTime = time;
    return;
  }

  if (!lastPhysicsTime) {
    lastPhysicsTime = time;
    return;
  }

  const dt = Math.min(0.12, ((time - lastPhysicsTime) / 1000) * speedMultiplier);
  const dtYears = dt * comparisonYearsPerSecond;
  const starX = comparisonStarPosition.x;
  const starY = comparisonStarPosition.y;
  const physics = getCurrentPhysicsProfile();

  comparisonElapsedYears += dtYears;

  planetData.forEach((planet) => {
    initializePlanetPhysics(planet);
    if (activeDrag === planet.name) return;

    if (planet.swallowed) {
      planet.heat = Math.max(0, planet.heat - dt * 0.4);
      planet.deformation = Math.max(0, planet.deformation - dt * 0.8);
      syncPlanetNode(planet);
      return;
    }

    if (updateOrbitalPlanet(planet, dtYears, physics)) {
      syncPlanetNode(planet);
      return;
    }

    const dx = starX - planet.x;
    const dy = starY - planet.y;
    const distance = Math.max(1.2, Math.hypot(dx, dy));
    const nx = dx / distance;
    const ny = dy / distance;
    const force = physics.gravityStrength / Math.pow(distance + 10, 2);

    if (physics.isSupernova) {
      const shock = clamp((physics.tidalRange - distance) / physics.tidalRange, 0, 1);
      const shockForce = 0.4 + shock * 1.8;
      planet.vx -= nx * shockForce * dt * 12;
      planet.vy -= ny * shockForce * dt * 12;
    } else {
      planet.vx += nx * force * dt * physics.freeFallMultiplier;
      planet.vy += ny * force * dt * physics.freeFallMultiplier;
    }

    planet.vx *= physics.isSupernova ? 0.998 : 0.992;
    planet.vy *= physics.isSupernova ? 0.998 : 0.992;
    planet.x += planet.vx * dt;
    planet.y += planet.vy * dt;

    if (planet.x < 5 || planet.x > 95) {
      planet.vx *= -0.55;
      planet.x = clamp(planet.x, 5, 95);
    }

    if (planet.y < 7 || planet.y > 93) {
      planet.vy *= -0.55;
      planet.y = clamp(planet.y, 7, 93);
    }

    const stress = clamp((physics.tidalRange - distance) / physics.tidalRange, 0, 1);
    const heatGain = stress * physics.heatFactor;
    planet.heat = clamp(planet.heat + heatGain * dt * 1.7 - dt * 0.08, 0, 1);
    planet.deformation = clamp(stress * physics.deformationFactor, 0, 1.25);
    planet.rotation = Math.atan2(dy, dx) * 180 / Math.PI;

    if (physics.swallowRange > 0 && distance < physics.swallowRange) {
      planet.swallowed = true;
      planet.status = physics.swallowedStatus;
      planet.heat = 1;
      planet.deformation = 0;
      planet.vx = 0;
      planet.vy = 0;
    } else if (planet.deformation > 0.82) {
      planet.status = physics.deformedStatus;
    } else if (planet.heat > 0.56) {
      planet.status = physics.heatedStatus;
    } else if (physics.isSupernova) {
      planet.status = physics.fallingStatus;
    } else if (force > (physics.isCompactRemnant ? 0.04 : 0.025)) {
      planet.status = physics.fallingStatus;
    } else {
      planet.status = physics.isCloud || physics.isNebula ? physics.orbitStatus : "stabil";
    }

    syncPlanetNode(planet);
  });

  lastPhysicsTime = time;
  updateComparisonTimeReadouts();
  updateComparison(currentRadiusSolar, currentPhaseKey);
}

function updateComparison(radiusSolar, phaseKey) {
  const palette = getPalette(phaseKey, currentMass);
  const selectedPlanet = getPlanetByName(selectedPlanetName);
  reviveDestroyedPlanetsIfNeeded(phaseKey);
  const isBlackHole = phaseKey === "blackHole";
  const isNeutronStar = phaseKey === "neutronStar";
  const isCompactRemnant = isBlackHole || isNeutronStar;
  const starDiameterEarth = getPhysicalDiameterEarth(radiusSolar, phaseKey, currentMass);
  const ratio = starDiameterEarth / selectedPlanet.diameterEarth;
  currentEarthPixelScale = getRealisticEarthScale(radiusSolar, phaseKey);
  const starSize = getComparisonStarSize(radiusSolar, phaseKey);
  const stageWidth = Math.max(1, comparisonStage.getBoundingClientRect().width);
  const starRadiusPercent = (starSize / 2 / stageWidth) * 100;
  const physicsProfile = getComparisonPhysicsProfile(phaseKey, currentMass, starRadiusPercent);
  const trueStarSizePx = starDiameterEarth * currentEarthPixelScale;
  const planetNodes = document.querySelectorAll(".planet");
  const selectedPlanetExactSize = selectedPlanet.diameterEarth * currentEarthPixelScale;
  const tinyPlanetMode = comparisonScaleMode === "realistic" && selectedPlanetExactSize < 2;
  const magnifiedStarMode = comparisonScaleMode === "realistic" && starSize - trueStarSizePx > 2;
  const hugeStarMode = comparisonScaleMode === "realistic" && !magnifiedStarMode && selectedPlanetExactSize <= 2.2;
  const orbitSignature = getComparisonOrbitSignature();

  if (comparisonOrbitSignature !== orbitSignature) {
    comparisonOrbitSignature = orbitSignature;
    adaptActiveOrbitsToCurrentStar();
  }

  scaleStar.style.setProperty("--scale-star-size", `${starSize}px`);
  scaleStar.style.setProperty("--scale-true-size", `${getVisibleTrueScaleSize(trueStarSizePx)}px`);
  scaleStar.style.setProperty("--star-hot", palette.hot);
  scaleStar.style.setProperty("--star-mid", palette.mid);
  scaleStar.style.setProperty("--star-cool", palette.cool);
  scaleStar.style.setProperty("--star-rim", palette.rim);
  scaleStar.style.setProperty("--star-glow", palette.glow);
  scaleStar.classList.toggle("is-black-hole", isBlackHole);
  scaleStar.classList.toggle("is-neutron-star", isNeutronStar);
  scaleStar.classList.toggle("is-compact-remnant", isCompactRemnant);
  scaleStar.classList.toggle("is-small-display", starSize < 96);
  scaleStar.classList.toggle("is-magnified-star", magnifiedStarMode);
  updateComparisonZoneVisuals(physicsProfile);
  scaleStarTitle.textContent = getScaleStarTitle(phaseKey);
  scaleStarLabel.textContent = getScaleStarLabel(radiusSolar, phaseKey);
  updateStellarReferences(radiusSolar, phaseKey);

  planetNodes.forEach((node) => {
    node.classList.toggle("is-selected", node.dataset.name === selectedPlanet.name);
  });
  planetData.forEach((planet) => syncPlanetNode(planet));

  const comparisonObjectName = getComparisonObjectName(phaseKey);
  const comparisonTargetText = getComparisonTargetText(phaseKey);
  comparisonTitle.textContent = selectedPlanet.name;
  comparisonText.textContent = physicsRunning
    ? `${selectedPlanet.name} hat einen Durchmesser von ${selectedPlanet.diameterKm.toLocaleString("de-DE")} km. Im Physikmodus wirken Gravitation, Erhitzung und Gezeitenkraefte vom aktuellen Zentrum aus.`
    : `${selectedPlanet.name} hat einen Durchmesser von ${selectedPlanet.diameterKm.toLocaleString("de-DE")} km. Du kannst den Planeten im Feld bewegen und mit anderen Planeten oder ${comparisonTargetText} vergleichen.`;
  let scaleInfoText = "Kompakt/logarithmisch, damit alle Objekte gleichzeitig sichtbar bleiben.";

  if (comparisonScaleMode !== "compact") {
    if (phaseKey === "cloud") {
      scaleInfoText = "Molekuelwolke: keine feste Sternoberflaeche. Die Gaswolke wird stark verkleinert gezeigt, damit Planeten und Vergleichssterne sichtbar bleiben.";
    } else if (phaseKey === "supernova") {
      scaleInfoText = "Supernova: keine stabile Sternscheibe. Die Explosionshuelle wird als stark vereinfachter, expandierender Marker gezeigt.";
    } else if (phaseKey === "planetaryNebula") {
      scaleInfoText = "Planetarischer Nebel: die Nebelhuelle ist kein fester Sternradius, sondern eine stark vereinfachte Ausdehnung.";
    } else if (isBlackHole) {
      scaleInfoText = `Schwarzes Loch als Lupenmarker: der echte Ereignishorizont waere nur ${formatNumber(trueStarSizePx, 3)} px breit. Der kleine Punkt zeigt die echte Groesse im Planetenmassstab.`;
    } else if (isNeutronStar) {
      scaleInfoText = `Neutronenstern als Lupenmarker: echt waere er nur ${formatNumber(trueStarSizePx, 3)} px breit. Der kleine Punkt zeigt die echte Groesse im Planetenmassstab.`;
    } else if (magnifiedStarMode) {
      scaleInfoText = `Kleiner Stern als Lupenmarker: echt waere er ${formatNumber(trueStarSizePx, 1)} px breit. Der kleine Punkt zeigt die echte Groesse im Planetenmassstab.`;
    } else if (hugeStarMode) {
      scaleInfoText = "Sehr grosser Stern: Planeten werden im gleichen Massstab extrem klein, damit der Stern noch in die Buehne passt.";
    } else if (tinyPlanetMode) {
      scaleInfoText = `${selectedPlanet.name} waere im echten Massstab nur ${formatNumber(selectedPlanetExactSize, 2)} px breit. Marker helfen beim Anklicken, unten hilft der Sternvergleich.`;
    } else {
      scaleInfoText = `Realistischer Durchmesser-Massstab: ${selectedPlanet.name} wird mit ${formatNumber(selectedPlanetExactSize, 1)} px dargestellt.`;
    }
  }

  comparisonScaleInfo.textContent = scaleInfoText;

  comparisonRatio.textContent = ratio >= 1
    ? `${comparisonObjectName} ca. ${formatCompact(ratio)}x breiter als ${selectedPlanet.name}`
    : `${selectedPlanet.name} ca. ${formatCompact(1 / ratio)}x breiter als ${comparisonObjectName}`;
  comparisonPhysicsState.textContent = physicsRunning
    ? selectedPlanet.status
    : "Physik pausiert";
  comparisonPhysicsProfile.textContent = getComparisonPhysicsProfileLabel(physicsProfile);
  comparisonDangerZone.textContent = getComparisonZoneSummary(physicsProfile);
}

function updateTimelapseStatus() {
  const speed = Number(speedSlider.value);
  const agePercent = Number(ageSlider.value);

  speedValue.textContent = `${formatNumber(speed, 1)}x`;

  if (agePercent >= 100) {
    timelapseStatus.textContent = "Endstadium erreicht. Reset setzt die Entwicklung wieder an den Anfang.";
    return;
  }

  if (isPlaying) {
    const percentPerSecond = speed * 1.25;
    timelapseStatus.textContent = `Laeuft: +${formatNumber(percentPerSecond, 1)} Prozent Lebensdauer pro Sekunde.`;
    return;
  }

  timelapseStatus.textContent = "Bereit: Der Zeitraffer bewegt den Alters-Regler automatisch.";
}

function stopTimelapse() {
  isPlaying = false;
  lastFrameTime = 0;
  playButton.textContent = "Start";

  if (timelapseFrame) {
    cancelAnimationFrame(timelapseFrame);
    timelapseFrame = 0;
  }

  updateTimelapseStatus();
}

function runTimelapse(frameTime) {
  if (!isPlaying) return;

  if (!lastFrameTime) {
    lastFrameTime = frameTime;
  }

  const deltaSeconds = (frameTime - lastFrameTime) / 1000;
  const speed = Number(speedSlider.value);
  const currentAge = Number(ageSlider.value);
  const nextAge = Math.min(100, currentAge + deltaSeconds * speed * 1.25);

  ageSlider.value = nextAge.toFixed(1);
  lastFrameTime = frameTime;
  update();

  if (nextAge >= 100) {
    stopTimelapse();
    return;
  }

  timelapseFrame = requestAnimationFrame(runTimelapse);
}

function toggleTimelapse() {
  if (isPlaying) {
    stopTimelapse();
    return;
  }

  if (Number(ageSlider.value) >= 100) {
    ageSlider.value = 0;
  }

  isPlaying = true;
  playButton.textContent = "Pause";
  updateTimelapseStatus();
  timelapseFrame = requestAnimationFrame(runTimelapse);
}

function update() {
  const mass = Number(massSlider.value);
  const agePercent = Number(ageSlider.value);
  const lifetimeYears = getLifetimeYears(mass);
  const ageYears = lifetimeYears * (agePercent / 100);
  const timeline = getTimeline(mass);
  const currentSegment = getCurrentSegment(mass, agePercent);
  const phaseKey = currentSegment.key;
  const temperature = getTemperature(mass, phaseKey);
  const radius = getRadius(mass, phaseKey);
  currentRadiusSolar = radius;

  massValue.textContent = formatNumber(mass, 2);
  ageValue.textContent = formatYears(ageYears);
  ageDetail.textContent = `${formatNumber(agePercent, 1)}% der Lebensdauer`;
  phaseValue.textContent = phaseInfo[phaseKey].name;
  lifetimeValue.textContent = `Lebensdauer ca. ${formatYears(lifetimeYears)}`;
  infoText.textContent = getInfo(mass, ageYears, lifetimeYears, phaseKey);
  temperatureValue.textContent = getStageTemperatureText(phaseKey, temperature);
  radiusValue.textContent = getStageRadiusText(phaseKey, radius, mass);
  updateDiagnostics(mass, radius, temperature, phaseKey);

  updateTimeline(timeline, agePercent, lifetimeYears, phaseKey);
  updateStarVisual(mass, phaseKey);
  updateHrDiagram(mass, temperature, radius, phaseKey);
  updateComparison(radius, phaseKey);
  updateShells(phaseKey);
  updateLessons(mass, phaseKey, lifetimeYears);
  updatePresetState(mass);
  updateTimelapseStatus();
}

function resizeCanvas() {
  const rect = starCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  starCanvas.width = Math.max(1, Math.floor(rect.width * ratio));
  starCanvas.height = Math.max(1, Math.floor(rect.height * ratio));
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  backgroundStars = Array.from({ length: 70 }, () => ({
    x: Math.random() * rect.width,
    y: Math.random() * rect.height,
    radius: Math.random() * 1.4 + 0.4,
    alpha: Math.random() * 0.55 + 0.2
  }));

  plasmaParticles = Array.from({ length: 96 }, () => ({
    angle: Math.random() * Math.PI * 2,
    distance: Math.random() * 130 + 60,
    speed: (Math.random() * 0.45 + 0.12) * (Math.random() > 0.5 ? 1 : -1),
    size: Math.random() * 2.6 + 1.2,
    phase: Math.random() * Math.PI * 2
  }));
}

function drawCanvas(time = 0) {
  updatePlanetPhysics(time);

  const width = starCanvas.clientWidth;
  const height = starCanvas.clientHeight;
  const centerX = width / 2;
  const centerY = height / 2;
  const palette = currentPalette || phasePalettes.main;
  const massBoost = Math.min(2.5, Math.max(0.6, currentMass / 8));

  ctx.clearRect(0, 0, width, height);

  backgroundStars.forEach((starDot) => {
    ctx.globalAlpha = starDot.alpha;
    ctx.fillStyle = "#f5f1e8";
    ctx.beginPath();
    ctx.arc(starDot.x, starDot.y, starDot.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;

  const glow = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, Math.min(width, height) * 0.45);
  glow.addColorStop(0, palette.glow);
  glow.addColorStop(0.44, "rgba(255, 201, 91, 0.12)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  plasmaParticles.forEach((particle) => {
    particle.angle += particle.speed * 0.003 * (1 + massBoost);
    const pulse = Math.sin(time * 0.004 + particle.phase) * 18;
    const distance = particle.distance + pulse;
    const x = centerX + Math.cos(particle.angle) * distance;
    const y = centerY + Math.sin(particle.angle) * distance;

    ctx.globalAlpha = currentPhaseKey === "blackHole" ? 0.18 : 0.48;
    ctx.fillStyle = palette.mid;
    ctx.beginPath();
    ctx.arc(x, y, particle.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 0.2;
    ctx.strokeStyle = palette.hot;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(x, y);
    ctx.stroke();
  });

  if (currentPhaseKey === "planetaryNebula") {
    drawShockRing(centerX, centerY, time, "#8dd6df", 0.55, 88);
    drawShockRing(centerX, centerY, time + 1000, "#8fca6b", 0.35, 132);
  }

  if (currentPhaseKey === "supernova") {
    drawShockRing(centerX, centerY, time, "#fff1a8", 0.78, 130);
    drawShockRing(centerX, centerY, time + 800, "#cf4d45", 0.52, 190);
  }

  ctx.globalAlpha = 1;
  canvasFrame = requestAnimationFrame(drawCanvas);
}

function drawShockRing(centerX, centerY, time, color, alpha, baseRadius) {
  const radius = baseRadius + (time * 0.045) % 70;
  ctx.globalAlpha = alpha * (1 - ((time * 0.045) % 70) / 90);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.stroke();
}

massSlider.addEventListener("input", update);
ageSlider.addEventListener("input", () => {
  stopTimelapse();
  update();
});
speedSlider.addEventListener("input", updateTimelapseStatus);
playButton.addEventListener("click", toggleTimelapse);
resetButton.addEventListener("click", () => {
  stopTimelapse();
  ageSlider.value = 0;
  update();
});
showSupernovaButton.addEventListener("click", () => {
  stopTimelapse();
  massSlider.value = 25;
  ageSlider.value = 88;
  update();
});
showBlackHoleButton.addEventListener("click", () => {
  stopTimelapse();
  massSlider.value = 25;
  ageSlider.value = 97;
  update();
});
physicsButton.addEventListener("click", togglePlanetPhysics);
orbitPlanetsButton.addEventListener("click", setPlanetOrbits);
scaleModeButton.addEventListener("click", toggleScaleMode);
resetPlanetsButton.addEventListener("click", resetPlanetPositions);
comparisonSpeedSlider.addEventListener("input", () => {
  updateComparisonTimeReadouts();
});
presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    stopTimelapse();
    massSlider.value = button.dataset.mass;
    update();
  });
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
renderPlanets();
renderHrStarField();
update();
updateComparisonTimeReadouts();
cancelAnimationFrame(canvasFrame);
canvasFrame = requestAnimationFrame(drawCanvas);
