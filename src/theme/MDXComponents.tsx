import MDXComponents from '@theme-original/MDXComponents';
import MdxTable from '@site/src/components/MdxTable';
import ExperimentCard from '@site/src/components/ExperimentCard';
import {PremiumCard, PremiumTag} from '@site/src/components/PremiumPromo';

export default {
  ...MDXComponents,
  table: MdxTable,
  ExperimentCard,
  PremiumCard,
  PremiumTag,
};
