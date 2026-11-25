/**
 * Единая функция отправки событий в Яндекс.Метрику.
 * Игра продолжает работать при недоступности аналитики.
 */

type Params = Record<string, string | number | boolean>;

const COUNTER_ID = 114661711;

export function track(event: string, params: Params = {}): void {
  const data = { ...params, game_version: '1.0.0' };

  // Локальный журнал — вызовы видны при разработке
  if (import.meta.env.DEV) {
    console.log('[analytics]', event, data);
  }

  // Отправка цели: reachGoal получает имя и параметры
  const ymFn = (window as Window & { ym?: (id: number, method: string, goal: string, params: Params) => void }).ym;
  if (typeof ymFn === 'function') {
    try {
      ymFn(COUNTER_ID, 'reachGoal', event, data);
    } catch (error) {
      console.warn('[analytics] error', error);
    }
  }
}
