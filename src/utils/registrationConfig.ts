// Tự động đóng cổng đăng ký sau hết ngày 08/12/2026 (tức 00:00:00 ngày 09/12/2026 GMT+7)
export const REGISTRATION_CLOSE_ISO = '2026-12-09T00:00:00+07:00';
export const REGISTRATION_CLOSE_TIMESTAMP = new Date(REGISTRATION_CLOSE_ISO).getTime();
export const REGISTRATION_CLOSE_LABEL = '23:59 ngày 08.12.2026';

export function isRegistrationClosed(now: number = Date.now()): boolean {
  return now >= REGISTRATION_CLOSE_TIMESTAMP;
}
