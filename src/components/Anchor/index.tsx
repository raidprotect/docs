import React, {type ReactNode} from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';

/** Garde l'ancre d'une ancienne section : `<Anchor id="wizard" />`. Déclarée au contrôle des liens cassés, contrairement à un simple `<span id>`. */
export default function Anchor({id}: {id: string}): ReactNode {
  useBrokenLinks().collectAnchor(id);
  return <span id={id} />;
}
