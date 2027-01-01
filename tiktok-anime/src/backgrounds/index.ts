import {Cabin} from './Cabin';
import {CabinAisle} from './CabinAisle';
import {Cockpit} from './Cockpit';
import {Background} from './common';
import {Approach, DoorPlug, EvacSlide, FuelTank, GlideMap, RiverDitch, Airflow, AntiIceSwitch, HoldCircle, HiddenFire, LavDoor, SmokeDetector, WasteBin, TowerView, BridgeRiver, DeiceTruck, TaxiLine, RollSide, TireZone, V1Diagram, VestDanger, WheelSection, LabTest, LightningPlane, RampNose, FireHandle, PathDiagram, SeatGap, SfoDiagram, SkyPlane, StopBar, WeatherRadar} from './Emergency';
import {JapanMap} from './JapanMap';
import {Black, CockpitDoor, NightRadio, Plain, YokeCloseup} from './Misc';
import {Runway} from './Runway';
import {AsiaMap} from './AsiaMap';

// 台本の "background" に書ける名前
export const BACKGROUNDS: Record<string, Background> = {
  cabin: Cabin,
  cabinAisle: CabinAisle,
  cockpit: Cockpit,
  cockpitDoor: CockpitDoor,
  yokeCloseup: YokeCloseup,
  nightRadio: NightRadio,
  japanMap: JapanMap,
  asiaMap: AsiaMap,
  runway: Runway,
  fireHandle: FireHandle,
  skyPlane: SkyPlane,
  evacSlide: EvacSlide,
  seatGap: SeatGap,
  weatherRadar: WeatherRadar,
  approach: Approach,
  pathDiagram: PathDiagram,
  stopBar: StopBar,
  sfoDiagram: SfoDiagram,
  doorPlug: DoorPlug,
  lightningPlane: LightningPlane,
  rampNose: RampNose,
  fuelTank: FuelTank,
  labTest: LabTest,
  glideMap: GlideMap,
  riverDitch: RiverDitch,
  vestDanger: VestDanger,
  rollSide: RollSide,
  v1Diagram: V1Diagram,
  wheelSection: WheelSection,
  tireZone: TireZone,
  deiceTruck: DeiceTruck,
  airflow: Airflow,
  taxiLine: TaxiLine,
  antiIceSwitch: AntiIceSwitch,
  bridgeRiver: BridgeRiver,
  holdCircle: HoldCircle,
  towerView: TowerView,
  lavDoor: LavDoor,
  smokeDetector: SmokeDetector,
  wasteBin: WasteBin,
  hiddenFire: HiddenFire,
  plain: Plain,
  black: Black,
};
