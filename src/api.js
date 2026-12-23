import {useEffect, useState} from 'react';

export async function requestJson(path, options) {
  let response;
  let body;
  try {
    response = await fetch(path, options);
    body = await response.json();
  } catch {
    throw new Error('Không kết nối được với máy chủ. Vui lòng thử lại.');
  }
  if (!response.ok) throw new Error(body.error || 'Yêu cầu gặp lỗi. Vui lòng thử lại.');
  return body;
}

export function useResource(path) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    requestJson(path, {signal: controller.signal})
      .then((data) => {
        if (!controller.signal.aborted) setResult({path, data, error: ''});
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({path, data: null, error: 'Không tải được dữ liệu. Vui lòng thử lại.'});
        }
      });
    return () => controller.abort();
  }, [path]);

  const updateData = (update) => {
    setResult((current) => ({...current, data: update(current.data)}));
  };

  return {
    data: result?.path === path ? result.data : null,
    error: result?.path === path ? result.error : '',
    updateData,
  };
}

export function formatDate(date) {
  return date.split('-').reverse().join('/');
}
