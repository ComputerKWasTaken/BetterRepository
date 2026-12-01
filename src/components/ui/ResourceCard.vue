<template>
  <div
    :id="'resource-' + resource.id"
    :data-resource-id="resource.id"
    class="resource-card"
    :class="{ 'ring-2 ring-bd-accent-primary': isExpanded, 'ring-2 ring-bd-amber': highlighted }"
    @click="toggleExpand"
  >
    <!-- Card Header -->
    <div class="p-4 pb-3 cursor-pointer">
      <div class="flex items-start justify-between gap-3">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1 flex-wrap">
            <h3 class="font-semibold text-bd-text-primary truncate">{{ resource.name }}</h3>
            <!-- Essential Badge -->
            <span v-if="resource.essential" class="badge badge-popular text-[10px] px-2 py-0.5">
              Essential
            </span>
            <!-- Model Badge -->
            <span v-if="resource.models && resource.models[0] !== 'All Models'" class="badge badge-new text-[10px] px-2 py-0.5">
              {{ resource.models[0] }}
            </span>
          </div>
          <p class="text-sm text-bd-text-secondary line-clamp-2">{{ resource.description }}</p>
          
          <!-- Difficulty & Impact Badges -->
          <div v-if="resource.difficulty || resource.impact" class="flex items-center gap-2 mt-2">
            <span v-if="resource.difficulty" class="px-2 py-0.5 rounded text-[10px] font-medium" :class="difficultyClass">
              {{ resource.difficulty }}
            </span>
            <span v-if="resource.impact" class="px-2 py-0.5 rounded text-[10px] font-medium" :class="impactClass">
              {{ resource.impact }} impact
            </span>
          </div>
        </div>
        <div class="flex items-center gap-0.5 shrink-0">
          <CopyLinkButton :item-id="resource.id" />
          <PackToggleButton :item-id="resource.id" />
          <button
            @click.stop="toggleFavorite"
            class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bd-bg-tertiary transition-colors shrink-0"
            :class="isFavorited ? 'text-bd-accent-primary' : 'text-bd-text-muted hover:text-bd-text-primary'"
            :title="isFavorited ? 'Unfavorite' : 'Favorite'"
            :aria-label="isFavorited ? 'Unfavorite' : 'Favorite'"
          >
            <Heart class="w-4 h-4" :fill="isFavorited ? 'currentColor' : 'none'" />
          </button>
          <button
            @click.stop="toggleExpand"
            class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bd-bg-tertiary transition-colors shrink-0 text-bd-text-muted hover:text-bd-text-primary"
            :title="isExpanded ? 'Collapse' : 'Expand'"
            :aria-label="isExpanded ? 'Collapse' : 'Expand'"
          >
            <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': isExpanded }" />
          </button>
        </div>
      </div>

      <!-- Tags -->
      <SmartTagList
        :tags="resource.tags"
        :max-visible="4"
        :show-core="true"
        :deduplicate="true"
        gap="xs"
        class="mt-2"
      />
    </div>

    <!-- Expanded Content -->
    <Transition name="slide">
      <div v-if="isExpanded" class="border-t border-bd-border-subtle">
        <!-- Purpose -->
        <div v-if="resource.purpose" class="p-4 border-b border-bd-border-subtle">
          <div class="flex items-center gap-2 text-xs text-bd-text-muted mb-2">
            <Info class="w-3.5 h-3.5" />
            <span class="uppercase tracking-wider font-medium">Purpose</span>
          </div>
          <p class="text-sm text-bd-text-secondary">{{ resource.purpose }}</p>
        </div>

        <!-- Content -->
        <div class="p-4">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2 text-xs text-bd-text-muted">
              <FileText class="w-3.5 h-3.5" />
              <span class="uppercase tracking-wider font-medium">Content</span>
            </div>
            <!-- Single copy button when no variants -->
            <button 
              v-if="!hasVariants"
              @click.stop="copyContent(resource.content)"
              class="copy-btn"
            >
              <component :is="copiedIndex === -1 ? Check : Copy" class="w-3.5 h-3.5" />
              {{ copiedIndex === -1 ? 'Copied!' : 'Copy' }}
            </button>
            <!-- Copy all button when variants exist -->
            <button 
              v-else
              @click.stop="copyAllVariants"
              class="copy-btn"
            >
              <component :is="copiedIndex === -2 ? Check : Copy" class="w-3.5 h-3.5" />
              {{ copiedIndex === -2 ? 'Copied All!' : 'Copy All' }}
            </button>
          </div>
          
          <!-- Single content block (no variants) -->
          <pre v-if="!hasVariants" class="code-block whitespace-pre-wrap text-sm">{{ resource.content }}</pre>
          
          <!-- Variants display -->
          <div v-else class="space-y-3">
            <div 
              v-for="(variant, index) in resource.variants" 
              :key="index"
              class="variant-block rounded-lg border border-bd-border-subtle overflow-hidden"
            >
              <div class="flex items-center justify-between px-3 py-2 bg-bd-bg-tertiary border-b border-bd-border-subtle">
                <span class="text-xs font-medium text-bd-text-secondary">{{ variant.label }}</span>
                <button 
                  @click.stop="copyContent(variant.content, index)"
                  class="copy-btn text-xs py-1 px-2"
                >
                  <component :is="copiedIndex === index ? Check : Copy" class="w-3.5 h-3.5" />
                  {{ copiedIndex === index ? 'Copied!' : 'Copy' }}
                </button>
              </div>
              <pre class="code-block whitespace-pre-wrap text-sm m-0 rounded-none border-0">{{ variant.content }}</pre>
            </div>
          </div>
        </div>

        <!-- Combines With -->
        <div v-if="resource.combinesWith && resource.combinesWith.length > 0" class="px-4 pb-4">
          <div class="flex items-start gap-2 p-3 rounded-lg bg-bd-green/10 border border-bd-green/20">
            <Link2 class="w-4 h-4 text-bd-green flex-shrink-0" />
            <div>
              <span class="text-sm text-bd-green font-medium">Works well with:</span>
              <div class="flex flex-wrap gap-1 mt-1">
                <span 
                  v-for="id in resource.combinesWith" 
                  :key="id"
                  class="text-[10px] px-1.5 py-0.5 rounded bg-bd-green/20 text-bd-green"
                >{{ formatId(id) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Credits -->
        <div v-if="resource.credit" class="px-4 pb-4">
          <div class="flex items-start gap-2 p-3 rounded-lg bg-bd-amber/10 border border-bd-amber/20">
            <Users class="w-4 h-4 text-bd-amber flex-shrink-0" />
            <div>
              <span class="text-sm text-bd-amber font-medium">Credits:</span>
              <div class="text-xs text-bd-text-secondary mt-1">
                <div v-if="resource.credit.author" class="flex items-center gap-1">
                  <strong>Author:</strong> {{ resource.credit.author }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Conflicts With -->
        <div v-if="resource.conflicts && resource.conflicts.length > 0" class="px-4 pb-4">
          <div class="flex items-start gap-2 p-3 rounded-lg bg-bd-pink/10 border border-bd-pink/20">
            <AlertTriangle class="w-4 h-4 text-bd-pink flex-shrink-0" />
            <div>
              <span class="text-sm text-bd-pink font-medium">Conflicts with:</span>
              <div class="flex flex-wrap gap-1 mt-1">
                <span 
                  v-for="id in resource.conflicts" 
                  :key="id"
                  class="text-[10px] px-1.5 py-0.5 rounded bg-bd-pink/20 text-bd-pink"
                >{{ formatId(id) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue'
import { usePreferences } from '@/composables/usePreferences'
import { Heart, ChevronDown, Info, FileText, Copy, Check, Link2, Users, AlertTriangle } from 'lucide-vue-next'
import SmartTagList from './SmartTagList.vue'
import CopyLinkButton from './CopyLinkButton.vue'
import PackToggleButton from './PackToggleButton.vue'

const props = defineProps({
  resource: {
    type: Object,
    required: true
  },
  startExpanded: {
    type: Boolean,
    default: false
  },
  highlighted: {
    type: Boolean,
    default: false
  }
})

const toast = inject('toast', () => {})
const { toggleFavorite: toggleFav, isFavorite, addToRecentlyViewed } = usePreferences()

const isExpanded = ref(false)

onMounted(() => {
  if (props.startExpanded) isExpanded.value = true
})
const copiedIndex = ref(null) // null = nothing copied, -1 = single content, -2 = all variants, 0+ = specific variant index

const isFavorited = computed(() => isFavorite(props.resource.id))
const hasVariants = computed(() => props.resource.variants && props.resource.variants.length > 0)

const difficultyClass = computed(() => {
  const classes = {
    'beginner': 'bg-bd-green/20 text-bd-green border border-bd-green/30',
    'intermediate': 'bg-bd-amber/20 text-bd-amber border border-bd-amber/30',
    'advanced': 'bg-bd-pink/20 text-bd-pink border border-bd-pink/30'
  }
  return classes[props.resource.difficulty] || 'bg-bd-tag-bg text-bd-text-muted'
})

const impactClass = computed(() => {
  const classes = {
    'high': 'bg-bd-purple/20 text-bd-purple border border-bd-purple/30',
    'medium': 'bg-bd-blue/20 text-bd-blue border border-bd-blue/30',
    'low': 'bg-bd-tag-bg text-bd-text-muted border border-bd-border-default'
  }
  return classes[props.resource.impact] || 'bg-bd-tag-bg text-bd-text-muted'
})

const formatId = (id) => {
  return id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
}

const toggleExpand = () => {
  addToRecentlyViewed(props.resource.id)
  isExpanded.value = !isExpanded.value
}

const toggleFavorite = () => {
  toggleFav(props.resource.id)
  toast(
    isFavorited.value ? 'Removed from favorites' : 'Added to favorites',
    'success'
  )
}

const copyContent = async (content, index = -1) => {
  try {
    await navigator.clipboard.writeText(content)
    copiedIndex.value = index
    toast('Content copied to clipboard!', 'success')
    setTimeout(() => {
      copiedIndex.value = null
    }, 2000)
  } catch (err) {
    toast('Failed to copy content', 'error')
  }
}

const copyAllVariants = async () => {
  try {
    const allContent = props.resource.variants.map(v => v.content).join('\n')
    await navigator.clipboard.writeText(allContent)
    copiedIndex.value = -2
    toast('All variants copied to clipboard!', 'success')
    setTimeout(() => {
      copiedIndex.value = null
    }, 2000)
  } catch (err) {
    toast('Failed to copy content', 'error')
  }
}
</script>
