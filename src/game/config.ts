import Phaser from 'phaser';
import { GameScene } from './GameScene';

/**
 * Единый централизованный конфигурационный объект игры Cyber Courier
 * Выносит все важные настройки баланса, визуала и фаз из кода в единый источник истины.
 */
export const GAME_CONFIG = {
  display: {
    width: 960,
    height: 640,
    tileSize: 60,
    gridCols: 16,
    cameraOffsetY: 440,
    hopDuration: 105,
    maxLanesBehind: 6,
    lanesAhead: 16,
  },
  pizza: {
    initialTemperature: 100,
    heatDecayPerSec: 4.2,
    heatBoostOnForward: 0.8,
    checkpointInterval: 25, // Каждые 25 метров — новый клиент
    tipPerDelivery: 100,
  },
  traffic: {
    roadWrapBound: 140,
    platformWrapBound: 160,
    vehicleSafeDistanceBuffer: 50,
    platformSafeDistanceBuffer: 40,
    platformCatchMargin: 22,
    lotusCatchMargin: 28,
    platformVisualPadding: 20, // Половина ширины курьера (16px) + запас 4px
    lotusVisualPadding: 22,
  },
  controls: {
    swipeThreshold: 36,
    maxDeltaSeconds: 0.05,
  },
  phases: {
    phase2DeliveryThreshold: 1, // Фаза 2: Час пик — после 1-й доставки
    phase3DeliveryThreshold: 3, // Фаза 3: Неоновый дождь — после 3-й доставки
    phase4DeliveryThreshold: 5, // Фаза 4: Кибер-экопарк — после 5-й доставки
    phase1: {
      vehicleSpeedMultiplier: 1.0,
      hyperloopChance: 0.76,
      hyperloopMinWait: 4.5,
      hyperloopMaxWait: 9.0,
      heatDecayMultiplier: 1.0,
    },
    phase2: {
      vehicleSpeedMultiplier: 0.65, // Час пик (смягчённая сложность -50%)
      hyperloopChance: 0.73,
      hyperloopMinWait: 5.0,
      hyperloopMaxWait: 10.0,
      heatDecayMultiplier: 0.5, // Пицца остывает на 50% медленнее
    },
    phase3: {
      vehicleSpeedMultiplier: 0.70, // Ночной дождь (смягчённая сложность -50%)
      hyperloopChance: 0.73,
      hyperloopMinWait: 5.0,
      hyperloopMaxWait: 10.0,
      heatDecayMultiplier: 0.58, // Остывание снижено на 50% от исходного (1.15 -> 0.58)
    },
    phase4: {
      vehicleSpeedMultiplier: 0.72, // Кибер-экопарк (смягчённая сложность -50%)
      hyperloopChance: 0.73,
      hyperloopMinWait: 5.0,
      hyperloopMaxWait: 10.0,
      heatDecayMultiplier: 0.3, // Солнечный купол экопарка — остывание снижено ещё на 50%!
    },
  },
} as const;

// Удобные именованные константы для прямой деструктуризации
export const {
  display: {
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    tileSize: TILE_SIZE,
    gridCols: GRID_COLS,
    cameraOffsetY: CAMERA_OFFSET_Y,
    hopDuration: HOP_DURATION,
    maxLanesBehind: MAX_LANES_BEHIND,
    lanesAhead: LANES_AHEAD,
  },
  pizza: {
    initialTemperature: INITIAL_TEMPERATURE,
    heatDecayPerSec: HEAT_DECAY_PER_SEC,
    heatBoostOnForward: HEAT_BOOST_ON_FORWARD,
    checkpointInterval: CHECKPOINT_INTERVAL,
    tipPerDelivery: TIP_PER_DELIVERY,
  },
  phases: {
    phase2DeliveryThreshold: PHASE_2_DELIVERY_THRESHOLD,
    phase3DeliveryThreshold: PHASE_3_DELIVERY_THRESHOLD,
    phase4DeliveryThreshold: PHASE_4_DELIVERY_THRESHOLD,
  },
  controls: {
    swipeThreshold: SWIPE_THRESHOLD,
    maxDeltaSeconds: MAX_DELTA_SECONDS,
  },
} = GAME_CONFIG;

export function createGame(parent: string): Phaser.Game {
  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent,
    width: GAME_CONFIG.display.width,
    height: GAME_CONFIG.display.height,
    backgroundColor: '#0f172a',
    scene: [GameScene],
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
  };

  return new Phaser.Game(config);
}
