/**
 * App 内 WebView 打开教程时请在 URL 上附带查询参数：client=app
 * 例如：https://example.com/tutorial?client=app
 * 进入后会在 sessionStorage 中记住，子路由跳转无需重复带参。
 */
const STORAGE_KEY = 'cloudphoto:tutorial-app-client';

/**
 * @returns 是否处于「仅教程」的 App 嵌入模式
 */
export function syncTutorialAppClientFromLocation(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('client') === 'app') {
      sessionStorage.setItem(STORAGE_KEY, '1');
      return true;
    }
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}
