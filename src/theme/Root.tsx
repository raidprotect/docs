import React, {type ReactNode} from 'react';
import {AdventProvider} from '@site/src/components/AdventCalendar';

export default function Root({children}: {children: ReactNode}): ReactNode {
  return <AdventProvider>{children}</AdventProvider>;
}
