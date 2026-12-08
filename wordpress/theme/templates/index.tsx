import { Main } from '../../../src/components/Main';
import { Slot } from '../Slot';

// A template is a list of top-level blocks, so its parts render as siblings. The parts render
// their own <header> and <footer>, so the template parts keep their default <div> wrapper.
export default function Index() {
    return (
        <>
            <Slot block="core/template-part" attrs={{ slug: 'header' }} />
            <Main>
                <Slot block="core/post-content" attrs={{ layout: { type: 'constrained' } }} />
            </Main>
            <Slot block="core/template-part" attrs={{ slug: 'footer' }} />
        </>
    );
}
