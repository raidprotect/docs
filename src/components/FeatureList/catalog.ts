import {usePluginData} from '@docusaurus/useGlobalData';
import {translate} from '@docusaurus/Translate';
import type {FeatureBadge} from '@site/src/components/FeatureBadges';

export interface Feature {
  id: string;
  icon: string;
  label: string;
  description: string;
  badge?: FeatureBadge;
}

interface Category {
  id: string;
  icon: string;
  features: Feature[];
}

const TEXTS: Record<string, () => {title: string; text: string}> = {
  raids: () => ({
    title: translate({id: 'features.raids', message: 'Contre les raids'}),
    text: translate({id: 'features.raids.text', message: 'Bloquez les vagues de comptes et choisissez qui peut entrer.'}),
  }),
  spam: () => ({
    title: translate({id: 'features.spam', message: 'Contre le spam et les arnaques'}),
    text: translate({id: 'features.spam.text', message: 'Les messages indésirables sont supprimés, et leurs auteurs sanctionnés.'}),
  }),
  moderation: () => ({
    title: translate({id: 'features.moderation', message: 'Modération'}),
    text: translate({id: 'features.moderation.text', message: 'Sanctionnez, retrouvez l’historique et traitez les signalements de vos membres.'}),
  }),
  security: () => ({
    title: translate({id: 'features.security', message: 'Sécurité du serveur'}),
    text: translate({id: 'features.security.text', message: 'Trouvez les failles, protégez les rôles de votre équipe et revenez en arrière après un problème.'}),
  }),
  community: () => ({
    title: translate({id: 'features.community', message: 'Accueil et communauté'}),
    text: translate({id: 'features.community.text', message: 'Accueillez vos nouveaux membres et gérez votre serveur au quotidien.'}),
  }),
};

/** Les fonctionnalités classées par catégorie, dans la langue de la page (`plugins/feature-catalog`). */
export function useFeatureCategories() {
  const {categories} = usePluginData('feature-catalog') as {categories: Category[]};
  return categories.map((category) => ({...category, ...TEXTS[category.id]()}));
}

export const featureUrl = (id: string) => `/docs/features/${id}`;
