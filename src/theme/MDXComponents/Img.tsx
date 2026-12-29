import React, {type ReactNode} from 'react';
import Img from '@theme-original/MDXComponents/Img';
import type {Props} from '@theme/MDXComponents/Img';

const RETINA_NAME = /@2x[-.]/;

// "Name@2x.png" has two pixels for every point: it is shown at half of its size and stays sharp on every screen.
// Docusaurus puts files under 10 KB into the page without a name, so such a picture must be larger than 10 KB.
export default function ImgWrapper(props: Props): ReactNode {
    if (!props.src || !RETINA_NAME.test(props.src)) {
        return <Img {...props}/>;
    }

    return <Img {...props} width={half(props.width)} height={half(props.height)}/>;
}

function half(size: number | string | undefined): number | undefined {
    return size === undefined ? undefined : Math.round(Number(size) / 2);
}
