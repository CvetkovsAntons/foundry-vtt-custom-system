import "bootstrap/dist/css/bootstrap-grid.min.css";
import "./styles/main.css";
import { CharacterData } from "./actors/character/CharacterData";
import { CharacterSheet } from "./actors/character/CharacterSheet";
import { ExperienceData } from "./items/experience/ExperienceData";

declare global {
    interface DataModelConfig {
        Actor: { character: typeof CharacterData };
        Item: { experience: typeof ExperienceData };
    }
}

Hooks.once("init", () => {
    CONFIG.Actor.dataModels.character = CharacterData;
    CONFIG.Item.dataModels.experience = ExperienceData;

    foundry.applications.apps.DocumentSheetConfig.registerSheet(
        foundry.documents.Actor,
        "ttrpg-dev",
        CharacterSheet,
        {
            types: ["character"],
            makeDefault: true,
            label: "Лист персонажа",
        },
    );
});
