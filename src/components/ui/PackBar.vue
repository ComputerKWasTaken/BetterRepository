<template>
  <Transition name="slide-up">
    <div
      v-if="packIds.length > 0"
      class="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg bg-bd-bg-secondary border border-bd-accent-primary/40 backdrop-blur-card"
      style="z-index: var(--bd-z-sticky)"
      role="region"
      aria-label="Pack export"
    >
      <div class="flex items-center gap-2">
        <Package class="w-4 h-4 text-bd-accent-primary" />
        <span class="text-sm font-medium text-bd-text-primary whitespace-nowrap">
          {{ packIds.length }} item{{ packIds.length === 1 ? '' : 's' }} in pack
        </span>
      </div>
      <div class="flex items-center gap-2">
        <button @click="copyPack" class="btn btn-secondary text-xs py-1.5 px-3">
          <Copy class="w-3.5 h-3.5" />
          {{ copied ? 'Copied!' : 'Copy' }}
        </button>
        <button @click="downloadPack" class="btn btn-primary text-xs py-1.5 px-3">
          <Download class="w-3.5 h-3.5" />
          Download
        </button>
        <button @click="clearPack" class="btn btn-secondary text-xs py-1.5 px-3">
          <X class="w-3.5 h-3.5" />
          Clear
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { Package, Copy, Download, X } from 'lucide-vue-next'
import { usePreferences } from '@/composables/usePreferences'
import { findResource, buildItemsText } from '@/data/resourceIndex'
import { downloadTextFile } from '@/utils/download'

const toast = inject('toast', () => {})
const { preferences, clearPack } = usePreferences()

const copied = ref(false)

const packIds = computed(() => preferences.value.packIds || [])

const packEntries = () => packIds.value.map(id => findResource(id)).filter(Boolean)

const copyPack = async () => {
  try {
    const text = await buildItemsText(packEntries())
    await navigator.clipboard.writeText(text)
    copied.value = true
    toast('Pack copied to clipboard!', 'success')
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    toast('Failed to copy pack', 'error')
  }
}

const downloadPack = async () => {
  const text = await buildItemsText(packEntries())
  if (downloadTextFile(text, 'betterrepository-pack.txt')) {
    toast('Pack downloaded', 'success')
  } else {
    toast('Failed to download pack', 'error')
  }
}
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.slide-up-enter-from,
.slide-up-leave-to {
  transform: translate(-50%, 1rem);
  opacity: 0;
}
</style>
