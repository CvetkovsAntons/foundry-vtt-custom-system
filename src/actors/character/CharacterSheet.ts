import { createApp, h, shallowReactive, type App } from "vue";
import CharacterSheetView from "../../shared/CharacterSheet.vue";
import {SKILL_GROUPS} from "../../config/skills/contants";

export interface Experience {
    id: string;
    name: string;
    description: string;
}

export class CharacterSheet extends foundry.applications.sheets.ActorSheetV2 {
    static override DEFAULT_OPTIONS = {
        position: {
            width: 1200,
            height: "auto" as const,
        },
    };

    #app?: App;

    #state = shallowReactive({
        characterName: "",
        canEdit: false,
        skillGroups: SKILL_GROUPS
        // experiences: [] as Experience[],
    });

    protected override _renderHTML() {
        // const experiences: Experience[] = [];
        //
        // for (const item of this.document.items) {
        //     if (item.type !== "experience" || !item.id) {
        //         continue;
        //     }
        //
        //     experiences.push({
        //         id: item.id,
        //         name: item.name,
        //         description: item.system.description ?? "",
        //     });
        // }

        return {
            characterName: this.document.name,
            canEdit: this.isEditable,
            skillGroups: SKILL_GROUPS,
            // experiences,
        };
    }

    protected override _replaceHTML(
        result: ReturnType<CharacterSheet["_renderHTML"]>,
        content: HTMLElement,
    ) {
        Object.assign(this.#state, result);

        if (this.#app) {
            return;
        }

        this.#app = createApp({
            render: () => h(CharacterSheetView, {
                ...this.#state,
                // onAdd: () => this.#add(),
                // onSave: (entry: Experience) => this.#save(entry),
                // onRemove: (id: string) => this.#remove(id),
            }),
        });

        this
            .#app
            .mount(content);
    }

    protected override _onClose(options: foundry.applications.api.ApplicationV2.RenderOptions) {
        this.#app?.unmount();
        this.#app = undefined;

        return super._onClose(options);
    }

    // async #add() {
    //     if (!this.isEditable) {
    //         return;
    //     }
    //
    //     await this.document.createEmbeddedDocuments("Item", [
    //         { name: "Новый опыт", type: "experience" },
    //     ]);
    // }
    //
    // async #save(entry: Experience) {
    //     const item = this.document.items.get(entry.id);
    //
    //     if (!this.isEditable || item?.type !== "experience") {
    //         return;
    //     }
    //
    //     const name = entry.name.trim();
    //
    //     if (!name) {
    //         ui.notifications?.warn("Укажи название опыта.");
    //         return;
    //     }
    //
    //     await item.update({
    //         name,
    //         system: { description: entry.description },
    //     });
    // }
    //
    // async #remove(id: string) {
    //     if (!this.isEditable || this.document.items.get(id)?.type !== "experience") {
    //         return;
    //     }
    //
    //     await this.document.deleteEmbeddedDocuments("Item", [id]);
    // }
}
