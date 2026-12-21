<template>
  <div class="ptlb-form-field">
    <template v-if="$slots.default">
      <label v-if="label" class="ptlb-form-field__label">
        {{ label }} <span v-if="required" class="ptlb-form-field__req">*</span>
      </label>
      <slot />
      <p v-if="error" class="ptlb-form-field__error">{{ error }}</p>
      <p v-else-if="hint" class="ptlb-form-field__hint">{{ hint }}</p>
    </template>
    <AppInput
      v-else
      :model-value="modelValue"
      :label="label"
      :type="type"
      :placeholder="placeholder"
      :error="error"
      :hint="hint"
      :required="required"
      :disabled="disabled"
      :autocomplete="autocomplete"
      @update:model-value="$emit('update:modelValue', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import AppInput from '~/components/atoms/AppInput.vue'

withDefaults(
  defineProps<{
    modelValue?: string
    label?: string
    type?: string
    placeholder?: string
    error?: string
    hint?: string
    required?: boolean
    disabled?: boolean
    autocomplete?: string
  }>(),
  {
    modelValue: '',
    label: '',
    type: 'text',
    placeholder: '',
    error: '',
    hint: '',
    required: false,
    disabled: false,
    autocomplete: 'off'
  }
)

defineEmits<{
  'update:modelValue': [val: string]
}>()
</script>

<style scoped>
.ptlb-form-field {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.ptlb-form-field__label {
  font-size: var(--ptlb-text-md);
  font-weight: 500;
  color: var(--ptlb-body-color);
}
.ptlb-form-field__req {
  color: var(--ptlb-primary);
}
.ptlb-form-field__error {
  margin: 0;
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-danger);
}
.ptlb-form-field__hint {
  margin: 0;
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-muted);
}
</style>
