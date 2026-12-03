<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import TeamModal from '@/components/TeamModal.vue'
import {
  checkConnection,
  connectionStatus,
  dataSource,
  ENV_BASE_URL,
  resetSettings,
  retestConnection,
  setBaseUrl,
  setMode,
  settings,
} from '@/services/config'
import { prefs, t, TEAM_BRAND, toggleLang, toggleTheme } from '@/services/preferences'

const popoverOpen = ref(false)
const teamOpen = ref(false)
const gearWrap = ref(null)
const urlDraft = ref(settings.baseUrl)
const testing = ref(false)

watch(
  () => settings.baseUrl,
  (v) => {
    urlDraft.value = v
  },
)

function togglePopover() {
  popoverOpen.value = !popoverOpen.value
  if (popoverOpen.value) urlDraft.value = settings.baseUrl
}

function applyUrl() {
  setBaseUrl(urlDraft.value)
}

async function handleRetest() {
  testing.value = true
  try {
    await retestConnection()
  } finally {
    testing.value = false
  }
}

function handleReset() {
  resetSettings()
  urlDraft.value = settings.baseUrl
}

function onDocClick(e) {
  if (!popoverOpen.value) return
  if (gearWrap.value && !gearWrap.value.contains(e.target)) {
    popoverOpen.value = false
  }
}

function onKeyDown(e) {
  if (e.key === 'Escape' && popoverOpen.value) popoverOpen.value = false
}

onMounted(() => {
  checkConnection()
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKeyDown)
})

const modes = [
  { id: 'auto', key: 'conn.modeAuto' },
  { id: 'live', key: 'conn.modeLive' },
  { id: 'mock', key: 'conn.modeMock' },
]
</script>

<template>
  <div class="shell">
    <header class="navbar">
      <div class="navbar-inner">
        <!-- Brand + live API status -->
        <div class="brand-cluster">
          <RouterLink to="/" class="brand" aria-label="DealMind AI home">
            <svg class="brand-svg" viewBox="0 0 44 36" fill="none" aria-hidden="true">
              <path
                d="M15 13 L18.5 5.5 H25.5 L29 13"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M4 13 H40 L35.5 30.5 Q34.8 32.5 32.5 32.5 H11.5 Q9.2 32.5 8.5 30.5 Z"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
              />
              <path
                d="M6.2 19.5 H37.8 M7.7 26 H36.3 M13.5 13 L15 32.5 M22 13 V32.5 M30.5 13 L29 32.5"
                stroke="currentColor"
                stroke-width="1.25"
                stroke-opacity="0.7"
              />
            </svg>
            <div class="brand-copy">
              <div class="brand-title">
                <span class="brand-name">DealMind AI</span>
                <span class="brand-sep" aria-hidden="true">|</span>
                <span class="brand-sub">{{ t('brand.sub') }}</span>
              </div>
              <div class="status-line" :title="`Source: ${dataSource} (${settings.baseUrl || 'relative /api'})`">
                <span class="status-dot" :class="`tone-${connectionStatus.tone}`" aria-hidden="true" />
                <span class="status-label">{{ t(`status.${connectionStatus.label}`, connectionStatus.label) }}</span>
                <span class="status-sep" aria-hidden="true">|</span>
                <span class="status-detail">{{ t(`status.${connectionStatus.detail}`, connectionStatus.detail) }}</span>
              </div>
            </div>
          </RouterLink>
        </div>

        <!-- Right navigation tabs + theme/lang/settings controls -->
        <div class="nav-right">
          <nav class="nav-tabs" aria-label="Primary">
            <RouterLink to="/" class="nav-tab" exact-active-class="active">{{ t('nav.analytics') }}</RouterLink>
            <RouterLink to="/replay" class="nav-tab" active-class="active">{{ t('nav.replay') }}</RouterLink>
            <RouterLink to="/models" class="nav-tab" active-class="active">{{ t('nav.models') }}</RouterLink>
          </nav>

          <div class="nav-controls">
            <button
              type="button"
              class="ctrl-btn lang-btn"
              :aria-label="t('lang.aria')"
              :title="t('lang.aria')"
              @click="toggleLang"
            >
              {{ t('lang.toggle') }}
            </button>

            <button
              type="button"
              class="ctrl-btn"
              :aria-label="prefs.theme === 'dark' ? t('theme.toLight') : t('theme.toDark')"
              :title="prefs.theme === 'dark' ? t('theme.toLight') : t('theme.toDark')"
              @click="toggleTheme"
            >
              <!-- Sun icon (shown in dark mode to switch to light) -->
              <svg v-if="prefs.theme === 'dark'" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9">
                <circle cx="12" cy="12" r="4" />
                <path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
              </svg>
              <!-- Moon icon (shown in light mode to switch to dark) -->
              <svg v-else viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              </svg>
            </button>

            <div ref="gearWrap" class="gear-wrap">
              <button
                type="button"
                class="ctrl-btn"
                :class="{ open: popoverOpen }"
                aria-label="API and data source settings"
                :aria-expanded="popoverOpen"
                @click="togglePopover"
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9">
                  <circle cx="12" cy="12" r="3" />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.43 1.07H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
                  />
                </svg>
              </button>

              <Transition name="fade">
                <div
                  v-if="popoverOpen"
                  class="settings-popover"
                  role="dialog"
                  aria-label="Connection settings"
                  :dir="prefs.lang === 'ar' ? 'rtl' : 'ltr'"
                >
                  <div class="pop-head">
                    <div>
                      <div class="pop-title">{{ t('conn.title') }}</div>
                      <div class="pop-sub">{{ t('conn.sub') }}</div>
                    </div>
                    <span class="badge" :class="dataSource === 'live' ? 'badge-green' : 'badge-amber'">
                      {{ dataSource === 'live' ? t('conn.live') : t('conn.mock') }}
                    </span>
                  </div>

                  <div class="pop-section">
                    <div class="eyebrow">{{ t('conn.sourceMode') }}</div>
                    <div class="mode-list">
                      <button
                        v-for="m in modes"
                        :key="m.id"
                        type="button"
                        class="mode-opt"
                        :class="{ active: settings.mode === m.id }"
                        @click="setMode(m.id)"
                      >
                        <span class="radio-dot" />
                        <span>{{ t(m.key) }}</span>
                      </button>
                    </div>
                  </div>

                  <div class="pop-section">
                    <label class="eyebrow" for="api-base-input">{{ t('conn.baseUrl') }}</label>
                    <form class="url-row" dir="ltr" @submit.prevent="applyUrl">
                      <input
                        id="api-base-input"
                        v-model="urlDraft"
                        type="url"
                        class="url-input mono"
                        :placeholder="ENV_BASE_URL || 'http://localhost:8000'"
                        spellcheck="false"
                      />
                      <button type="submit" class="btn btn-sm btn-blue">{{ t('conn.apply') }}</button>
                    </form>
                    <div class="pop-hint">{{ t('conn.hint') }}</div>
                  </div>

                  <div class="pop-foot">
                    <button type="button" class="btn btn-sm" :disabled="testing || settings.mode === 'mock'" @click="handleRetest">
                      {{ testing ? t('conn.checking') : t('conn.test') }}
                    </button>
                    <button type="button" class="btn btn-sm btn-ghost" @click="handleReset">{{ t('conn.reset') }}</button>
                  </div>
                </div>
              </Transition>
            </div>
          </div>
        </div>
      </div>
    </header>

    <main class="main-wrap">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <span class="footer-meta" :dir="prefs.lang === 'ar' ? 'rtl' : 'ltr'">
          DealMind AI · {{ t('footer.meta') }}
        </span>

        <button type="button" class="fayyaa-sig" :dir="prefs.lang === 'ar' ? 'rtl' : 'ltr'" @click="teamOpen = true" :title="TEAM_BRAND.equationNote[prefs.lang]">
          <span class="sig-prefix">{{ t('footer.craftedBy') }}</span>
          <span class="sig-name">{{ TEAM_BRAND.name }}</span>
          <span class="sig-mark mono" dir="ltr">Y<sup>2</sup>A<sup>3</sup>F</span>
          <span class="sig-dot" aria-hidden="true">·</span>
          <span class="sig-tagline">{{ TEAM_BRAND.tagline[prefs.lang] }}</span>
        </button>
      </div>
    </footer>

    <TeamModal :open="teamOpen" @close="teamOpen = false" />
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--bg-nav);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.navbar-inner {
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 12px var(--page-pad);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-svg {
  width: 38px;
  height: 32px;
  flex-shrink: 0;
  color: var(--cart);
  filter: drop-shadow(0 0 8px rgba(217, 249, 54, 0.22));
}

.brand-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.brand-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}

.brand-name {
  font-size: 1.08rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
}

.brand-sep {
  color: var(--text-3);
  font-weight: 300;
}

.brand-sub {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--text-2);
}

.status-line {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  line-height: 1.2;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex-shrink: 0;
}
.tone-green {
  background: var(--success);
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.8);
}
.tone-amber {
  background: var(--warning);
  box-shadow: 0 0 8px rgba(245, 158, 11, 0.7);
}
.tone-red {
  background: var(--danger);
  box-shadow: 0 0 8px rgba(239, 68, 68, 0.7);
}
.tone-muted {
  background: var(--text-3);
}

.status-label {
  color: var(--text);
  font-weight: 600;
}
.status-sep {
  color: var(--text-3);
}
.status-detail {
  color: var(--text-2);
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.nav-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-tab {
  padding: 7px 15px;
  border-radius: 9px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-2);
  border: 1px solid transparent;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
}

.nav-tab:hover {
  color: var(--text);
  background: var(--bg-elev);
}

.nav-tab.active {
  background: var(--browse);
  color: #fff;
  border-color: rgba(59, 130, 246, 0.6);
  box-shadow: 0 0 18px rgba(37, 99, 235, 0.3);
}

.nav-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.gear-wrap {
  position: relative;
}

.ctrl-btn {
  min-width: 36px;
  height: 36px;
  padding: 0 9px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-2);
  border: 1px solid var(--border);
  background: var(--bg-card);
  transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
}
.ctrl-btn:hover,
.ctrl-btn.open {
  color: var(--text);
  border-color: var(--border-hover);
  background: var(--bg-elev);
}

.lang-btn {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.settings-popover {
  position: absolute;
  right: 0;
  top: calc(100% + 10px);
  width: min(330px, calc(100vw - 32px));
  background: var(--bg-card);
  border: 1px solid var(--border-hover);
  border-radius: 14px;
  padding: 16px;
  box-shadow: var(--shadow-pop);
  display: flex;
  flex-direction: column;
  gap: 14px;
  z-index: 60;
}

.pop-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}
.pop-title {
  font-size: 0.9rem;
  font-weight: 650;
}
.pop-sub {
  font-size: 0.74rem;
  color: var(--text-2);
}

.pop-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mode-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.mode-opt {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--bg-card-2);
  font-size: 0.8rem;
  color: var(--text-2);
  text-align: start;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}
.mode-opt:hover {
  border-color: var(--border-hover);
  color: var(--text);
}
.mode-opt.active {
  border-color: rgba(59, 130, 246, 0.55);
  background: rgba(37, 99, 235, 0.12);
  color: var(--text);
  font-weight: 600;
}
.radio-dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  border: 2px solid var(--text-3);
  flex-shrink: 0;
}
.mode-opt.active .radio-dot {
  border-color: var(--browse-2);
  background: radial-gradient(circle, var(--browse-2) 45%, transparent 50%);
}

.url-row {
  display: flex;
  gap: 6px;
}
.url-input {
  flex: 1;
  min-width: 0;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-canvas);
  color: var(--text);
  font-size: 0.78rem;
}
.url-input:focus {
  outline: none;
  border-color: var(--browse-2);
}
.pop-hint {
  font-size: 0.72rem;
  color: var(--text-3);
}

.pop-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid var(--border);
}

.main-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.site-footer {
  border-top: 1px solid var(--border);
  background: var(--bg-footer);
}

.footer-inner {
  max-width: var(--page-max);
  margin: 0 auto;
  padding: 13px var(--page-pad);
  font-size: 0.75rem;
  color: var(--text-3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.fayyaa-sig {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-2);
  font-size: 0.75rem;
  transition: border-color 0.15s ease, transform 0.15s ease, color 0.15s ease;
}

.fayyaa-sig:hover {
  border-color: var(--border-hover);
  color: var(--text);
  transform: translateY(-1px);
}

.sig-name {
  font-weight: 800;
  letter-spacing: 0.05em;
  color: var(--text);
}

.sig-mark {
  padding: 1px 6px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.72rem;
  background: rgba(37, 99, 235, 0.14);
  border: 1px solid rgba(59, 130, 246, 0.35);
  color: var(--browse-2);
}

.sig-mark sup {
  font-size: 0.72em;
}

.sig-dot {
  color: var(--text-3);
}

.sig-tagline {
  color: var(--text-2);
  font-weight: 500;
}
</style>
