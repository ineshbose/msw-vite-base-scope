<script setup lang="ts">
const scope = ref('');
const result = ref('');

onMounted(async () => {
  const registrations = await navigator.serviceWorker.getRegistrations();
  scope.value = registrations.map((registration) => registration.scope).join(', ') || 'none';
  result.value = await fetch('https://api.example.com/greeting')
    .then((response) => response.text())
    .catch((error) => `request failed: ${error.message}`);
});
</script>

<template>
  <main>
    <p>Worker scope: <code data-testid="scope">{{ scope }}</code></p>
    <p>Response: <code data-testid="result">{{ result }}</code></p>
  </main>
</template>
