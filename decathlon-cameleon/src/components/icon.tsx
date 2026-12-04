import { config, type IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
  faBottleWater,
  faCircleDot,
  faCommentDots,
  faEarthEurope,
  faEye,
  faFilePdf,
  faGaugeHigh,
  faGear,
  faHelmetSafety,
  faMitten,
  faRecycle,
  faScrewdriverWrench,
  faShieldHalved,
  faShoePrints,
  faSoap,
  faStop,
  faSuitcaseRolling,
  faTableTennisPaddleBall,
  faTriangleExclamation,
  faVolumeHigh,
  faWandMagicSparkles,
  faWrench,
  faDroplet,
  faArrowRight,
  faBicycle,
  faSocks,
  faRobot,
  faScaleBalanced,
  faCheck,
  faStore,
  faMagnifyingGlass,
  faLandmark,
} from "@fortawesome/free-solid-svg-icons";

// CSS is imported once in the root layout
config.autoAddCss = false;

export const ICONS = {
  shoe: faShoePrints,
  racket: faTableTennisPaddleBall,
  drop: faDroplet,
  bag: faBagShopping,
  helmet: faHelmetSafety,
  pedal: faShoePrints,
  tyre: faCircleDot,
  luggage: faSuitcaseRolling,
  shield: faShieldHalved,
  pump: faGaugeHigh,
  gloves: faMitten,
  bottle: faBottleWater,
  eye: faEye,
  stop: faStop,
  speak: faVolumeHigh,
  wash: faSoap,
  earth: faEarthEurope,
  recycle: faRecycle,
  ai: faWandMagicSparkles,
  gear: faGear,
  comment: faCommentDots,
  warn: faTriangleExclamation,
  wrench: faWrench,
  pdf: faFilePdf,
  workshop: faScrewdriverWrench,
  arrow: faArrowRight,
  bike: faBicycle,
  socks: faSocks,
  robot: faRobot,
  compare: faScaleBalanced,
  check: faCheck,
  store: faStore,
  search: faMagnifyingGlass,
  museum: faLandmark,
} satisfies Record<string, IconDefinition>;

export type IconName = keyof typeof ICONS;

/** Décoratif par défaut (aria-hidden) ; passer `label` pour une icône porteuse de sens. */
export function Icon({ name, label, className = "" }: { name: IconName; label?: string; className?: string }) {
  return (
    <FontAwesomeIcon
      icon={ICONS[name]}
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      fixedWidth
    />
  );
}
