<script setup lang="ts">
useSeoMeta({
  title: '渲染實驗：SSR、水合與 useState',
  description:
    '廖哲皓（Howard Liao）的 Nuxt 渲染實驗頁：比較伺服器產生的時間與瀏覽器水合後的時間，觀察 useState 如何把伺服器的值帶到瀏覽器。',
});

const format = (d: Date) =>
  d.toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false });

// 在伺服器設定，透過 payload 帶到瀏覽器，水合後不會變
const serverTime = useState('lab-server-time', () => format(new Date()));

// 只在瀏覽器設定
const clientTime = ref('（等待瀏覽器執行）');
const clicks = ref(0);
onMounted(() => {
  clientTime.value = format(new Date());
});

const sample = `// 在伺服器設定，透過 payload 帶到瀏覽器
const serverTime = useState('lab-server-time', () => format(new Date()));

// 只在瀏覽器執行
const clientTime = ref('');
onMounted(() => {
  clientTime.value = format(new Date());
});`;
</script>

<template>
  <div>
    <h1>渲染實驗</h1>
    <p class="lead">這一頁沒有預先產生，每次請求都在伺服器重新渲染（SSR）。</p>

    <div class="box">
      <p>伺服器產生這頁的時間：<strong>{{ serverTime }}</strong></p>
      <p>瀏覽器水合完成的時間：<strong>{{ clientTime }}</strong></p>
      <p style="margin: 0">
        <button type="button" @click="clicks++">點我（{{ clicks }}）</button>
        <span class="meta">　按鈕能點，代表水合完成、頁面可以互動了</span>
      </p>
    </div>

    <h2>怎麼觀察</h2>
    <ol>
      <li>每次重新整理，伺服器時間都會更新：這頁是即時在伺服器產生的。</li>
      <li>伺服器時間在水合後不會被瀏覽器的時間蓋掉，因為 useState 把伺服器的值帶過來了。</li>
      <li>如果用「檢視原始碼」看 HTML，只會看到伺服器時間；瀏覽器時間要等 JavaScript 執行後才有。</li>
    </ol>

    <h2>和其他頁面的差別</h2>
    <ul>
      <li>首頁、筆記頁：建置時預先產生，部署之前內容都不會變。</li>
      <li>這一頁：每次請求都在伺服器產生。</li>
    </ul>
    <p>
      設定方式請看筆記〈<NuxtLink to="/articles/route-rules">routeRules：同一個專案，不同頁面用不同渲染方式</NuxtLink>〉，
      useState 的說明在〈<NuxtLink to="/articles/shared-state">useState 與 SSR 的共用狀態</NuxtLink>〉。
    </p>

    <h2>程式碼</h2>
    <pre><code>{{ sample }}</code></pre>
  </div>
</template>
