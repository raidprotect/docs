import React, {type ReactNode} from 'react';
import {AdventProvider} from '@site/src/components/AdventCalendar';
import LocaleSuggestion from '@site/src/components/LocaleSuggestion';
import {useCleanHomeUrls} from '@site/src/utils/homePath';

export default function Root({children}: {children: ReactNode}): ReactNode {
  useCleanHomeUrls();
  return (
    <AdventProvider>
      {children}
      <LocaleSuggestion />
    </AdventProvider>
  );
}
