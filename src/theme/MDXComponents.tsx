import MDXComponents from '@theme-original/MDXComponents';
import MdxTable from '@site/src/components/MdxTable';
import ExperimentCard from '@site/src/components/ExperimentCard';
import Anchor from '@site/src/components/Anchor';
import BotIcon from '@site/src/components/BotIcon';
import Command from '@site/src/components/Command';
import CommandMention from '@site/src/components/CommandMention';
import FaqItem from '@site/src/components/FaqItem';
import FaqSection from '@site/src/components/FaqSection';
import FaqSchema from '@site/src/components/FaqSchema';
import FeatureCard from '@site/src/components/FeatureCard';
import InBrief from '@site/src/components/InBrief';
import SanctionColors from '@site/src/components/SanctionColors';
import SettingsPath from '@site/src/components/SettingsPath';
import {PremiumCard, PremiumTag} from '@site/src/components/PremiumPromo';

export default {
  ...MDXComponents,
  table: MdxTable,
  Anchor,
  BotIcon,
  Command,
  CommandMention,
  ExperimentCard,
  FaqItem,
  FaqSchema,
  FaqSection,
  FeatureCard,
  InBrief,
  PremiumCard,
  PremiumTag,
  SanctionColors,
  SettingsPath,
};
