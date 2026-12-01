<template>
  <button
    v-if="entry"
    @click.stop="copyLink"
    class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bd-bg-tertiary transition-colors shrink-0 text-bd-text-muted hover:text-bd-text-primary"
    title="Copy link"
    :aria-label="`Copy link to ${entry.item.name}`"
  >
    <component :is="copied ? Check : Link2" class="w-4 h-4" />
  </button>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { Link2, Check } from 'lucide-vue-next'
import { findResource } from '@/data/resourceIndex'

const props = defineProps({
  itemId: {
    type: String,
    required: true
  }
})

const toast = inject('toast', () => {})
const copied = ref(false)

const entry = computed(() => findResource(props.itemId))

const copyLink = async () => {
  if (!entry.value) return
  const { route, tab, id } = entry.value
  const url = `${window.location.origin}${route}?tab=${encodeURIComponent(tab)}&item=${encodeURIComponent(id)}`
  try {
    await navigator.clipboard.writeText(url)
    copied.value = true
    toast('Link copied to clipboard!', 'success')
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    toast('Failed to copy link', 'error')
  }
}
</script>
