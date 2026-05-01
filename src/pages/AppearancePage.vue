<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { useUiMode } from '@/composables/useUiMode'

const { uiMode, setUiMode } = useUiMode()
</script>

<template>
  <AppLayout>
    <section class="records-hero card card--product dashboard-section">
      <div class="card__body records-hero__body">
        <div>
          <span class="records-hero__eyebrow">Интерфейс</span>
          <h1 class="records-hero__title">Выбери, как LifeKeeper должен выглядеть каждый день.</h1>
          <p class="records-hero__text">
            Здесь переключается не только оформление, но и сама подача контента на страницах.
          </p>
        </div>

        <div class="records-hero__meta">
          <div class="records-metric">
            <strong>{{ uiMode === 'simple' ? 'Simple' : 'Rich' }}</strong>
            <span>активный режим</span>
          </div>
        </div>
      </div>
    </section>

    <section class="appearance-grid dashboard-section dashboard-section--delay-1" style="margin-top: 22px;">
      <article
        class="appearance-option card"
        :class="{ 'appearance-option--active': uiMode === 'rich' }"
      >
        <div class="card__body">
          <span class="appearance-option__eyebrow">Полный</span>
          <h2 class="section-header__title">Более выразительный продуктовый режим</h2>
          <p class="section-header__description">
            Hero-блоки, richer-карточки, декоративные акценты и более насыщенная подача аналитики.
          </p>

          <div class="appearance-preview appearance-preview--rich">
            <div class="appearance-preview__hero" />
            <div class="appearance-preview__row">
              <div class="appearance-preview__card appearance-preview__card--wide" />
              <div class="appearance-preview__card" />
            </div>
          </div>

          <AppButton
            size="lg"
            :variant="uiMode === 'rich' ? 'secondary' : 'primary'"
            @click="setUiMode('rich')"
          >
            {{ uiMode === 'rich' ? 'Уже используется' : 'Включить полный режим' }}
          </AppButton>
        </div>
      </article>

      <article
        class="appearance-option card card--flat"
        :class="{ 'appearance-option--active': uiMode === 'simple' }"
      >
        <div class="card__body">
          <span class="appearance-option__eyebrow">Простой</span>
          <h2 class="section-header__title">Минималистичный режим без перегруза</h2>
          <p class="section-header__description">
            Спокойные списки, компактные summary-блоки и другое наполнение страниц без тяжёлого hero.
          </p>

          <div class="appearance-preview appearance-preview--simple">
            <div class="appearance-preview__bar" />
            <div class="appearance-preview__stack">
              <div class="appearance-preview__line" />
              <div class="appearance-preview__line appearance-preview__line--short" />
              <div class="appearance-preview__row">
                <div class="appearance-preview__tile" />
                <div class="appearance-preview__tile" />
                <div class="appearance-preview__tile" />
              </div>
            </div>
          </div>

          <AppButton
            size="lg"
            :variant="uiMode === 'simple' ? 'secondary' : 'primary'"
            @click="setUiMode('simple')"
          >
            {{ uiMode === 'simple' ? 'Уже используется' : 'Включить простой режим' }}
          </AppButton>
        </div>
      </article>
    </section>
  </AppLayout>
</template>
