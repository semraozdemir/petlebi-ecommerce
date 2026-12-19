<template>
  <div class="ptlb-form-field">
    <AppInput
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
    label: string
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
}
</style>
