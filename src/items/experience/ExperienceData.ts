function experienceSchema() {
    return {
        description: new foundry.data.fields.StringField({ initial: "", nullable: false }),
    };
}

export class ExperienceData extends foundry.abstract.TypeDataModel<
    ReturnType<typeof experienceSchema>,
    Item.Implementation
> {
    static override defineSchema() {
        return experienceSchema();
    }
}
