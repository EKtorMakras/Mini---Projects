<script setup>
import { ref, onMounted } from 'vue';
import { EmojiButton } from '@joeattardi/emoji-button';

const props = defineProps({
    modelValue: {
        type: Object,
        default: () => ({}),
        required: false,
    },
    options: {
        type: Object,
        default: () => ({})
    }
});

const emit = defineEmits(['update:modelValue']);

const emojiBtn = ref(null);
let picker = null;

onMounted(() => {
    picker = new EmojiButton(props.options);

    picker.on('emoji', emoji => {
        emit('update:modelValue', emoji);
    });

    emojiBtn.value.addEventListener('click', () => {
        picker.togglePicker(emojiBtn.value);
    });
});
</script>

<template>
  <div class="input-group">
        <input type="text" class="form-control" readonly :value="modelValue.emoji || ''"/>
        <button class="btn btn-outline-secondary" type="button" ref="emojiBtn">
            {{ modelValue.emoji ? modelValue.emoji : "Select" }}
        </button>
    </div>
</template>