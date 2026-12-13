<script setup lang="ts">
import { ref, watch } from "vue";
import type { Experience } from "../../../../actors/character/CharacterSheet";

const props = defineProps<{ experiences: Experience[]; canEdit: boolean }>();
const emit = defineEmits<{ add: []; save: [entry: Experience]; remove: [id: string] }>();

const drafts = ref<Experience[]>([]);
watch(() => props.experiences, (entries, previous) => {
  const old = new Map(previous?.map(entry => [entry.id, entry]));
  const edits = new Map(drafts.value.map(entry => [entry.id, entry]));
  drafts.value = entries.map(entry => {
    const saved = old.get(entry.id);
    const draft = edits.get(entry.id);
    if (props.canEdit && draft && saved?.name === entry.name && saved.description === entry.description) {
      return draft;
    }
    return { ...entry };
  });
}, { immediate: true });
</script>

<template>
  <h3>Биографический опыт</h3>
  <button v-if="canEdit" type="button" @click="emit('add')">Добавить опыт</button>
  <p v-if="!experiences.length">У персонажа пока нет записей об опыте.</p>
  <fieldset v-for="entry in drafts" :key="entry.id">
    <label>
      Название
      <input v-model="entry.name" :readonly="!canEdit" />
    </label>
    <label>
      Описание
      <textarea v-model="entry.description" :readonly="!canEdit"></textarea>
    </label>
    <template v-if="canEdit">
      <button type="button" @click="emit('save', entry)">Сохранить</button>
      <button type="button" @click="emit('remove', entry.id)">Удалить</button>
    </template>
  </fieldset>
</template>
