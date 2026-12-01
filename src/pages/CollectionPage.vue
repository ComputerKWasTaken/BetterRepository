<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <header class="relative overflow-hidden rounded-2xl text-center py-7 px-6 bg-bd-bg-secondary border border-bd-border-subtle">
      <div class="relative z-10">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-bd-accent-primary/15 mb-3">
          <Heart class="w-6 h-6 text-bd-accent-primary" />
        </div>
        <h1 class="text-2xl md:text-3xl font-bold text-bd-text-primary mb-2 tracking-tight">
          My <span class="text-gradient">Collection</span>
        </h1>
        <p class="text-bd-text-secondary max-w-xl mx-auto leading-relaxed">
          Everything you've favorited, in one place — plus what you've opened most recently.
        </p>
      </div>
    </header>

    <!-- Recently Viewed -->
    <section v-if="recentEntries.length > 0">
      <div class="section-header">
        <Clock class="w-4 h-4" />
        <span>Recently Viewed</span>
      </div>
      <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <router-link
          v-for="entry in recentEntries"
          :key="entry.id"
          :to="{ path: entry.route, query: { tab: entry.tab, item: entry.id } }"
          class="flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-bd-bg-secondary border border-bd-border-subtle hover:border-bd-accent-primary/40 transition-colors"
        >
          <span class="text-sm font-medium text-bd-text-primary whitespace-nowrap">{{ entry.item.name }}<span v-if="recentSuffix(entry)" class="text-xs font-normal text-bd-text-muted"> · {{ recentSuffix(entry) }}</span></span>
        </router-link>
      </div>
    </section>

    <!-- Favorites -->
    <section>
      <div class="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div class="section-header !mb-0">
          <Heart class="w-4 h-4" />
          <span>Favorites ({{ visibleFavorites.length }})</span>
        </div>
        <div v-if="visibleFavorites.length > 0" class="flex items-center gap-2">
          <button @click="copyFavorites" class="btn btn-secondary text-sm">
            <Copy class="w-4 h-4" />
            {{ copied ? 'Copied!' : 'Copy All' }}
          </button>
          <button @click="downloadFavorites" class="btn btn-primary text-sm">
            <Download class="w-4 h-4" />
            Download .txt
          </button>
        </div>
      </div>

      <!-- Locked NSFW favorites notice -->
      <div v-if="lockedNsfwCount > 0" class="card border-bd-red/30 bg-bd-red/5 flex items-center gap-3 mb-4">
        <Lock class="w-5 h-5 text-bd-red flex-shrink-0" />
        <p class="text-sm text-bd-text-secondary flex-1">
          {{ lockedNsfwCount }} favorited item{{ lockedNsfwCount === 1 ? ' is' : 's are' }} NSFW and hidden until you verify you're 18+.
        </p>
        <button @click="verifyAge" class="btn btn-secondary text-sm flex-shrink-0">
          Verify 18+
        </button>
      </div>

      <!-- Empty State -->
      <div v-if="visibleFavorites.length === 0 && lockedNsfwCount === 0" class="text-center py-10 card">
        <Heart class="w-12 h-12 text-bd-text-muted mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-bd-text-primary mb-2">No favorites yet</h3>
        <p class="text-bd-text-secondary max-w-md mx-auto mb-6">
          Tap the heart on any instruction, template, story card, preset, or script and it'll show up here.
        </p>
        <div class="flex items-center justify-center gap-3 flex-wrap">
          <router-link to="/ai-instructions" class="btn btn-primary text-sm">Browse AI Instructions</router-link>
          <router-link to="/plot-components" class="btn btn-secondary text-sm">Plot Components</router-link>
          <router-link to="/story-cards" class="btn btn-secondary text-sm">Story Cards</router-link>
          <router-link to="/scripts" class="btn btn-secondary text-sm">Scripts</router-link>
        </div>
      </div>

      <!-- Grouped by type -->
      <div v-else class="space-y-8">
        <section v-for="group in favoriteGroups" :key="group.type">
          <div class="flex items-center gap-3 mb-4">
            <h3 class="font-semibold text-bd-text-primary">{{ group.label }}</h3>
            <span class="text-xs text-bd-text-muted">{{ group.sublabel }}</span>
            <span class="ml-auto tag">{{ group.entries.length }}</span>
          </div>
          <div class="grid gap-3">
            <template v-for="entry in group.entries" :key="entry.id">
              <ResourceCard
                v-if="entry.type === 'ai-instructions' || entry.type === 'plot-components'"
                :resource="entry.item"
              />
              <ResourceCard
                v-else-if="entry.type === 'ai-sets'"
                :resource="setAsResource(entry.item)"
              />
              <StoryCardItem
                v-else-if="entry.type === 'story-cards'"
                :card="entry.item"
                type="example"
              />
              <StoryCardItem
                v-else-if="entry.type === 'story-card-templates'"
                :card="entry.item"
                type="template"
              />
              <StoryCardPresetItem
                v-else-if="entry.type === 'story-card-presets'"
                :preset="entry.item"
              />
              <ScriptItem
                v-else-if="entry.type === 'scripts'"
                :script="entry.item"
              />
            </template>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { Heart, Clock, Copy, Download, Lock } from 'lucide-vue-next'
import { usePreferences } from '@/composables/usePreferences'
import { RESOURCE_TYPES, findResource, buildItemsText } from '@/data/resourceIndex'
import { getSetContent } from '@/data/aiInstructions'
import { downloadTextFile } from '@/utils/download'
import ResourceCard from '@/components/ui/ResourceCard.vue'
import StoryCardItem from '@/components/ui/StoryCardItem.vue'
import StoryCardPresetItem from '@/components/ui/StoryCardPresetItem.vue'
import ScriptItem from '@/components/ui/ScriptItem.vue'

const toast = inject('toast', () => {})
const { preferences, verifyAge } = usePreferences()

const copied = ref(false)

const isNsfwItem = (item) => item.category === 'nsfw' || (Array.isArray(item.tags) && item.tags.includes('nsfw'))
const nsfwVerified = computed(() => preferences.value.nsfwVerified === true)

const favoriteEntries = computed(() =>
  (preferences.value.favoriteIds || []).map(id => findResource(id)).filter(Boolean)
)

const lockedNsfwCount = computed(() =>
  nsfwVerified.value ? 0 : favoriteEntries.value.filter(e => isNsfwItem(e.item)).length
)

const visibleFavorites = computed(() =>
  nsfwVerified.value ? favoriteEntries.value : favoriteEntries.value.filter(e => !isNsfwItem(e.item))
)

const favoriteGroups = computed(() => {
  const groups = []
  for (const t of RESOURCE_TYPES) {
    const entries = visibleFavorites.value.filter(e => e.type === t.type)
    if (entries.length > 0) {
      groups.push({ type: t.type, label: t.label, sublabel: t.sublabel, entries })
    }
  }
  return groups
})

const recentEntries = computed(() =>
  (preferences.value.recentlyViewed || []).map(id => findResource(id)).filter(Boolean)
)

// Type suffix for a Recently Viewed pill: shown only when the resource name
// doesn't already contain the type word (avoids "Character Template · Templates").
const recentSuffix = (entry) => {
  const name = (entry.item.name || '').toLowerCase()
  const typeWord = entry.sublabel || entry.label || ''
  if (!typeWord) return ''
  if (name.includes(typeWord.toLowerCase())) return ''
  if (entry.label && name.includes(entry.label.toLowerCase())) return ''
  return typeWord
}

// Sets store their content behind getSetContent(); adapt them to the
// { content } shape ResourceCard renders.
const setAsResource = (set) => ({ ...set, content: getSetContent(set) })

const copyFavorites = async () => {
  try {
    const text = await buildItemsText(visibleFavorites.value, 'Favorites')
    await navigator.clipboard.writeText(text)
    copied.value = true
    toast('Favorites copied to clipboard!', 'success')
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    toast('Failed to copy favorites', 'error')
  }
}

const downloadFavorites = async () => {
  const text = await buildItemsText(visibleFavorites.value, 'Favorites')
  if (downloadTextFile(text, 'betterrepository-favorites.txt')) {
    toast('Favorites downloaded', 'success')
  } else {
    toast('Failed to download favorites', 'error')
  }
}
</script>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
