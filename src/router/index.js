import { createRouter, createWebHistory } from 'vue-router'
import { updateMeta } from '@/composables/useMeta'

// Import page components
import HomePage from '@/pages/HomePage.vue'
import AIInstructionsPage from '@/pages/AIInstructionsPage.vue'
import PlotComponentsPage from '@/pages/PlotComponentsPage.vue'
import StoryCardsPage from '@/pages/StoryCardsPage.vue'
import ScriptsPage from '@/pages/ScriptsPage.vue'
import UltrascriptsPage from '@/pages/UltrascriptsPage.vue'
import WhatsNewPage from '@/pages/WhatsNewPage.vue'
import ContributePage from '@/pages/ContributePage.vue'
import CollectionPage from '@/pages/CollectionPage.vue'
import CreditsPage from '@/pages/CreditsPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
    meta: {
      title: 'BetterRepository V2 - AI Dungeon Resource Hub',
      description: 'BetterRepository V2: curated AI Dungeon resources, Story Card command presets, and BetterDungeon V2 Ultrascripts guides.',
      ogTitle: 'BetterRepository V2',
      ogDescription: 'BetterRepository V2 brings a polished resource library, Story Card command presets, and refreshed BetterDungeon V2 Ultrascripts documentation.',
      path: '/'
    }
  },
  {
    path: '/ai-instructions',
    name: 'AIInstructions',
    component: AIInstructionsPage,
    meta: {
      title: 'AI Instructions - BetterRepository',
      description: 'Pre-built instruction sets, 200+ individual components, and a custom directive builder. Master AI writing style, pacing, and tone for your AI Dungeon adventures.',
      ogTitle: 'AI Instructions - BetterRepository',
      ogDescription: 'Pre-built instruction sets, 200+ individual components, and a custom directive builder. Master AI writing style, pacing, and tone for AI Dungeon.',
      path: '/ai-instructions'
    }
  },
  {
    path: '/plot-components',
    name: 'PlotComponents',
    component: PlotComponentsPage,
    meta: {
      title: 'Plot Components - BetterRepository',
      description: 'Learn to use Plot Essentials, Author\'s Notes, Story Summary, and other plot components to maintain story coherence in AI Dungeon.',
      ogTitle: 'Plot Components - BetterRepository',
      ogDescription: 'Master the backbone of your AI Dungeon stories. Guides and templates for Plot Essentials, Author\'s Notes, Story Summary, and more.',
      path: '/plot-components'
    }
  },
  {
    path: '/story-cards',
    name: 'StoryCards',
    component: StoryCardsPage,
    meta: {
      title: 'Story Cards - BetterRepository',
      description: 'Story Card templates, a visual card builder, and a complete writing guide. Create cards for characters, locations, factions, and items in AI Dungeon.',
      ogTitle: 'Story Cards - BetterRepository',
      ogDescription: 'Story Card templates, a visual card builder, and a complete writing guide for characters, locations, factions, and more in AI Dungeon.',
      path: '/story-cards'
    }
  },
  {
    path: '/scripts',
    name: 'Scripts',
    component: ScriptsPage,
    meta: {
      title: 'Scripts - BetterRepository',
      description: 'Extend AI Dungeon with custom JavaScript. Find ready-to-use scripts and a current scripting API guide for native multi-script adventures.',
      ogTitle: 'Scripts - BetterRepository',
      ogDescription: 'Ready-to-use AI Dungeon scripts, game mechanics, native script composition, and a current API reference with lifecycle hooks.',
      path: '/scripts'
    }
  },
  {
    path: '/ultrascripts',
    name: 'Ultrascripts',
    component: UltrascriptsPage,
    meta: {
      title: 'Ultrascripts - BetterRepository',
      description: 'BetterDungeon\'s cards-based scripting platform for AI Dungeon. Two-way communication, dynamic widgets, external data, and platform-aware modules over the Story Card transport.',
      ogTitle: 'Ultrascripts - BetterRepository',
      ogDescription: 'BetterDungeon V2.1\'s shipped nine-module platform: Widget, WebFetch, AI, SDK, Clock, Weather, Network, System, and Audio over one Story Card runtime.',
      path: '/ultrascripts'
    }
  },
  {
    path: '/collection',
    name: 'Collection',
    component: CollectionPage,
    meta: {
      title: 'My Collection - BetterRepository',
      description: 'Your favorited AI Dungeon resources and recently viewed items, all in one place.',
      ogTitle: 'My Collection - BetterRepository',
      ogDescription: 'Your favorited AI Dungeon resources and recently viewed items, all in one place.',
      path: '/collection'
    }
  },
  {
    path: '/whats-new',
    name: 'WhatsNew',
    component: WhatsNewPage,
    meta: {
      title: 'What\'s New - BetterRepository',
      description: 'BetterRepository release notes: what changed and what was added in each version, including the V2.0 release with My Collection, deep links, and pack export.',
      ogTitle: 'What\'s New - BetterRepository',
      ogDescription: 'Release notes and changelog for BetterRepository — the latest features, additions, and polish in each version.',
      path: '/whats-new'
    }
  },
  {
    path: '/contribute',
    name: 'Contribute',
    component: ContributePage,
    meta: {
      title: 'Contribute - BetterRepository',
      description: 'Help build BetterRepository by submitting AI Instructions, Plot Components, Story Cards, or Scripts. No account needed.',
      ogTitle: 'Contribute to BetterRepository',
      ogDescription: 'Share your AI Dungeon knowledge with the community. Submit guides, templates, scripts, or report improvements. Every contribution makes a difference.',
      path: '/contribute'
    }
  },
  {
    path: '/credits',
    name: 'Credits',
    component: CreditsPage,
    meta: {
      title: 'Credits & Acknowledgments - BetterRepository',
      description: 'Thank you to everyone who contributed guides, resources, and knowledge to BetterRepository and the AI Dungeon community.',
      ogTitle: 'Credits & Acknowledgments - BetterRepository',
      ogDescription: 'Recognizing the community members whose guides, resources, and knowledge made BetterRepository possible.',
      path: '/credits'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFoundPage,
    meta: {
      title: 'Page Not Found - BetterRepository',
      description: 'The page you\'re looking for doesn\'t exist. Browse BetterRepository for AI Dungeon resources.',
      ogTitle: 'Page Not Found - BetterRepository',
      ogDescription: 'This page doesn\'t exist. Head back to BetterRepository to browse AI Instructions, Plot Components, Story Cards, and Scripts for AI Dungeon.',
      path: '/404'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Update document title and meta tags on route change
router.beforeEach((to, from, next) => {
  updateMeta({ ...to.meta, path: to.path })
  next()
})

export default router
