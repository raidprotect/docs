import React, {type ComponentProps} from 'react';

export default function MdxTable(props: ComponentProps<'table'>) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}
