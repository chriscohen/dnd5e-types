import {createCreatureTypeEdition, CreatureTypeEdition, CreatureTypeEditionApiResponse} from "./creatureTypeEdition";

export interface CreatureTypeApiResponse {
    id?: string,
    name?: string,
    slug?: string,
    children?: CreatureTypeApiResponse[],
    editions?: CreatureTypeEditionApiResponse[],
    parent?: CreatureTypeApiResponse,
}

export type CreatureTypeState = {
    id?: string
    name?: string
    slug?: string
    editions?: CreatureTypeEdition[]
}

export const createCreatureType = (data?: CreatureTypeApiResponse) => {
    const state: CreatureTypeState = {
        id: data?.id,
        name: data?.name,
        slug: data?.slug,
        editions: data?.editions?.map(createCreatureTypeEdition)
    }

    const defaultEdition = (): CreatureTypeEdition | undefined => state.editions?.[0];

    const hasEditions = (): boolean => (state.editions?.length ?? 0) > 0;

    const sizeAndType = (): string | undefined => {
        const edition = defaultEdition();

        if (!edition) return;
        return edition.getSizes() + ' ' + edition.getType();
    };

    return {
        ...state,

        defaultEdition,
        hasEditions,
        sizeAndType,
    }
}

export type CreatureType = ReturnType<typeof createCreatureType>;
