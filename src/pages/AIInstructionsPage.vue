<template>
  <div class="space-y-8">
    <!-- Page Header with animated hero -->
    <header class="ai-hero relative overflow-hidden rounded-2xl py-6 px-6">
      <div class="relative z-10 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-bd-accent-primary/15 flex items-center justify-center flex-shrink-0">
          <ScrollText class="w-6 h-6 text-bd-accent-primary" />
        </div>
        <div>
          <h1 class="text-2xl md:text-3xl font-bold text-bd-text-primary tracking-tight">
            AI <span class="text-gradient">Instructions</span>
          </h1>
          <p class="text-bd-text-secondary mt-1 leading-relaxed">
            Master the art of guiding AI behavior with Instruction Sets and individual components.
          </p>
        </div>
      </div>
    </header>

    <!-- Tab Navigation -->
    <div class="flex gap-2 border-b border-bd-border-subtle pb-2 overflow-x-auto" role="tablist" aria-label="AI Instruction sections">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        role="tab"
        :aria-selected="activeTab === tab.id"
        @click="switchTab(tab.id)"
        class="px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap"
        :class="activeTab === tab.id 
          ? 'bg-bd-accent-primary/20 text-bd-accent-light' 
          : 'text-bd-text-muted hover:text-bd-text-primary hover:bg-bd-bg-tertiary'"
      >
        <component :is="tab.icon" class="w-4 h-4" />
        {{ tab.label }}
      </button>
    </div>

    <!-- ==================== SETS TAB ==================== -->
    <template v-if="activeTab === 'sets'">
      <div class="space-y-6 animate-fade-in">
        <!-- Sets Introduction -->
        <div class="card border-bd-border-subtle relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-0.5 bg-bd-accent-primary/70" />
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-xl bg-bd-accent-primary/15 flex items-center justify-center flex-shrink-0">
              <Layers class="w-6 h-6 text-bd-accent-primary" />
            </div>
            <div class="flex-1">
              <h2 class="text-lg font-semibold text-bd-text-primary mb-1">Pre-Built Instruction Sets</h2>
              <p class="text-sm text-bd-text-secondary mb-3">
                Complete instruction packages ready to paste directly into your AI's system prompt. 
                Each set is a curated combination of components designed to work well together.
                Use the controls below to customize length and player control preferences before copying.
              </p>
              <div class="flex flex-wrap gap-3 text-xs">
                <div class="flex items-center gap-1.5 text-bd-text-muted">
                  <Rocket class="w-3.5 h-3.5 text-bd-green" />
                  <span><strong class="text-bd-text-secondary">New users:</strong> Start with a set, then customize</span>
                </div>
                <div class="flex items-center gap-1.5 text-bd-text-muted">
                  <Sparkles class="w-3.5 h-3.5 text-bd-purple" />
                  <span><strong class="text-bd-text-secondary">Experienced:</strong> Use as templates or inspiration</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Global Controls: Length Variant + Player Control + NSFW Control -->
        <div class="card bg-bd-bg-secondary border-bd-border-subtle">
          <div class="grid md:grid-cols-3 gap-6">
            <!-- Length Variant Selector -->
            <div>
              <h4 class="text-xs font-semibold text-bd-text-muted uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <SlidersHorizontal class="w-3.5 h-3.5" /> Set Length
              </h4>
              <div class="flex gap-2">
                <button
                  v-for="lv in lengthVariants"
                  :key="lv.id"
                  @click="selectedLengthVariant = lv.id"
                  class="flex-1 px-3 py-2.5 rounded-lg text-sm font-medium transition-all border text-center"
                  :class="selectedLengthVariant === lv.id
                    ? 'bg-bd-accent-primary/20 text-bd-accent-light border-bd-accent-primary/40'
                    : 'bg-bd-bg-tertiary text-bd-text-muted border-bd-border-subtle hover:text-bd-text-secondary hover:border-bd-border-default'"
                >
                  {{ lv.label }}
                </button>
              </div>
              <p class="text-xs text-bd-text-muted mt-2">
                {{ lengthVariants.find(lv => lv.id === selectedLengthVariant)?.description }}
              </p>
            </div>

            <!-- Player Control Selector -->
            <div>
              <h4 class="text-xs font-semibold text-bd-text-muted uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Shield class="w-3.5 h-3.5" /> Player Control
              </h4>
              <div class="flex gap-2">
                <button
                  v-for="pc in playerControlVariants"
                  :key="pc.id"
                  @click="selectedPlayerControl = pc.id"
                  class="flex-1 px-3 py-2.5 rounded-lg text-sm font-medium transition-all border text-center"
                  :class="selectedPlayerControl === pc.id
                    ? 'bg-bd-accent-primary/20 text-bd-accent-light border-bd-accent-primary/40'
                    : 'bg-bd-bg-tertiary text-bd-text-muted border-bd-border-subtle hover:text-bd-text-secondary hover:border-bd-border-default'"
                >
                  {{ pc.label }}
                </button>
              </div>
              <p class="text-xs text-bd-text-muted mt-2">
                {{ playerControlVariants.find(pc => pc.id === selectedPlayerControl)?.description }}
              </p>
            </div>

            <!-- NSFW Control Selector -->
            <div>
              <h4 class="text-xs font-semibold text-bd-text-muted uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Flame class="w-3.5 h-3.5" /> NSFW Control
              </h4>
              <div class="flex gap-2">
                <button
                  v-for="nc in nsfwControlVariants"
                  :key="nc.id"
                  @click="handleNsfwControlSelect(nc.id)"
                  class="flex-1 px-3 py-2.5 rounded-lg text-sm font-medium transition-all border text-center"
                  :class="selectedNsfwControl === nc.id
                    ? nc.id === 'off'
                      ? 'bg-bd-accent-primary/20 text-bd-accent-light border-bd-accent-primary/40'
                      : 'bg-bd-red/20 text-bd-red border-bd-red/40'
                    : 'bg-bd-bg-tertiary text-bd-text-muted border-bd-border-subtle hover:text-bd-text-secondary hover:border-bd-border-default'"
                >
                  {{ nc.label }}
                </button>
              </div>
              <p class="text-xs text-bd-text-muted mt-2">
                {{ nsfwControlVariants.find(nc => nc.id === selectedNsfwControl)?.description }}
              </p>
            </div>
          </div>
        </div>

        <!-- Category Filter Tabs -->
        <div class="flex gap-2 flex-wrap">
          <button
            @click="selectedSetCategory = null"
            class="px-3 py-1.5 rounded-lg text-sm font-medium transition-all border"
            :class="!selectedSetCategory
              ? 'bg-bd-accent-primary/20 text-bd-accent-light border-bd-accent-primary/40'
              : 'bg-bd-bg-tertiary text-bd-text-muted border-bd-border-subtle hover:text-bd-text-secondary'"
          >
            All Sets
          </button>
          <button
            v-for="cat in setCategoriesWithSets"
            :key="cat.id"
            @click="toggleSetCategory(cat.id)"
            class="px-3 py-1.5 rounded-lg text-sm font-medium transition-all border flex items-center gap-1.5"
            :class="selectedSetCategory === cat.id
              ? (setCategoryColorMap[cat.id]?.bg || 'bg-bd-accent-primary/20') + ' ' + (setCategoryColorMap[cat.id]?.text || 'text-bd-accent-light') + ' ' + (setCategoryColorMap[cat.id]?.border || 'border-bd-accent-primary/40')
              : 'bg-bd-bg-tertiary text-bd-text-muted border-bd-border-subtle hover:text-bd-text-secondary'"
          >
            <component :is="setCategoryIconMap[cat.id] || Layers" class="w-3.5 h-3.5" />
            {{ cat.name }}
            <span class="text-xs opacity-60">({{ cat.sets.length }})</span>
          </button>
        </div>

        <!-- Sets Grid - Grouped by Category -->
        <template v-if="!selectedSetCategory">
          <div v-for="catGroup in setCategoriesWithSets" :key="catGroup.id" class="space-y-3">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                :class="setCategoryColorMap[catGroup.id]?.bg || 'bg-bd-tag-bg'"
              >
                <component :is="setCategoryIconMap[catGroup.id] || Layers" class="w-4 h-4"
                  :class="setCategoryColorMap[catGroup.id]?.text || 'text-bd-text-muted'" />
              </div>
              <h3 class="text-sm font-semibold text-bd-text-primary">{{ catGroup.name }}</h3>
              <span class="text-xs text-bd-text-muted">{{ catGroup.description }}</span>
            </div>
            <div class="grid gap-3 ml-0">
              <div
                v-for="set in catGroup.sets"
                :key="set.id"
                :id="'resource-' + set.id"
                :data-resource-id="set.id"
                class="card hover:border-bd-accent-primary/30 transition-all cursor-pointer group"
                :class="{ 'border-bd-accent-primary/50 bg-bd-bg-tertiary': expandedSet === set.id, 'ring-2 ring-bd-amber': route.query.item === set.id }"
                @click="toggleSetExpand(set.id)"
              >
                <!-- Set Header -->
                <div class="flex items-start gap-4">
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
                    :class="(setCategoryColorMap[set.category]?.bg || 'bg-bd-tag-bg') + ' group-hover:opacity-80'"
                  >
                    <component :is="setCategoryIconMap[set.category] || Layers" class="w-5 h-5"
                      :class="setCategoryColorMap[set.category]?.text || 'text-bd-text-muted'" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 flex-wrap mb-1">
                      <h3 class="font-semibold text-bd-text-primary">{{ set.name }}</h3>
                      <span v-if="set.essential" class="tag bg-bd-green/20 text-bd-green text-xs font-medium">
                        <Star class="w-3 h-3" /> Recommended
                      </span>
                    </div>
                    <p class="text-sm text-bd-text-secondary">{{ set.description }}</p>
                    
                    <!-- Metadata Row -->
                    <div class="flex items-center gap-3 mt-2 flex-wrap">
                      <span class="tag text-xs" :class="{
                        'bg-bd-green/20 text-bd-green': set.difficulty === 'beginner',
                        'bg-bd-amber/20 text-bd-amber': set.difficulty === 'intermediate',
                        'bg-bd-pink/20 text-bd-pink': set.difficulty === 'advanced'
                      }">
                        {{ set.difficulty === 'beginner' ? 'Easy to Use' : set.difficulty === 'intermediate' ? 'Intermediate' : 'Advanced' }}
                      </span>
                      <span v-if="set.models?.length" class="flex items-center gap-1 text-xs text-bd-text-muted">
                        <Cpu class="w-3 h-3" />
                        {{ set.models.join(', ') }}
                      </span>
                    </div>
                  </div>
                  <div class="flex items-center gap-0.5 shrink-0" @click.stop>
                    <button
                      @click.stop="toggleSetFavorite(set)"
                      class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bd-bg-tertiary transition-colors shrink-0"
                      :class="isFavorite(set.id) ? 'text-bd-accent-primary' : 'text-bd-text-muted hover:text-bd-text-primary'"
                      :title="isFavorite(set.id) ? 'Unfavorite' : 'Favorite'"
                      :aria-label="isFavorite(set.id) ? 'Unfavorite' : 'Favorite'"
                    >
                      <Heart class="w-4 h-4" :fill="isFavorite(set.id) ? 'currentColor' : 'none'" />
                    </button>
                    <CopyLinkButton :item-id="set.id" />
                    <PackToggleButton :item-id="set.id" />
                  </div>
                  <div class="flex flex-col items-center gap-1">
                    <ChevronDown
                      class="w-5 h-5 text-bd-text-muted transition-transform"
                      :class="{ 'rotate-180': expandedSet === set.id }"
                    />
                    <span class="text-xs text-bd-text-muted">{{ expandedSet === set.id ? 'Close' : 'View' }}</span>
                  </div>
                </div>

                <!-- Expanded Content -->
                <Transition name="slide">
                  <div v-if="expandedSet === set.id" class="mt-5 pt-5 border-t border-bd-border-subtle" @click.stop>
                    <!-- Purpose -->
                    <div class="mb-4 p-3 rounded-lg bg-bd-bg-primary border border-bd-border-subtle">
                      <h4 class="text-xs font-semibold text-bd-text-muted uppercase tracking-wider mb-1 flex items-center gap-1">
                        <Target class="w-3 h-3" /> Best For
                      </h4>
                      <p class="text-sm text-bd-text-secondary">{{ set.purpose }}</p>
                    </div>

                    <!-- Active Variant Info -->
                    <div class="mb-3 flex items-center gap-3 flex-wrap text-xs">
                      <span class="tag bg-bd-accent-primary/15 text-bd-accent-light border border-bd-accent-primary/30">
                        <SlidersHorizontal class="w-3 h-3" />
                        {{ lengthVariants.find(l => l.id === selectedLengthVariant)?.label }} Length
                      </span>
                      <span class="tag bg-bd-accent-primary/15 text-bd-accent-light border border-bd-accent-primary/30">
                        <Shield class="w-3 h-3" />
                        {{ playerControlVariants.find(p => p.id === selectedPlayerControl)?.label }}
                      </span>
                      <span v-if="selectedNsfwControl !== 'off'" class="tag bg-bd-red/20 text-bd-red border border-bd-red/30">
                        <Flame class="w-3 h-3" />
                        {{ nsfwControlVariants.find(n => n.id === selectedNsfwControl)?.label }}
                      </span>
                    </div>

                    <!-- Content -->
                    <div class="mb-4">
                      <div class="flex items-center justify-between mb-2">
                        <h4 class="text-xs font-semibold text-bd-text-muted uppercase tracking-wider flex items-center gap-1">
                          <FileText class="w-3 h-3" /> Full Instructions
                        </h4>
                        <button 
                          @click.stop="copySetContent(set)"
                          class="btn text-xs py-1.5 px-3 transition-all"
                          :class="copiedSetId === set.id ? 'btn-success bg-bd-green text-white' : 'btn-primary'"
                        >
                          <Check v-if="copiedSetId === set.id" class="w-3.5 h-3.5" />
                          <Copy v-else class="w-3.5 h-3.5" />
                          {{ copiedSetId === set.id ? 'Copied!' : 'Copy to Clipboard' }}
                        </button>
                      </div>
                      <pre class="p-4 rounded-lg bg-bd-bg-primary border border-bd-border-subtle text-sm text-bd-text-secondary font-mono whitespace-pre-wrap overflow-x-auto max-h-80 leading-relaxed">{{ getDisplayContent(set) }}</pre>
                    </div>

                    <!-- Tags -->
                    <div v-if="set.tags?.length" class="flex items-center gap-2 flex-wrap">
                      <span class="text-xs text-bd-text-muted">Tags:</span>
                      <span 
                        v-for="tag in set.tags" 
                        :key="tag"
                        class="tag text-xs"
                      >{{ tag }}</span>
                    </div>
                  </div>
                </Transition>
              </div>
            </div>
          </div>
        </template>

        <!-- Filtered Sets (when a category is selected) -->
        <template v-else>
          <div class="grid gap-3">
            <div
              v-for="set in filteredSets"
              :key="set.id"
              :id="'resource-' + set.id"
              :data-resource-id="set.id"
              class="card hover:border-bd-accent-primary/30 transition-all cursor-pointer group"
              :class="{ 'border-bd-accent-primary/50 bg-bd-bg-tertiary': expandedSet === set.id, 'ring-2 ring-bd-amber': route.query.item === set.id }"
              @click="toggleSetExpand(set.id)"
            >
              <!-- Set Header -->
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
                  :class="(setCategoryColorMap[set.category]?.bg || 'bg-bd-tag-bg') + ' group-hover:opacity-80'"
                >
                  <component :is="setCategoryIconMap[set.category] || Layers" class="w-5 h-5"
                    :class="setCategoryColorMap[set.category]?.text || 'text-bd-text-muted'" />
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2 flex-wrap mb-1">
                    <h3 class="font-semibold text-bd-text-primary">{{ set.name }}</h3>
                    <span v-if="set.essential" class="tag bg-bd-green/20 text-bd-green text-xs font-medium">
                      <Star class="w-3 h-3" /> Recommended
                    </span>
                  </div>
                  <p class="text-sm text-bd-text-secondary">{{ set.description }}</p>
                  
                  <!-- Metadata Row -->
                  <div class="flex items-center gap-3 mt-2 flex-wrap">
                    <span class="tag text-xs" :class="{
                      'bg-bd-green/20 text-bd-green': set.difficulty === 'beginner',
                      'bg-bd-amber/20 text-bd-amber': set.difficulty === 'intermediate',
                      'bg-bd-pink/20 text-bd-pink': set.difficulty === 'advanced'
                    }">
                      {{ set.difficulty === 'beginner' ? 'Easy to Use' : set.difficulty === 'intermediate' ? 'Intermediate' : 'Advanced' }}
                    </span>
                    <span v-if="set.models?.length" class="flex items-center gap-1 text-xs text-bd-text-muted">
                      <Cpu class="w-3 h-3" />
                      {{ set.models.join(', ') }}
                    </span>
                  </div>
                </div>
                <div class="flex items-center gap-0.5 shrink-0" @click.stop>
                  <button
                    @click.stop="toggleSetFavorite(set)"
                    class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bd-bg-tertiary transition-colors shrink-0"
                    :class="isFavorite(set.id) ? 'text-bd-accent-primary' : 'text-bd-text-muted hover:text-bd-text-primary'"
                    :title="isFavorite(set.id) ? 'Unfavorite' : 'Favorite'"
                    :aria-label="isFavorite(set.id) ? 'Unfavorite' : 'Favorite'"
                  >
                    <Heart class="w-4 h-4" :fill="isFavorite(set.id) ? 'currentColor' : 'none'" />
                  </button>
                  <CopyLinkButton :item-id="set.id" />
                  <PackToggleButton :item-id="set.id" />
                </div>
                <div class="flex flex-col items-center gap-1">
                  <ChevronDown
                    class="w-5 h-5 text-bd-text-muted transition-transform"
                    :class="{ 'rotate-180': expandedSet === set.id }"
                  />
                  <span class="text-xs text-bd-text-muted">{{ expandedSet === set.id ? 'Close' : 'View' }}</span>
                </div>
              </div>

              <!-- Expanded Content -->
              <Transition name="slide">
                <div v-if="expandedSet === set.id" class="mt-5 pt-5 border-t border-bd-border-subtle" @click.stop>
                  <!-- Purpose -->
                  <div class="mb-4 p-3 rounded-lg bg-bd-bg-primary border border-bd-border-subtle">
                    <h4 class="text-xs font-semibold text-bd-text-muted uppercase tracking-wider mb-1 flex items-center gap-1">
                      <Target class="w-3 h-3" /> Best For
                    </h4>
                    <p class="text-sm text-bd-text-secondary">{{ set.purpose }}</p>
                  </div>

                  <!-- Active Variant Info -->
                  <div class="mb-3 flex items-center gap-3 flex-wrap text-xs">
                    <span class="tag bg-bd-accent-primary/15 text-bd-accent-light border border-bd-accent-primary/30">
                      <SlidersHorizontal class="w-3 h-3" />
                      {{ lengthVariants.find(l => l.id === selectedLengthVariant)?.label }} Length
                    </span>
                    <span class="tag bg-bd-accent-primary/15 text-bd-accent-light border border-bd-accent-primary/30">
                      <Shield class="w-3 h-3" />
                      {{ playerControlVariants.find(p => p.id === selectedPlayerControl)?.label }}
                    </span>
                    <span v-if="selectedNsfwControl !== 'off'" class="tag bg-bd-red/20 text-bd-red border border-bd-red/30">
                      <Flame class="w-3 h-3" />
                      {{ nsfwControlVariants.find(n => n.id === selectedNsfwControl)?.label }}
                    </span>
                  </div>

                  <!-- Content -->
                  <div class="mb-4">
                    <div class="flex items-center justify-between mb-2">
                      <h4 class="text-xs font-semibold text-bd-text-muted uppercase tracking-wider flex items-center gap-1">
                        <FileText class="w-3 h-3" /> Full Instructions
                      </h4>
                      <button 
                        @click.stop="copySetContent(set)"
                        class="btn text-xs py-1.5 px-3 transition-all"
                        :class="copiedSetId === set.id ? 'btn-success bg-bd-green text-white' : 'btn-primary'"
                      >
                        <Check v-if="copiedSetId === set.id" class="w-3.5 h-3.5" />
                        <Copy v-else class="w-3.5 h-3.5" />
                        {{ copiedSetId === set.id ? 'Copied!' : 'Copy to Clipboard' }}
                      </button>
                    </div>
                    <pre class="p-4 rounded-lg bg-bd-bg-primary border border-bd-border-subtle text-sm text-bd-text-secondary font-mono whitespace-pre-wrap overflow-x-auto max-h-80 leading-relaxed">{{ getDisplayContent(set) }}</pre>
                  </div>

                  <!-- Tags -->
                  <div v-if="set.tags?.length" class="flex items-center gap-2 flex-wrap">
                    <span class="text-xs text-bd-text-muted">Tags:</span>
                    <span 
                      v-for="tag in set.tags" 
                      :key="tag"
                      class="tag text-xs"
                    >{{ tag }}</span>
                  </div>
                </div>
              </Transition>
            </div>
          </div>
        </template>

        <!-- Bottom CTA -->
        <div class="card bg-bd-bg-tertiary border-dashed text-center py-6">
          <p class="text-sm text-bd-text-secondary mb-2">Want to build your own custom Instruction Set?</p>
          <div class="flex items-center justify-center gap-3">
            <button @click="activeTab = 'collection'" class="btn btn-secondary text-sm">
              <PenTool class="w-4 h-4" />
              Browse Components
            </button>
            <button @click="activeTab = 'builder'" class="btn btn-primary text-sm">
              <Wrench class="w-4 h-4" />
              Open Builder
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- ==================== BUILDER TAB ==================== -->
    <template v-if="activeTab === 'builder'">
      <InstructionBuilder 
        :nsfw-verified="nsfwVerified"
        @request-age-verification="handleBuilderAgeVerification"
      />
    </template>

    <!-- ==================== COLLECTION TAB ==================== -->
    <template v-if="activeTab === 'collection'">
      
      <!-- Collection Introduction -->
      <div class="card border-bd-border-subtle relative overflow-hidden animate-fade-in">
        <div class="absolute top-0 left-0 w-full h-0.5 bg-bd-accent-primary/70" />
        <div class="flex items-start gap-4 pt-1">
          <div class="w-12 h-12 rounded-xl bg-bd-accent-primary/15 flex items-center justify-center flex-shrink-0">
            <PenTool class="w-6 h-6 text-bd-accent-primary" />
          </div>
          <div class="flex-1">
            <h2 class="text-lg font-semibold text-bd-text-primary mb-1">Instruction Components</h2>
            <p class="text-sm text-bd-text-secondary">
              Individual instruction pieces you can mix and match to create your perfect AI prompt. 
              Each component focuses on one specific behavior or style.
            </p>
          </div>
        </div>
      </div>

      <!-- Quick Filter Buttons -->
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs text-bd-text-muted mr-1">Quick filters:</span>
        <button 
          @click="toggleQuickFilter('essential')"
          class="btn text-sm"
          :class="quickFilter === 'essential' ? 'btn-primary' : 'btn-secondary'"
        >
          <Star class="w-4 h-4" />
          Must-Have
        </button>
        <button 
          @click="toggleQuickFilter('starter')"
          class="btn text-sm"
          :class="quickFilter === 'starter' ? 'btn-primary' : 'btn-secondary'"
        >
          <Rocket class="w-4 h-4" />
          Beginner Friendly
        </button>
        <button 
          @click="toggleQuickFilter('high-impact')"
          class="btn text-sm"
          :class="quickFilter === 'high-impact' ? 'btn-primary' : 'btn-secondary'"
        >
          <Zap class="w-4 h-4" />
          High Impact
        </button>
        <div class="flex-1"></div>
        <button 
          @click="showFilters = !showFilters"
          class="btn btn-secondary text-sm"
          :class="{ 'ring-2 ring-bd-accent-primary': hasActiveFilters }"
        >
          <SlidersHorizontal class="w-4 h-4" />
          Advanced Filters
          <span v-if="hasActiveFilters" class="w-2 h-2 rounded-full bg-bd-accent-primary"></span>
        </button>
      </div>

    <!-- Search Bar -->
    <SearchBar 
      v-model="searchQuery"
      placeholder="Search components by name, tag, or description..."
      :suggestions="searchSuggestions"
      :result-count="filteredInstructions.length"
      @search="handleSearch"
    />

    <!-- Filter Panel -->
    <Transition name="slide">
      <div v-if="showFilters" class="card-elevated space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-bd-text-primary">Filters</h3>
          <button 
            v-if="hasActiveFilters"
            @click="clearFilters"
            class="text-sm text-bd-accent-primary hover:underline"
          >
            Clear all
          </button>
        </div>

        <!-- Category Filter -->
        <div>
          <h4 class="text-sm text-bd-text-muted mb-2">Category</h4>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="category in categories" 
              :key="category.id"
              @click="toggleCategory(category.id)"
              class="tag cursor-pointer transition-all flex items-center gap-1.5"
              :class="selectedCategories.includes(category.id) 
                  ? 'bg-bd-accent-primary/20 text-bd-accent-light border border-bd-accent-primary/30' 
                  : 'hover:bg-bd-tag-bg'"
            >
              <Lock v-if="category.id === 'nsfw' && !nsfwVerified" class="w-3 h-3" />
              {{ category.name }}
            </button>
          </div>
        </div>

        <!-- Difficulty Filter -->
        <div>
          <h4 class="text-sm text-bd-text-muted mb-2">Difficulty</h4>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="diff in difficulties" 
              :key="diff.id"
              @click="toggleDifficulty(diff.id)"
              class="tag cursor-pointer transition-all"
              :class="selectedDifficulties.includes(diff.id) 
                ? diff.activeClass 
                : 'hover:bg-bd-tag-bg'"
            >
              {{ diff.label }}
            </button>
          </div>
        </div>

        <!-- Impact Filter -->
        <div>
          <h4 class="text-sm text-bd-text-muted mb-2">Impact</h4>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="imp in impacts" 
              :key="imp.id"
              @click="toggleImpact(imp.id)"
              class="tag cursor-pointer transition-all"
              :class="selectedImpacts.includes(imp.id) 
                ? imp.activeClass 
                : 'hover:bg-bd-tag-bg'"
            >
              {{ imp.label }}
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Results Summary -->
    <div class="flex items-center justify-between text-sm">
      <span class="text-bd-text-muted">
        Showing {{ filteredInstructions.length }} of {{ instructions.length }} instructions
        <span v-if="nsfwHiddenCount > 0">+ {{ nsfwHiddenCount }} Deeper Topics hidden — verify 18+ above to show them</span>
      </span>
    </div>

    <!-- Category Jump Navigation (default view - no filters active) -->
    <div v-if="!hasAnyFilters" class="sticky top-0 lg:top-0 bg-bd-bg-primary/95 backdrop-blur-sm -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-2 border-b border-bd-border-subtle" style="z-index: var(--bd-z-sticky)">
      <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs text-bd-text-muted font-medium whitespace-nowrap flex-shrink-0">Jump to:</span>
          <button
            v-for="category in categoriesWithInstructions"
            :key="'jump-' + category.id"
            @click="scrollToCategory(category.id)"
            class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0"
            :class="activeCategoryId === category.id 
              ? getCategoryBgClass(category.id) + ' ' + getCategoryIconClass(category.id)
              : 'text-bd-text-muted hover:text-bd-text-secondary hover:bg-bd-bg-tertiary'"
          >
            <component :is="getCategoryIcon(category.id)" class="w-3 h-3" />
            {{ category.name }}
            <span class="opacity-60">({{ category.instructions.length }})</span>
          </button>
      </div>
    </div>

    <!-- Category Sections (default view - no filters active) -->
    <div v-if="!hasAnyFilters" class="space-y-8">
      <section 
        v-for="category in categoriesWithInstructions" 
        :key="category.id"
        :id="'category-' + category.id"
        :ref="el => setCategoryRef(category.id, el)"
      >
        <div class="flex items-center gap-3 mb-4">
          <div 
            class="w-8 h-8 rounded-lg flex items-center justify-center"
            :class="getCategoryBgClass(category.id)"
          >
            <component :is="getCategoryIcon(category.id)" class="w-4 h-4" :class="getCategoryIconClass(category.id)" />
          </div>
          <div>
            <h2 class="text-lg font-semibold text-bd-text-primary flex items-center gap-2">
              {{ category.name }}
              <Lock v-if="category.isLocked" class="w-4 h-4 text-bd-red" />
            </h2>
            <p class="text-xs text-bd-text-muted">{{ category.description }}</p>
          </div>
          <span 
            class="ml-auto tag"
            :class="category.id === 'nsfw' ? 'bg-bd-red/20 text-bd-red' : ''"
          >{{ category.instructions.length }}</span>
        </div>
        
        <!-- Locked NSFW Section -->
        <div v-if="category.isLocked" class="relative">
          <!-- Blurred preview -->
          <div class="space-y-3 filter blur-sm pointer-events-none select-none">
            <div v-for="i in Math.min(3, category.instructions.length)" :key="i" class="card bg-bd-bg-tertiary/50 p-4">
              <div class="h-4 bg-bd-bg-elevated rounded w-3/4 mb-2"></div>
              <div class="h-3 bg-bd-bg-elevated rounded w-1/2"></div>
            </div>
          </div>
          <!-- Unlock overlay -->
          <div class="absolute inset-0 flex items-center justify-center">
            <button 
              @click="toggleCategory('nsfw')"
              class="flex items-center gap-2 px-4 py-2 rounded-xl bg-bd-red/20 border border-bd-red/30 text-bd-red hover:bg-bd-red/30 transition-colors"
            >
              <Lock class="w-4 h-4" />
              <span class="font-medium">Click to verify age (18+)</span>
            </button>
          </div>
        </div>
        
        <!-- Normal category content -->
        <div v-else class="grid gap-3">
          <template v-for="item in category.organizedItems" :key="item.isGroup ? item.groupId : item.instruction.id">
            <!-- Single instruction (not in a group) -->
            <ResourceCard
              v-if="!item.isGroup"
              :resource="item.instruction"
              :start-expanded="route.query.item === item.instruction.id"
              :highlighted="route.query.item === item.instruction.id"
            />
            
            <!-- Grouped instructions -->
            <div v-else class="instruction-group rounded-xl border-2 border-bd-purple/30 overflow-hidden bg-bd-bg-secondary">
              <!-- Group header - clickable banner -->
              <button 
                @click="toggleGroup(item.groupId)"
                class="w-full flex items-center gap-3 px-4 py-3 bg-bd-bg-tertiary hover:bg-bd-bg-elevated transition-all text-left border-b border-bd-border-subtle"
              >
                <div class="w-8 h-8 rounded-lg bg-bd-purple/20 flex items-center justify-center flex-shrink-0">
                  <Layers class="w-4 h-4 text-bd-purple" />
                </div>
                <div class="flex-1 min-w-0">
                  <span class="font-semibold text-bd-text-primary">{{ item.groupLabel }}</span>
                  <div class="flex items-center gap-2 mt-0.5">
                    <span class="text-xs px-2 py-0.5 rounded-full bg-bd-purple/20 text-bd-purple font-medium">
                      {{ item.members.length }} variations
                    </span>
                    <span class="text-xs text-bd-text-muted">
                      {{ isGroupExpanded(item.groupId) ? 'Click to collapse' : 'Click to see all options' }}
                    </span>
                  </div>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0">
                  <span v-if="!isGroupExpanded(item.groupId)" class="text-xs text-bd-purple font-medium hidden sm:block">
                    +{{ item.members.length - 1 }} more
                  </span>
                  <ChevronDown 
                    class="w-5 h-5 text-bd-purple transition-transform" 
                    :class="{ 'rotate-180': isGroupExpanded(item.groupId) }"
                  />
                </div>
              </button>
              
              <!-- Primary instruction (always visible) -->
              <div>
                <ResourceCard
                  :resource="item.members[0]"
                  :start-expanded="route.query.item === item.members[0].id"
                  :highlighted="route.query.item === item.members[0].id"
                />
              </div>
              
              <!-- Expanded group members -->
              <Transition name="slide">
                <div v-if="isGroupExpanded(item.groupId) && item.members.length > 1" class="border-t-2 border-dashed border-bd-purple/20 bg-bd-bg-primary/50">
                  <div class="px-2 py-3 space-y-2">
                    <div class="px-2 pb-2 flex items-center gap-2">
                      <div class="h-px flex-1 bg-bd-border-subtle"></div>
                      <span class="text-xs text-bd-text-muted font-medium uppercase tracking-wider">Alternative Versions</span>
                      <div class="h-px flex-1 bg-bd-border-subtle"></div>
                    </div>
                    <ResourceCard
                      v-for="member in item.members.slice(1)"
                      :key="member.id"
                      :resource="member"
                      :start-expanded="route.query.item === member.id"
                      :highlighted="route.query.item === member.id"
                    />
                  </div>
                </div>
              </Transition>
            </div>
          </template>
        </div>
      </section>
    </div>

    <!-- Filtered/Sorted Results -->
    <div v-if="hasAnyFilters" class="grid gap-3">
      <ResourceCard
        v-for="instruction in filteredInstructions"
        :key="instruction.id"
        :resource="instruction"
        :start-expanded="route.query.item === instruction.id"
        :highlighted="route.query.item === instruction.id"
      />
      
      <!-- Empty State -->
      <div v-if="filteredInstructions.length === 0" class="text-center py-12">
        <SearchX class="w-12 h-12 text-bd-text-muted mx-auto mb-4" />
        <h3 class="text-lg font-semibold text-bd-text-primary mb-2">No results found</h3>
        <p class="text-bd-text-secondary">
          Try adjusting your search or filters to find what you're looking for.
        </p>
        <button @click="clearAll" class="btn btn-secondary mt-4">
          Clear Search & Filters
        </button>
      </div>
    </div>

    <!-- Contribute CTA -->
    <section v-if="!hasAnyFilters" class="card-elevated">
      <div class="flex items-start gap-4">
        <div class="w-12 h-12 rounded-xl bg-bd-accent-primary/20 flex items-center justify-center flex-shrink-0">
          <GitPullRequest class="w-6 h-6 text-bd-accent-primary" />
        </div>
        <div class="flex-1">
          <h3 class="text-lg font-semibold text-bd-text-primary mb-2">Share Your Instructions</h3>
          <p class="text-bd-text-secondary mb-4">
            Found a great AI instruction that works well? Share it with the community; no coding required, just paste it in a GitHub issue.
          </p>
          <router-link to="/contribute" class="btn btn-primary">
            <GitPullRequest class="w-4 h-4" />
            Submit an Instruction
          </router-link>
        </div>
      </div>
    </section>

    </template>

    <!-- Age Verification Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showAgeVerification" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <!-- Backdrop -->
          <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="cancelAgeVerification"></div>
          
          <!-- Modal -->
          <div class="relative bg-bd-bg-secondary border border-bd-red/30 rounded-2xl p-6 max-w-md w-full shadow-2xl animate-fade-in">
            <!-- Icon -->
            <div class="flex justify-center mb-4">
              <div class="w-16 h-16 rounded-full bg-bd-red/20 flex items-center justify-center">
                <ShieldAlert class="w-8 h-8 text-bd-red" />
              </div>
            </div>
            
            <!-- Content -->
            <div class="text-center space-y-3">
              <h2 class="text-xl font-bold text-bd-text-primary">Adult Content Warning</h2>
              <p class="text-bd-text-secondary text-sm">
                The <strong class="text-bd-red">NSFW / Adult</strong> category contains explicit sexual content intended for adults only.
              </p>
              <p class="text-bd-text-muted text-xs">
                By continuing, you confirm that you are <strong>18 years of age or older</strong> and that viewing adult content is legal in your jurisdiction.
              </p>
            </div>
            
            <!-- Buttons -->
            <div class="flex gap-3 mt-6">
              <button 
                @click="cancelAgeVerification"
                class="flex-1 px-4 py-3 rounded-xl bg-bd-bg-tertiary text-bd-text-secondary hover:bg-bd-bg-elevated transition-colors font-medium"
              >
                Go Back
              </button>
              <button 
                @click="confirmAge"
                class="flex-1 px-4 py-3 rounded-xl bg-bd-red text-white hover:bg-bd-red/80 transition-colors font-medium"
              >
                I'm 18+ and Continue
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SearchBar from '@/components/ui/SearchBar.vue'
import ResourceCard from '@/components/ui/ResourceCard.vue'
import CopyLinkButton from '@/components/ui/CopyLinkButton.vue'
import PackToggleButton from '@/components/ui/PackToggleButton.vue'
import { findResource } from '@/data/resourceIndex'
import InstructionBuilder from '@/components/ui/InstructionBuilder.vue'
import { 
  INSTRUCTIONS, 
  CATEGORIES,
  SETS,
  SET_CATEGORIES,
  PLAYER_CONTROL_VARIANTS,
  NSFW_CONTROL_VARIANTS,
  getEssentialInstructions,
  getStarterSet,
  getHighImpactInstructions,
  getBeginnerInstructions,
  getSetContent
} from '@/data/aiInstructions'
import { searchCollectionWithScores } from '@/data/shared'
import { AI_INSTRUCTIONS_CONTRIBUTORS as aiInstructionsContributors } from '@/data/contributors'
import { usePreferences } from '@/composables/usePreferences'
import { 
  ScrollText, SlidersHorizontal, SearchX, Layers, PenTool, Users, 
  Link, Swords, Globe, FileText, Settings, BookOpen, HelpCircle,
  Sparkles, Info, Zap, Target, Scissors, Scale, Lightbulb, Thermometer,
  ListOrdered, Percent, UserPlus, Repeat, Rocket, Wrench, Clock, UserX,
  Shield, Focus, Type, Drama, MessageSquare, Skull, ExternalLink, Star,
  AlertTriangle, Plus, Tag, Braces, Split, AlignLeft, Cpu, Coins,
  Check, X, TrendingUp, Wand2, Link2, Heart, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, UserCog, Flame,
  ShieldAlert, Lock, Copy, Eye, GitPullRequest
} from 'lucide-vue-next'

const activeTab = ref('collection')

const tabs = [
  { id: 'sets', label: 'Sets', icon: Layers },
  { id: 'collection', label: 'Collection', icon: FileText },
  { id: 'builder', label: 'Builder', icon: Wrench },
]
const validTabIds = tabs.map(tab => tab.id)

const sets = ref(SETS)
const setCategories = ref(SET_CATEGORIES)
const playerControlVariants = ref(PLAYER_CONTROL_VARIANTS)
const nsfwControlVariants = ref(NSFW_CONTROL_VARIANTS)
const expandedSet = ref(null)
const copiedSetId = ref(null)
const selectedSetCategory = ref(null)
const selectedLengthVariant = ref('standard')
const selectedPlayerControl = ref('neutral')
const selectedNsfwControl = ref('off')

const lengthVariants = [
  { id: 'lite', label: 'Lite', description: 'Concise and saves context tokens' },
  { id: 'standard', label: 'Standard', description: 'Balanced coverage' },
  { id: 'max', label: 'Max', description: 'Comprehensive with thorough rules' }
]

const filteredSets = computed(() => {
  if (!selectedSetCategory.value) return sets.value
  return sets.value.filter(s => s.category === selectedSetCategory.value)
})

const setCategoriesWithSets = computed(() => {
  return setCategories.value
    .map(cat => ({
      ...cat,
      sets: sets.value.filter(s => s.category === cat.id)
    }))
    .filter(cat => cat.sets.length > 0)
})

const toggleSetCategory = (catId) => {
  selectedSetCategory.value = selectedSetCategory.value === catId ? null : catId
}

const toggleSetFavorite = (set) => {
  toggleFavorite(set.id)
}

const toggleSetExpand = (setId) => {
  addToRecentlyViewed(setId)
  if (expandedSet.value === setId) {
    expandedSet.value = null
  } else {
    expandedSet.value = setId
  }
}

const getDisplayContent = (set) => {
  return getSetContent(set, selectedLengthVariant.value, selectedPlayerControl.value, selectedNsfwControl.value)
}

const copySetContent = async (set) => {
  try {
    const content = getDisplayContent(set)
    await navigator.clipboard.writeText(content)
    copiedSetId.value = set.id
    setTimeout(() => {
      copiedSetId.value = null
    }, 2000)
  } catch (err) {
    console.error('Failed to copy:', err)
  }
}

const setCategoryIconMap = {
  'essential': Star,
  'playstyle': Swords,
  'model-optimized': Cpu,
  'specialized': Target,
}

const setCategoryColorMap = {
  'essential': { bg: 'bg-bd-amber/20', text: 'text-bd-amber', border: 'border-bd-amber/30' },
  'playstyle': { bg: 'bg-bd-purple/20', text: 'text-bd-purple', border: 'border-bd-purple/30' },
  'model-optimized': { bg: 'bg-bd-cyan/20', text: 'text-bd-cyan', border: 'border-bd-cyan/30' },
  'specialized': { bg: 'bg-bd-green/20', text: 'text-bd-green', border: 'border-bd-green/30' },
}

const route = useRoute()
const router = useRouter()
const { addToSearchHistory, preferences, verifyAge, toggleFavorite, isFavorite, addToRecentlyViewed } = usePreferences()

const switchTab = (tabId) => {
  if (!validTabIds.includes(tabId)) return
  router.replace({ query: { ...route.query, tab: tabId } })
}

const instructions = ref(INSTRUCTIONS)
const categories = ref(CATEGORIES)
const searchQuery = ref('')
const selectedCategories = ref([])
const selectedDifficulties = ref([])
const selectedImpacts = ref([])
const showFilters = ref(false)
const quickFilter = ref(null)

// NSFW Age Verification (uses persistent preference)
const nsfwVerified = computed(() => preferences.value.nsfwVerified)
const showAgeVerification = ref(false)
const pendingNsfwAction = ref(null) // Stores the action to perform after verification

const difficulties = [
  { id: 'beginner', label: 'Beginner', activeClass: 'bg-bd-green/20 text-bd-green border border-bd-green/30' },
  { id: 'intermediate', label: 'Intermediate', activeClass: 'bg-bd-amber/20 text-bd-amber border border-bd-amber/30' },
  { id: 'advanced', label: 'Advanced', activeClass: 'bg-bd-pink/20 text-bd-pink border border-bd-pink/30' }
]

const impacts = [
  { id: 'high', label: 'High Impact', activeClass: 'bg-bd-purple/20 text-bd-purple border border-bd-purple/30' },
  { id: 'medium', label: 'Medium Impact', activeClass: 'bg-bd-blue/20 text-bd-blue border border-bd-blue/30' },
  { id: 'low', label: 'Low Impact', activeClass: 'bg-bd-tag-bg text-bd-text-muted border border-bd-border-default' }
]

// Icon component mapping for categories
const iconComponentMap = {
  'Layers': Layers,
  'UserCog': UserCog,
  'PenTool': PenTool,
  'Users': Users,
  'Link': Link,
  'Swords': Swords,
  'Globe': Globe,
  'FileText': FileText,
  'Settings': Settings,
  'Flame': Flame,
  'Clock': Clock,
  'MessageSquare': MessageSquare,
  'Heart': Heart,
  'Target': Target,
  'BookOpen': BookOpen,
  'Wrench': Wrench,
  'ScrollText': ScrollText
}

const categoryColorMap = {
  'role-persona': { bg: 'bg-bd-orange/20', icon: 'text-bd-orange' },
  'writing-style': { bg: 'bg-bd-blue/20', icon: 'text-bd-blue' },
  'pacing-flow': { bg: 'bg-bd-cyan/20', icon: 'text-bd-cyan' },
  'dialogue': { bg: 'bg-bd-teal/20', icon: 'text-bd-teal' },
  'characterization': { bg: 'bg-bd-purple/20', icon: 'text-bd-purple' },
  'emotion-tone': { bg: 'bg-bd-pink/20', icon: 'text-bd-pink' },
  'coherence': { bg: 'bg-bd-green/20', icon: 'text-bd-green' },
  'narrative': { bg: 'bg-bd-amber/20', icon: 'text-bd-amber' },
  'world-setting': { bg: 'bg-bd-indigo/20', icon: 'text-bd-indigo' },
  'gameplay': { bg: 'bg-bd-rose/20', icon: 'text-bd-rose' },
  'formatting': { bg: 'bg-bd-gray/20', icon: 'text-bd-gray' },
  'meta': { bg: 'bg-bd-slate/20', icon: 'text-bd-slate' },
  'nsfw': { bg: 'bg-bd-red/20', icon: 'text-bd-red' }
}

const getCategoryIcon = (categoryId) => {
  const category = categories.value.find(c => c.id === categoryId)
  return iconComponentMap[category?.icon] || Layers
}

const getCategoryBgClass = (categoryId) => {
  return categoryColorMap[categoryId]?.bg || 'bg-bd-tag-bg'
}

const getCategoryIconClass = (categoryId) => {
  return categoryColorMap[categoryId]?.icon || 'text-bd-text-muted'
}

const filteredInstructions = computed(() => {
  let result = [...instructions.value]
  
  // Filter out NSFW unless verified OR explicitly selected in category filter
  const nsfwExplicitlySelected = selectedCategories.value.includes('nsfw')
  if (!nsfwVerified.value && !nsfwExplicitlySelected) {
    result = result.filter(i => i.category !== 'nsfw')
  }
  
  // Apply quick filter first
  if (quickFilter.value === 'essential') {
    result = getEssentialInstructions().filter(i => nsfwVerified.value || i.category !== 'nsfw')
  } else if (quickFilter.value === 'starter') {
    result = getStarterSet().filter(i => nsfwVerified.value || i.category !== 'nsfw')
  } else if (quickFilter.value === 'high-impact') {
    result = getHighImpactInstructions().filter(i => nsfwVerified.value || i.category !== 'nsfw')
  } else if (quickFilter.value === 'beginner') {
    result = getBeginnerInstructions().filter(i => nsfwVerified.value || i.category !== 'nsfw')
  }
  
  // Filter by search query using fuzzy search
  if (searchQuery.value) {
    const searchResults = searchCollectionWithScores(
      result,
      searchQuery.value,
      ['name', 'description', 'tags'],
      { useTagAliases: true }
    )
    result = searchResults.map(r => r.item)
  }
  
  // Filter by selected categories
  if (selectedCategories.value.length > 0) {
    result = result.filter(i => selectedCategories.value.includes(i.category))
  }
  
  // Filter by selected difficulties
  if (selectedDifficulties.value.length > 0) {
    result = result.filter(i => selectedDifficulties.value.includes(i.difficulty))
  }
  
  // Filter by selected impacts
  if (selectedImpacts.value.length > 0) {
    result = result.filter(i => selectedImpacts.value.includes(i.impact))
  }
  
  // Apply sorting based on active quick filter or default alphabetical
  const impactOrder = { high: 0, medium: 1, low: 2 }
  const difficultyOrder = { beginner: 0, intermediate: 1, advanced: 2 }
  
  if (quickFilter.value === 'essential' || quickFilter.value === 'starter') {
    // Sort by impact (high first), then by name
    result.sort((a, b) => {
      const impactDiff = (impactOrder[a.impact] ?? 3) - (impactOrder[b.impact] ?? 3)
      if (impactDiff !== 0) return impactDiff
      return (a.name || '').localeCompare(b.name || '')
    })
  } else if (quickFilter.value === 'high-impact') {
    // Sort by difficulty (beginner first), then by name
    result.sort((a, b) => {
      const diffDiff = (difficultyOrder[a.difficulty] ?? 3) - (difficultyOrder[b.difficulty] ?? 3)
      if (diffDiff !== 0) return diffDiff
      return (a.name || '').localeCompare(b.name || '')
    })
  } else if (!searchQuery.value) {
    // Default: sort alphabetically by name when no search query
    result.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
  }
  // When searching, keep the search relevance order from searchCollectionWithScores
  
  return result
})

// Organize instructions into groups where applicable
const organizeInstructions = (instructionList) => {
  const result = []
  const processedIds = new Set()
  
  for (const instruction of instructionList) {
    if (processedIds.has(instruction.id)) continue
    
    if (instruction.groupId) {
      // Find all instructions in this group
      const groupMembers = instructionList
        .filter(i => i.groupId === instruction.groupId)
        .sort((a, b) => (a.groupOrder || 0) - (b.groupOrder || 0))
      
      // Mark all as processed
      groupMembers.forEach(m => processedIds.add(m.id))
      
      // Add as a group object
      result.push({
        isGroup: true,
        groupId: instruction.groupId,
        groupLabel: groupMembers[0]?.groupLabel || 'Related Instructions',
        members: groupMembers
      })
    } else {
      processedIds.add(instruction.id)
      result.push({ isGroup: false, instruction })
    }
  }
  
  return result
}

const categoriesWithInstructions = computed(() => {
  return categories.value
    .map(cat => ({
      ...cat,
      instructions: instructions.value.filter(i => i.category === cat.id),
      organizedItems: organizeInstructions(instructions.value.filter(i => i.category === cat.id)),
      isLocked: cat.id === 'nsfw' && !nsfwVerified.value
    }))
    .filter(cat => cat.instructions.length > 0)
})

// --- Category jump navigation ---
const activeCategoryId = ref(null)
const categoryRefs = {}
let categoryObserver = null

// Category arrow navigation
const activeCategoryIndex = computed(() => {
  const cats = categoriesWithInstructions.value
  if (!activeCategoryId.value || !cats.length) return -1
  return cats.findIndex(c => c.id === activeCategoryId.value)
})

const hasPrevCategory = computed(() => activeCategoryIndex.value > 0)
const hasNextCategory = computed(() => {
  const cats = categoriesWithInstructions.value
  return activeCategoryIndex.value < cats.length - 1
})

const scrollToPrevCategory = () => {
  const cats = categoriesWithInstructions.value
  const idx = activeCategoryIndex.value
  if (idx > 0) scrollToCategory(cats[idx - 1].id)
}

const scrollToNextCategory = () => {
  const cats = categoriesWithInstructions.value
  const idx = activeCategoryIndex.value
  if (idx < cats.length - 1) scrollToCategory(cats[idx + 1].id)
}

const setCategoryRef= (categoryId, el) => {
  if (el) categoryRefs[categoryId] = el
}

const scrollToCategory = (categoryId) => {
  const el = categoryRefs[categoryId]
  if (!el) return
  // Offset for sticky jump bar (~48px) + some breathing room
  const offset = 56
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
  activeCategoryId.value = categoryId
}

// Observe category sections to track which is currently visible
const setupCategoryObserver = () => {
  if (categoryObserver) categoryObserver.disconnect()

  categoryObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          // Extract category id from the element's id attribute (format: "category-{id}")
          const id = entry.target.id?.replace('category-', '')
          if (id) activeCategoryId.value = id
        }
      }
    },
    { rootMargin: '-60px 0px -70% 0px', threshold: 0 }
  )

  // Observe all category section elements
  Object.values(categoryRefs).forEach(el => {
    if (el) categoryObserver.observe(el)
  })
}

// Re-setup observer when the collection tab is shown or categories change
watch([() => activeTab.value, categoriesWithInstructions], ([tab]) => {
  if (tab === 'collection') {
    nextTick(() => {
      setupCategoryObserver()
    })
  } else {
    if (categoryObserver) categoryObserver.disconnect()
  }
})

// Track expanded groups
const expandedGroups = ref(new Set())

const toggleGroup = (groupId) => {
  if (expandedGroups.value.has(groupId)) {
    expandedGroups.value.delete(groupId)
  } else {
    expandedGroups.value.add(groupId)
  }
  // Force reactivity
  expandedGroups.value = new Set(expandedGroups.value)
}

const isGroupExpanded = (groupId) => expandedGroups.value.has(groupId)

const hasActiveFilters = computed(() => 
  selectedCategories.value.length > 0 || 
  selectedDifficulties.value.length > 0 || 
  selectedImpacts.value.length > 0
)

const hasAnyFilters = computed(() => 
  searchQuery.value || 
  quickFilter.value || 
  hasActiveFilters.value
)

// Items hidden solely by the NSFW gate (only meaningful when nothing else filters the list)
const nsfwHiddenCount = computed(() => {
  if (nsfwVerified.value || hasAnyFilters.value) return 0
  return instructions.value.length - filteredInstructions.value.length
})

const toggleQuickFilter = (filter) => {
  if (quickFilter.value === filter) {
    quickFilter.value = null
  } else {
    quickFilter.value = filter
    // Clear other filters when using quick filter
    selectedCategories.value = []
    selectedDifficulties.value = []
    selectedImpacts.value = []
  }
}

const toggleDifficulty = (difficultyId) => {
  quickFilter.value = null // Clear quick filter when using manual filters
  const index = selectedDifficulties.value.indexOf(difficultyId)
  if (index > -1) {
    selectedDifficulties.value.splice(index, 1)
  } else {
    selectedDifficulties.value.push(difficultyId)
  }
}

const toggleImpact = (impactId) => {
  quickFilter.value = null // Clear quick filter when using manual filters
  const index = selectedImpacts.value.indexOf(impactId)
  if (index > -1) {
    selectedImpacts.value.splice(index, 1)
  } else {
    selectedImpacts.value.push(impactId)
  }
}

const searchSuggestions = computed(() => {
  const allTags = [...new Set(instructions.value.flatMap(i => i.tags))]
  return allTags.slice(0, 5)
})

const toggleCategory = (categoryId) => {
  quickFilter.value = null // Clear quick filter when using manual filters
  
  // Check if trying to enable NSFW category without verification
  if (categoryId === 'nsfw' && !nsfwVerified.value && !selectedCategories.value.includes('nsfw')) {
    pendingNsfwAction.value = () => {
      selectedCategories.value.push('nsfw')
    }
    showAgeVerification.value = true
    return
  }
  
  const index = selectedCategories.value.indexOf(categoryId)
  if (index > -1) {
    selectedCategories.value.splice(index, 1)
  } else {
    selectedCategories.value.push(categoryId)
  }
}

// Age verification handlers
const confirmAge = () => {
  verifyAge() // Persists to cookie
  showAgeVerification.value = false
  if (pendingNsfwAction.value) {
    pendingNsfwAction.value()
    pendingNsfwAction.value = null
  }
}

const cancelAgeVerification = () => {
  showAgeVerification.value = false
  pendingNsfwAction.value = null
}

// Handle NSFW control variant selection with age verification gating
const handleNsfwControlSelect = (variantId) => {
  if (variantId === 'off') {
    selectedNsfwControl.value = 'off'
    return
  }
  if (!nsfwVerified.value) {
    pendingNsfwAction.value = () => {
      selectedNsfwControl.value = variantId
    }
    showAgeVerification.value = true
    return
  }
  selectedNsfwControl.value = variantId
}

// Handle age verification request from Builder component
const handleBuilderAgeVerification = (callback) => {
  pendingNsfwAction.value = callback
  showAgeVerification.value = true
}

const clearFilters = () => {
  selectedCategories.value = []
  selectedDifficulties.value = []
  selectedImpacts.value = []
  quickFilter.value = null
}

const clearAll = () => {
  searchQuery.value = ''
  selectedCategories.value = []
  selectedDifficulties.value = []
  selectedImpacts.value = []
  quickFilter.value = null
}

const handleSearch = (query) => {
  if (query.trim()) {
    addToSearchHistory(query)
  }
}

// Handle initial search query and tab from URL (e.g. from global search)
onMounted(() => {
  if (route.query.tab && validTabIds.includes(route.query.tab)) {
    activeTab.value = route.query.tab
  }
  if (route.query.q) {
    searchQuery.value = route.query.q
    // Default to collection tab so filtered results are visible
    if (!route.query.tab) activeTab.value = 'collection'
  }
  // Initialize category observer if starting on collection tab
  if (activeTab.value === 'collection') {
    nextTick(() => {
      setupCategoryObserver()
    })
  }
  if (route.query.item) {
    applyDeepLink(route.query.item)
  }
})

watch(() => route.query.tab, (newTab) => {
  activeTab.value = validTabIds.includes(newTab) ? newTab : 'collection'
})

watch(() => route.query.q, (newQuery) => {
  searchQuery.value = typeof newQuery === 'string' ? newQuery : ''
})

// --- Deep links (?item=<id>) ---
const scrollToResource = async (itemId) => {
  await nextTick()
  setTimeout(() => {
    document.querySelector(`[data-resource-id="${itemId}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, 120)
}

const applyDeepLink = async (itemId) => {
  if (!itemId) return
  const entry = findResource(itemId)
  if (!entry || (entry.type !== 'ai-instructions' && entry.type !== 'ai-sets')) return

  if (entry.type === 'ai-sets') {
    activeTab.value = 'sets'
    selectedSetCategory.value = null
    expandedSet.value = itemId
    addToRecentlyViewed(itemId)
    await scrollToResource(itemId)
    return
  }

  const reveal = async () => {
    activeTab.value = 'collection'
    clearAll()
    const groupId = entry.item.groupId || entry.item.group
    if (groupId) expandedGroups.value.add(groupId)
    await scrollToResource(itemId)
  }

  // NSFW items go through the existing age-verification flow first
  if (entry.item.category === 'nsfw' && !nsfwVerified.value) {
    pendingNsfwAction.value = reveal
    showAgeVerification.value = true
    return
  }
  await reveal()
}

watch(() => route.query.item, (itemId) => {
  if (itemId) applyDeepLink(itemId)
})

onUnmounted(() => {
  if (categoryObserver) categoryObserver.disconnect()
})
</script>

<style scoped>
/* === Hero background === */
.ai-hero {
  background: var(--bd-bg-secondary);
  border: 1px solid var(--bd-border-subtle);
}

/* === Hide scrollbar on category jump nav === */
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
