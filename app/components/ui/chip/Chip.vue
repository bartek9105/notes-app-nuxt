<script setup lang="ts">
import type { ToggleEmits, ToggleProps } from "reka-ui";
import type { HTMLAttributes } from "vue";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import { Toggle, useForwardPropsEmits } from "reka-ui";
import { chipVariants } from ".";

/*
 * A filter chip that can be switched on and off.
 *   <Chip v-model="showShared">Shared</Chip>
 * Built on Reka UI's Toggle, so it renders a <button> with aria-pressed
 * and works with Space/Enter.
 */
const props = withDefaults(
  defineProps<ToggleProps & { class?: HTMLAttributes["class"] }>(),
  { disabled: false },
);
const emits = defineEmits<ToggleEmits>();

const delegatedProps = reactiveOmit(props, "class");
const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <Toggle
    v-slot="slotProps"
    data-slot="chip"
    v-bind="forwarded"
    :class="cn(chipVariants(), props.class)"
  >
    <slot v-bind="slotProps" />
  </Toggle>
</template>
