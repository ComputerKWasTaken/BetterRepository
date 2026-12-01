<template>
  <button
    @click.stop="toggle"
    class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bd-bg-tertiary transition-colors shrink-0"
    :class="inPack ? 'text-bd-accent-primary' : 'text-bd-text-muted hover:text-bd-text-primary'"
    :title="inPack ? 'Remove from pack' : 'Add to pack'"
    :aria-label="inPack ? 'Remove from pack' : 'Add to pack'"
  >
    <component :is="inPack ? Check : PackagePlus" class="w-4 h-4" />
  </button>
</template>

<script setup>
import { computed, inject } from 'vue'
import { PackagePlus, Check } from 'lucide-vue-next'
import { usePreferences } from '@/composables/usePreferences'

const props = defineProps({
  itemId: {
    type: String,
    required: true
  }
})

const toast = inject('toast', () => {})
const { togglePack, isInPack } = usePreferences()

const inPack = computed(() => isInPack(props.itemId))

const toggle = () => {
  togglePack(props.itemId)
  toast(inPack.value ? 'Added to pack' : 'Removed from pack', 'success')
}
</script>
