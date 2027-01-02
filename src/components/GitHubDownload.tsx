import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import GitHubIcon from 'bootstrap-icons/icons/github.svg';
import styles from './GitHubDownload.module.css';

// Opens the page of the release and not the file: people must see that the file is on GitHub.
export default function GitHubDownload({file}: {file: string}): ReactNode {
    return (
        <Link className={`button ${styles.button}`}
              href="https://github.com/Jeka8833/FoxyFace/releases/latest">
            <GitHubIcon className={styles.icon} aria-hidden="true"/>
            Get {file} on GitHub
        </Link>
    );
}
