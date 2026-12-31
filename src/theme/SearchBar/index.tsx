import React, { type ComponentProps, type ReactNode } from 'react';
import { Route } from 'react-router-dom';
import { useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import SearchBar from '@theme-original/SearchBar';

type Props = ComponentProps<typeof SearchBar>;

/**
 * Only the latest release is indexed (see docusaurus.config.ts), but on a page of another version the search bar
 * asks for the index of that version, which does not exist. It takes the version from the location, so it is
 * given the location of the home page: outside the docs it always uses the index of the latest release.
 */
export default function SearchBarWrapper(props: Props): ReactNode {
    const location = useLocation();
    const pathname = useBaseUrl('/');

    return (
        <Route location={{ ...location, pathname }}>
            <SearchBar {...props} />
        </Route>
    );
}
