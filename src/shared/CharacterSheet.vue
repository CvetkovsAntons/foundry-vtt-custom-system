<script lang="ts">
// import type { Experience } from "../actors/character/CharacterSheet";
import type {SkillGroupCollection} from "../config/skills/types";
import {defineComponent, type PropType} from 'vue'
import SkillGroup from "./components/characterSheet/SkillGroup.vue";

export default defineComponent({
  name: "CharacterSheet",
  components: {SkillGroup},
  props: {
    characterName: {
      type: String,
      required: true,
    },
    canEdit: {
      type: Boolean,
      required: true,
    },
    skillGroups: {
      type: Object as PropType<SkillGroupCollection>,
      required: true
    }
    // experiences: Experience[],
  }
})

// const emit = defineEmits<{ add: []; save: [entry: Experience]; remove: [id: string] }>();
</script>

<template>
  <section id="character-sheet" class="container-fluid">
    <h2>{{ characterName }}</h2>

    <div id="character-sheet-skills-row">
      <SkillGroup v-for="(group, id) in skillGroups"
                  :key="id" :id="id"
                  :group="group"
      />
    </div>



<!--    <ExperienceList-->
<!--      :can-edit="canEdit"-->
<!--      :experiences="experiences"-->
<!--      @add="emit('add')"-->
<!--      @save="emit('save', $event)"-->
<!--      @remove="emit('remove', $event)"-->
<!--    />-->
  </section>
</template>

<style scoped>
#character-sheet-skills-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
  gap: 10px;
  align-items: start;
}

</style>