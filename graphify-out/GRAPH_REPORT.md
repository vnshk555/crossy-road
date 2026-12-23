# Graph Report - crossy-road  (2026-12-23)

## Corpus Check
- 23 files · ~20,905 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 274 nodes · 382 edges · 20 communities (16 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c1370801`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SoundEffects
- .update
- ANALYTICS_PLAN.md
- GameScene.ts
- Лекции
- .createHUD
- Задача
- На практике
- {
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
}
- 📔 Дневник разработки и архитектурная документация
- package.json
- Если ничего не работает
- compilerOptions
- Подготовка шаблона преподавателем
- CHANGELOG
- ANALYTICS_PLAN.md
- Ревью
- Отчёт Кодера
- Отчёт Тестировщика

## God Nodes (most connected - your core abstractions)
1. `GameScene` - 61 edges
2. `SoundEffects` - 20 edges
3. `compilerOptions` - 12 edges
4. `Лекции` - 11 edges
5. `Если ничего не работает` - 11 edges
6. `track()` - 9 edges
7. `📔 Дневник разработки и архитектурная документация` - 9 edges
8. `На практике` - 8 edges
9. `Технический UX-аудит и исправления (До / Изменение / После)` - 8 edges
10. `Правила для AI-агента` - 7 edges

## Surprising Connections (you probably didn't know these)
- `createGame()` --indirect_call--> `GameScene`  [INFERRED]
  src/game/config.ts → src/game/GameScene.ts
- `GameScene` --references--> `SoundEffects`  [EXTRACTED]
  src/game/GameScene.ts → src/game/SoundEffects.ts

## Import Cycles
- None detected.

## Communities (20 total, 4 thin omitted)

### Community 2 - "ANALYTICS_PLAN.md"
Cohesion: 0.08
Nodes (18): 11. Практика №1 — «Сделайте игру за 80 минут», 12. Практика №2 — «Сломайте свой прототип», 13. Практика №3 — «Молча смотрите, как человек играет», 14. Практика №4 — «Заставьте человека играть 10 минут», 15. Практика №5 — «Телеметрия игры в Яндекс Метрике», Домашние задания и мини-задания из лекций и практик, Практики, 1. Измерения сборки (фактические данные) (+10 more)

### Community 3 - "GameScene.ts"
Cohesion: 0.13
Nodes (11): Params, track(), createGame(), GAME_CONFIG, CleanBot, HoloBarrierState, HoverPlatform, HyperloopState (+3 more)

### Community 4 - "Лекции"
Cohesion: 0.18
Nodes (11): 10. Лекция 10 — «Игровая аналитика с воронками», 1. Лекция 1 — «У вас есть семестр, чтобы выпустить игру», 2. Лекция 2 — «Почему игрок должен нажать ещё раз», 3. Лекция 3 — «ИИ написал вам код. Теперь он ваш», 4. Лекция 4 — «Почему прототип начинает разваливаться», 5. Лекция 5 — «Игрок не читает ваши мысли», 6. Лекция 6 — «Почему игра ощущается», 7. Лекция 7 — «Как заставить игру жить дольше одной минуты» (+3 more)

### Community 5 - ".createHUD"
Cohesion: 0.11
Nodes (16): 1. Двойное срабатывание внутриигровых стрелок D-Pad и кнопок HUD, 2. Отклик экранных стрелок D-Pad, 3. Чувствительность свайпа на мобильных экранах, 4. Растяжение canvas на широких/невысоких экранах и в альбомной ориентации телефона, 5. Перезапуск клавишей `Enter` и безопасность в Фазе 4, 6. Баг Phaser 4: смещение кликов кнопок D-Pad, паузы и звука внутри `Container` при скролле камеры, 7. Выравнивание курьера на краю бревна / кувшинки, Главные проблемы (+8 more)

### Community 7 - "На практике"
Cohesion: 0.09
Nodes (20): Во время изменения, Главное правило, Запрещено, Контекст курса, Перед изменением, После изменения, Правила для AI-агента, 0–10 минут — 10 идей (+12 more)

### Community 9 - "📔 Дневник разработки и архитектурная документация"
Cohesion: 0.08
Nodes (24): 📔 Дневник разработки и архитектурная документация, ⚡ Запрос на изменение №3 (CR-003): «Заказчик передумал — Фаза 2 по порогу прогресса», 📝 Зафиксируйте боль (Анализ стоимости изменения), Мини-задание Лекции 1 — Срез масштаба, Мини-задание Лекции 2 — Четыре строки игрового цикла, Мини-задание Лекции 7 — Шесть строк прогрессии, Ответы на контрольные вопросы (Практика №2 и Лекции 1, 2, 4, 7), 🛠️ Практика: «Один маленький рефакторинг — Нормальный конфиг» (+16 more)

### Community 10 - "package.json"
Cohesion: 0.12
Nodes (16): dependencies, phaser, devDependencies, typescript, vite, engines, node, name (+8 more)

### Community 11 - "Если ничего не работает"
Cohesion: 0.14
Nodes (13): 10. Что отправить преподавателю / AI при проблеме, 1. Проверить Node.js, 2. Проверить Git, 3. Зависимости, 4. Запуск, 5. Белый / пустой экран, 6. TypeScript, 7. Проверка финальной сборки (+5 more)

### Community 12 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleResolution, noEmit, skipLibCheck (+5 more)

### Community 13 - "Подготовка шаблона преподавателем"
Cohesion: 0.50
Nodes (3): Один раз перед курсом, Перед первой практикой, Подготовка шаблона преподавателем

### Community 14 - "CHANGELOG"
Cohesion: 0.29
Nodes (6): CHANGELOG, ДЗ №2 (Практика №2): Стабильная сборка и ответы по архитектуре, ДЗ №3 (Практика №3): UX, стрелки D-Pad, жесты и адаптив, ДЗ №4 (Практика №4): Альфа-версия и производительность, ДЗ №5 (Практика №5) и Лекция 10: Телеметрия и план аналитики, Практика / домашняя работа №1: CYBER COURIER

### Community 16 - "ANALYTICS_PLAN.md"
Cohesion: 0.22
Nodes (8): 1. Вопросы, на которые отвечает аналитика, 2. Карта событий и параметров, 3. Проверка телеметрии, 4. Два числа (заполнить после рассылки 10+ тестировщикам), 5. Воронка (единица подсчёта: `[посетители / визиты]`), 6. Три предварительных вывода и гипотезы (для проверки на данных), 7. Известные ограничения данных, Ожидаемый порядок событий внутри одной попытки

### Community 17 - "Ревью"
Cohesion: 0.40
Nodes (4): Вердикт, Ограничения, остающиеся на стороне студента, Ревью, Чеклист

### Community 18 - "Отчёт Кодера"
Cohesion: 0.50
Nodes (3): Выполненные изменения и коммиты, Отчёт Кодера, Проверки

### Community 19 - "Отчёт Тестировщика"
Cohesion: 0.50
Nodes (3): Вердикт, Отчёт Тестировщика, Статус проверок

## Knowledge Gaps
- **135 isolated node(s):** `name`, `private`, `version`, `type`, `node` (+130 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `GameScene` connect `.update` to `SoundEffects`, `GameScene.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Why does `📔 Дневник разработки и архитектурная документация` connect `📔 Дневник разработки и архитектурная документация` to `ANALYTICS_PLAN.md`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `SoundEffects` connect `SoundEffects` to `.update`, `GameScene.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _135 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `.update` be split into smaller, more focused modules?**
  _Cohesion score 0.09869375907111756 - nodes in this community are weakly interconnected._
- **Should `ANALYTICS_PLAN.md` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Should `GameScene.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._