<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { prefs, t, TEAM_BRAND, TEAM_MEMBERS } from '@/services/preferences'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])

function onKey(e) {
  if (e.key === 'Escape' && props.open) emit('close')
}

onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
</script>

<template>
  <Transition name="fade">
    <div v-if="open" class="tm-backdrop" role="dialog" aria-modal="true" :aria-label="t('team.title')" @click.self="emit('close')">
      <div class="tm-dialog" :dir="prefs.lang === 'ar' ? 'rtl' : 'ltr'">
        <div class="tm-head">
          <div class="tm-brand-row">
            <div class="tm-sig-mark mono" dir="ltr">
              Y<sup>2</sup>A<sup>3</sup>F
            </div>
            <div>
              <div class="tm-title-row">
                <h2 class="tm-title">{{ TEAM_BRAND.name }}</h2>
                <span class="badge badge-blue">{{ t('team.badge') }}</span>
              </div>
              <p class="tm-tagline">{{ TEAM_BRAND.tagline[prefs.lang] }}</p>
            </div>
          </div>
          <button type="button" class="tm-close" :aria-label="t('team.close')" @click="emit('close')">✕</button>
        </div>

        <p class="tm-eq">{{ TEAM_BRAND.equationNote[prefs.lang] }}</p>

        <div class="tm-grid">
          <article v-for="m in TEAM_MEMBERS" :key="m.name" class="tm-member">
            <div class="tm-avatar" :class="`accent-${m.accent}`" dir="ltr">{{ m.initials }}</div>
            <div class="tm-info">
              <div class="tm-name">{{ prefs.lang === 'ar' ? m.nameAr : m.name }}</div>
              <div class="tm-role">{{ m.role[prefs.lang] }}</div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.tm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(5, 8, 14, 0.72);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 20px;
}

.tm-dialog {
  width: min(640px, 100%);
  background: var(--bg-card);
  border: 1px solid var(--border-hover);
  border-radius: 18px;
  padding: 22px;
  box-shadow: var(--shadow-pop);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tm-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.tm-brand-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tm-sig-mark {
  min-width: 78px;
  height: 48px;
  padding: 0 13px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  font-weight: 800;
  font-size: 0.98rem;
  letter-spacing: 0.02em;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.18), rgba(101, 163, 13, 0.16));
  border: 1px solid var(--border-hover);
  color: var(--text);
  flex-shrink: 0;
}

.tm-sig-mark sup {
  font-size: 0.68em;
  line-height: 0;
  margin: 0 1px;
  color: var(--cart);
}

.tm-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.tm-title {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--text);
}

.tm-tagline {
  font-size: 0.88rem;
  color: var(--text-2);
  margin-top: 2px;
}

.tm-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-card-2);
  color: var(--text-2);
  display: grid;
  place-items: center;
  font-size: 0.85rem;
}
.tm-close:hover {
  color: var(--text);
  border-color: var(--border-hover);
}

.tm-eq {
  font-size: 0.78rem;
  color: var(--text-2);
  background: var(--bg-card-2);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 9px 12px;
}

.tm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 10px;
}

.tm-member {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--bg-card-2);
}

.tm-avatar {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 0.8rem;
  flex-shrink: 0;
}
.accent-lime {
  background: rgba(217, 249, 54, 0.16);
  color: var(--cart);
  border: 1px solid rgba(217, 249, 54, 0.35);
}
.accent-blue {
  background: rgba(59, 130, 246, 0.16);
  color: var(--browse-2);
  border: 1px solid rgba(59, 130, 246, 0.35);
}
.accent-orange {
  background: rgba(249, 115, 22, 0.16);
  color: var(--outcome);
  border: 1px solid rgba(249, 115, 22, 0.35);
}
.accent-green {
  background: rgba(34, 197, 94, 0.16);
  color: var(--success);
  border: 1px solid rgba(34, 197, 94, 0.35);
}

.tm-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--text);
}

.tm-role {
  font-size: 0.75rem;
  color: var(--text-2);
  margin-top: 2px;
}
</style>
