export interface Skill {
    name: string,
    description: string,
    use_example: string,
}

export type SkillCollection = Record<string, Skill>

export type SkillGroup = {
    name: string,
    description: string,
    skills: SkillCollection,
    accent_color: string,
}

export type SkillGroupCollection = Record<string, SkillGroup>