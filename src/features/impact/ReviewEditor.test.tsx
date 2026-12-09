import {describe,it,expect,vi} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {ReviewEditor} from './ReviewEditor';

describe('ReviewEditor',()=>{
  it('does not render before a finding is selected',()=>{
    expect(renderToStaticMarkup(<ReviewEditor reviewing={null}/>)).toBe('');
  });
  it('renders decision controls for an active finding',()=>{
    const html=renderToStaticMarkup(<ReviewEditor reviewing="finding-1" setReviewing={vi.fn()} outcome="Follow-up required" setOutcome={vi.fn()} note="" setNote={vi.fn()} setReviewed={vi.fn()}/>);
    expect(html).toContain('Record coordinator decision');
    expect(html).toContain('Follow-up required');
    expect(html).toContain('Save review');
  });
});
