import type {
    Media,
    MediaApiResponse
} from "packages/@dnd5e";
import {type CampaignSetting, type CampaignSettingApiResponse, createCampaignSetting} from "../campaignSetting";
import {
    createSourceEdition, type SourceEdition,
    type SourceEditionApiResponse,
    type SourceEditionState
} from "packages/@dnd5e";

export interface SourceApiResponse {
    id?: string
    campaignSetting?: CampaignSettingApiResponse
    coverImage?: MediaApiResponse
    description?: string
    editions?: SourceEditionApiResponse[]
    gameEdition?: string
    name?: string
    parent?: SourceApiResponse
    publicationType?: string
    shortName?: string
    slug?: string
    sourceType?: string
    sourcebookTypes?: string[]
}

export type SourceState = {
    id?: string
    campaignSetting?: CampaignSetting
    coverImage?: Media
    description?: string
    editions?: SourceEditionState[]
    gameEdition?: string
    name?: string
    parent?: SourceState
    publicationType?: string
    shortName?: string
    slug?: string
    sourceType?: string
    sourcebookTypes?: string[]
}

export const createSource = (data?: SourceApiResponse) => {
    const state: SourceState = {
        id: data?.id,
        name: data?.name,
        shortName: data?.shortName,
        slug: data?.slug,
        campaignSetting: createCampaignSetting(data?.campaignSetting),
        coverImage: data?.coverImage,
        description: data?.description,
        editions: data?.editions?.map(createSourceEdition),
        gameEdition: data?.gameEdition,
        parent: data?.parent ? createSource(data.parent) : undefined,
        publicationType: data?.publicationType,
        sourceType: data?.sourceType,
        sourcebookTypes: data?.sourcebookTypes
    };

    const hasEditions = () => (state.editions?.length ?? 0);

    const primaryEdition = (): SourceEdition | undefined => hasEditions() ?
        state.editions?.find((edition: SourceEditionState) => edition.isPrimary) ?? state.editions?.[0] :
        undefined;

    return {
        ...state,

        hasEditions,
        primaryEdition
    }
}

export type UpdateSourceData = {
    name: string;
    slug: string;
    shortName?: string | null;
    description?: string | null;
    campaignSettingId?: string | null;
}

export type Source = ReturnType<typeof createSource>;
