import { http, HttpResponse } from 'msw';

export default defineNuxtPlugin(async () => {
  if (!import.meta.dev) return;

  const { network } = await import('virtual:msw');
  network.configure({
    handlers: [http.get('https://api.example.com/greeting', () => HttpResponse.json({ greeting: 'mocked' }))],
  });
  await network.enable();
});
