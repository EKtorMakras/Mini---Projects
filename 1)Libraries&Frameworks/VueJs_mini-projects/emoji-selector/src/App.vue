<script setup>
import { ref } from 'vue';
import EmojiInput from "./components/EmojiInput.vue";

const emoji = ref({});

const submit = () => {
  const emojiData = emoji.value;
  const message = emojiData.emoji
    ? `Form submitted with these values:\n\nEmoji: ${emojiData.emoji}\nName: ${emojiData.name}`
    : 'Form submitted with no emoji selected';

  alert(message);
};
</script>

<template>
  <div id="app" class="row d-flex justify-content-center">
    <div class="col-md-5 mt-3">
      <div class="card">
        <div class="card-header">Emoji Selector</div>
        <div class="card-body">
          <form @submit.prevent="submit">
            <div class="mb-2">
                <EmojiInput v-model="emoji" :options="{ position: 'bottom' }"/>
            </div>
            <button type="submit" class="btn btn-primary">Submit</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style src="bootstrap/dist/css/bootstrap.css"></style>
