<script setup lang="ts">
import type { CategoryNode, FilterGroup, FilterState, Product } from '~/types';
import AppModalBackdrop from '~/components/atoms/AppModalBackdrop.vue';
import AppIcon from '~/components/atoms/AppIcon.vue';
import AppButton from '~/components/atoms/AppButton.vue';
import FilterSidebar from '~/components/organisms/FilterSidebar.vue';
import { useUiStore } from '~/stores/ui';

interface Props {
  filters: FilterState;
  products: Product[];
  categorySlug: string;
  sidebarTree?: CategoryNode[];
  extraFilterGroups?: FilterGroup[];
  totalCount: number;
}

withDefaults(defineProps<Props>(), {
  sidebarTree: () => [],
  extraFilterGroups: () => [],
});

const emit = defineEmits<{
  'update:filters': [next: FilterState];
  'clear-all': [];
}>();

const ui = useUiStore();
</script>

<template>
  <AppModalBackdrop :open="ui.mobileFilterOpen" @close="ui.closeMobileFilter">
    <div class="ptlb-mob-filter" role="dialog" aria-label="Filtreler">
      <div class="ptlb-mf-head">
        <h3>Filtrele ({{ totalCount }})</h3>
        <button type="button" class="ptlb-mf-close" aria-label="Kapat" @click="ui.closeMobileFilter">
          <AppIcon name="x" :size="20" />
        </button>
      </div>
      <div class="ptlb-mf-body">
        <FilterSidebar
          :filters="filters"
          :products="products"
          :category-slug="categorySlug"
          :sidebar-tree="sidebarTree"
          :extra-filter-groups="extraFilterGroups"
          :total-count="totalCount"
          @update:filters="(f) => emit('update:filters', f)"
          @clear-all="emit('clear-all')"
        />
      </div>
      <div class="ptlb-mf-foot">
        <AppButton variant="primary" block @click="ui.closeMobileFilter">Sonuçları Gör ({{ totalCount }})</AppButton>
      </div>
    </div>
  </AppModalBackdrop>
</template>

<style scoped>
.ptlb-mob-filter {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(340px, 90vw);
  background: var(--color-white);
  display: flex;
  flex-direction: column;
}

.ptlb-mf-head {
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ptlb-mf-head h3 {
  margin: 0;
  font-size: 16px;
}

.ptlb-mf-close {
  border: none;
  background: none;
  cursor: pointer;
}

.ptlb-mf-body {
  flex: 1;
  overflow-y: auto;
  padding: 14px;
}

.ptlb-mf-foot {
  padding: 14px 16px;
  border-top: 1px solid var(--color-border);
}
</style>
