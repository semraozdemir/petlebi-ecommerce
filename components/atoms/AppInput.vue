<template>
  <div class="ptlb-field">
    <label v-if="label" :for="resolvedId" class="ptlb-field__label">
      {{ label }} <span v-if="required" class="ptlb-field__req">*</span>
    </label>
    <div class="ptlb-field__wrap" :class="{ 'ptlb-field__wrap--error': Boolean(error || invalid) }">
      <input
        :id="resolvedId"
        :type="computedType"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :autocomplete="autocomplete"
        class="ptlb-field__input"
        @input="onInput"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="ptlb-field__eye"
        :aria-label="showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'"
        @click="showPassword = !showPassword"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.9"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <template v-if="showPassword">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </template>
          <template v-else>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </template>
        </svg>
      </button>
    </div>
    <p v-if="error" class="ptlb-field__error">{{ error }}</p>
    <p v-else-if="hint" class="ptlb-field__hint">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    id?: string
    label?: string
    type?: string
    placeholder?: string
    hint?: string
    error?: string
    invalid?: boolean
    required?: boolean
    disabled?: boolean
    autocomplete?: string
  }>(),
  {
    modelValue: '',
    id: '',
    label: '',
    type: 'text',
    placeholder: '',
    hint: '',
    error: '',
    invalid: false,
    required: false,
    disabled: false,
    autocomplete: 'off'
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const autoId = useId()
const resolvedId = computed<string>(() => props.id || `ptlb-in-${autoId}`)
const showPassword = ref<boolean>(false)
const computedType = computed<string>(() =>
  props.type === 'password' ? (showPassword.value ? 'text' : 'password') : props.type
)

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement | null
  emit('update:modelValue', target?.value ?? '')
}
</script>

<style scoped>
.ptlb-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.ptlb-field__label {
  font-size: var(--ptlb-text-md);
  font-weight: 500;
  color: var(--ptlb-body-color);
}
.ptlb-field__req {
  color: var(--ptlb-primary);
}
.ptlb-field__wrap {
  position: relative;
  display: flex;
  align-items: center;
  background: var(--ptlb-white);
  border: 1px solid var(--ptlb-border);
  border-radius: var(--ptlb-radius-sm);
  transition: border-color var(--ptlb-transition-fast), box-shadow var(--ptlb-transition-fast);
}
.ptlb-field__wrap:focus-within {
  border-color: var(--ptlb-primary);
  box-shadow: 0 0 0 3px var(--ptlb-red-50);
}
.ptlb-field__wrap--error {
  border-color: var(--ptlb-danger);
}
.ptlb-field__input {
  width: 100%;
  height: 44px;
  padding: 0 14px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--ptlb-body-color);
  font-size: var(--ptlb-text-base);
}
.ptlb-field__input::placeholder {
  color: var(--ptlb-soft-gray-4);
}
.ptlb-field__eye {
  padding: 0 12px;
  color: var(--ptlb-gray);
  display: inline-flex;
  align-items: center;
}
.ptlb-field__eye:hover {
  color: var(--ptlb-body-color);
}
.ptlb-field__error {
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-danger);
}
.ptlb-field__hint {
  font-size: var(--ptlb-text-sm);
  color: var(--ptlb-muted);
}
</style>
