<script lang="ts">
import {defineComponent, type PropType} from 'vue'
import type {SkillGroup} from "../../../config/skills/types";

export default defineComponent({
  name: "SkillGroup",
  props: {
    id: {
      type: String,
      required: true
    },
    group: {
      type: Object as PropType<SkillGroup>,
      required: true
    },
    levels: {
      type: Object as PropType<Partial<Record<string, number>>>,
      default: () => ({}),
    },
  },
  computed: {
    averageLevel(): number | null {
      const ids = Object.keys(this.group.skills);

      if (!ids.length) {
        return null;
      }

      let sum = 0;

      for (const id of ids) {
        const level = this.levels[id];

        if (level == null) {
          return null;
        }

        sum += level;
      }

      return Math.round(sum / ids.length);
    },
  },
})
</script>

<template>
  <section :id="`skill-group-${id}`" class="skill-group"
           :style="{ '--group-accent': group.accent_color }">
    <header class="skill-group-header">
      <h3 :title="group.description">{{ group.name }}</h3>
      <span>Средний уровень&nbsp; {{ averageLevel ?? '—' }} / 5</span>
    </header>
    <ul class="skill-list">
      <li v-for="(skill, key) in group.skills" :key="key" :title="skill.description">
        <span>{{ skill.name }}</span>
        <strong>{{ levels[key] ?? '—' }} / 5</strong>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.skill-group {
  min-width: 0;
  padding: 20px 24px;
  border-radius: 8px;
  background: #222426;
  color: #f0e9df;
  font: 500 14px/normal Inter, sans-serif;
  font-variant-numeric: tabular-nums;
}

.skill-group-header,
.skill-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.skill-group-header {
  flex-wrap: wrap;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--group-accent);
  color: #a6a9ac;
  font-size: 13px;
}

.skill-group-header h3 {
  margin: 0;
  border: 0;
  color: var(--group-accent);
  font: 700 22px/27px Inter, sans-serif;
  text-shadow: none;
}

.skill-list {
  display: grid;
  gap: 6px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}

.skill-list li {
  box-sizing: border-box;
  min-height: 40px;
  margin: 0;
  padding: 4px 12px;
  border-radius: 4px;
  background: #282a2c;
  overflow-wrap: anywhere;
}

.skill-list strong {
  white-space: nowrap;
  font-weight: 700;
}
</style>
