import React, {type ReactNode} from 'react';
import {AdventProvider} from '@site/src/components/AdventCalendar';
import LocaleSuggestion from '@site/src/components/LocaleSuggestion';

export default function Root({children}: {children: ReactNode}): ReactNode {
  return (
    <AdventProvider>
      {children}
      <LocaleSuggestion />
    </AdventProvider>
  );
}
