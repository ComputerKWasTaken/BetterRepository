<template>
  <div class="space-y-8">
    <!-- Page Header -->
    <header class="relative overflow-hidden rounded-2xl text-center py-6 px-6 bg-bd-bg-secondary border border-bd-border-subtle">
      <div class="relative z-10">
        <div class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-bd-accent-primary/15 mb-3">
          <Megaphone class="w-6 h-6 text-bd-accent-primary" />
        </div>
        <h1 class="text-2xl md:text-3xl font-bold text-bd-text-primary mb-2 tracking-tight">
          What's <span class="text-gradient">New</span>
        </h1>
        <p class="text-bd-text-secondary max-w-xl mx-auto leading-relaxed">
          Changes and additions in each BetterRepository release.
        </p>
      </div>
    </header>

    <!-- V2.0 Release -->
    <section class="card relative overflow-hidden !p-0">
      <div class="absolute top-0 left-0 w-full h-0.5 bg-bd-accent-primary" />
      <div class="p-5 md:p-6 pt-6 md:pt-7">
        <div class="flex items-center gap-3 flex-wrap mb-5">
          <h2 class="text-xl font-bold text-bd-text-primary">V2.0</h2>
          <span class="text-sm text-bd-text-muted">December 1, 2026</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-bd-accent-primary/15 text-bd-accent-light">Latest</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="feature in v2Features"
            :key="feature.title"
            class="rounded-xl bg-bd-bg-primary/60 border border-bd-border-subtle p-4"
          >
            <div class="flex items-center gap-2.5 mb-2">
              <div class="w-9 h-9 rounded-lg bg-bd-accent-primary/15 flex items-center justify-center flex-shrink-0">
                <component :is="feature.icon" class="w-5 h-5 text-bd-accent-primary" />
              </div>
              <h3 class="font-semibold text-bd-text-primary text-sm">{{ feature.title }}</h3>
            </div>
            <ul class="space-y-1.5">
              <li
                v-for="point in feature.points"
                :key="point"
                class="flex gap-2 text-sm text-bd-text-secondary leading-relaxed"
              >
                <span class="mt-[9px] w-1 h-1 rounded-full bg-bd-accent-primary shrink-0" />
                <span>{{ point }}</span>
              </li>
            </ul>
            <router-link
              v-if="feature.cta"
              :to="feature.cta.to"
              class="inline-flex items-center gap-1 mt-3 text-sm text-bd-accent-primary hover:text-bd-accent-light transition-colors"
            >
              {{ feature.cta.label }}
              <ChevronRight class="w-3.5 h-3.5" />
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- V1.7 Release -->
    <section>
      <div class="flex items-center gap-3 flex-wrap mb-4 px-1">
        <h2 class="text-lg font-bold text-bd-text-secondary">V1.7</h2>
        <span class="text-sm text-bd-text-muted">The previous release</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          v-for="feature in v17Features"
          :key="feature.title"
          class="rounded-xl bg-bd-bg-secondary border border-bd-border-subtle p-4"
        >
          <div class="flex items-center gap-2.5 mb-2">
            <div class="w-9 h-9 rounded-lg bg-bd-bg-tertiary flex items-center justify-center flex-shrink-0">
              <component :is="feature.icon" class="w-5 h-5 text-bd-text-secondary" />
            </div>
            <h3 class="font-semibold text-bd-text-secondary text-sm">{{ feature.title }}</h3>
          </div>
          <ul class="space-y-1.5">
            <li
              v-for="point in feature.points"
              :key="point"
              class="flex gap-2 text-sm text-bd-text-muted leading-relaxed"
            >
              <span class="mt-[9px] w-1 h-1 rounded-full bg-bd-text-muted shrink-0" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- CTAs -->
    <section class="flex items-center justify-center gap-3 flex-wrap pb-2">
      <router-link to="/collection" class="btn btn-primary text-sm">
        <Heart class="w-4 h-4" />
        Browse My Collection
      </router-link>
      <router-link to="/ai-instructions" class="btn btn-secondary text-sm">
        <ScrollText class="w-4 h-4" />
        Browse AI Instructions
      </router-link>
    </section>
  </div>
</template>

<script setup>
import {
  Megaphone, Heart, Link2, Package, LayoutDashboard, Sparkles, Wand2,
  Paintbrush, Terminal, Rocket, ChevronRight, ScrollText
} from 'lucide-vue-next'

const v2Features = [
  {
    icon: Heart,
    title: 'My Collection',
    points: [
      'Star any resource to build your own collection page',
      'Recently viewed and one-click export of your favorites'
    ],
    cta: { to: '/collection', label: 'Open My Collection' }
  },
  {
    icon: Link2,
    title: 'Shareable Deep Links',
    points: [
      'Every resource now has a Copy Link button',
      'Links open the right page, expand the resource, and scroll straight to it'
    ]
  },
  {
    icon: Package,
    title: 'Pack Export',
    points: [
      'Add resources to a pack from any card',
      'Copy or download the whole pack as one ready-to-use file'
    ]
  },
  {
    icon: LayoutDashboard,
    title: 'A Leaner Library',
    points: [
      '359 curated resources, every one tagged under a strict 46-tag system',
      'Guides and Ecosystem clutter removed; navigation trimmed to what matters'
    ]
  },
  {
    icon: Sparkles,
    title: 'New Community Resources',
    points: [
      '11 new resources from community submissions, including new AI Instructions, plot components, and scripts'
    ]
  },
  {
    icon: Wand2,
    title: 'Polished Throughout',
    points: [
      'Compact cards with clear actions, a wider layout, and a proper footer on every page',
      'Faster loads — the site logo shrank from 1.4 MB to 36 KB'
    ]
  }
]

const v17Features = [
  {
    icon: Paintbrush,
    title: 'Design Refresh',
    points: [
      'A cleaner, quieter interface across the whole library'
    ]
  },
  {
    icon: Terminal,
    title: 'Story Card Command Presets',
    points: [
      'Copy-ready presets for the Story Card Command tab in AI Dungeon'
    ]
  },
  {
    icon: Rocket,
    title: 'Ultrascripts Guides',
    points: [
      'BetterDungeon V2 documentation for the Widget, SDK, modules, and templates'
    ]
  }
]
</script>
