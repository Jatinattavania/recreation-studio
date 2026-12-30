import { Component, type ReactNode } from 'react';
import { Button } from '../components/Button';
import styles from './PageError.module.css';

/** Stands in for a page whose code never arrived, and offers another try. */
export class PageError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className={styles.page} data-theme="dark" data-light="left" role="alert">
        <h1 className={styles.title}>This page didn't load.</h1>
        <p className={styles.text}>Check your connection, then try again.</p>
        <Button icon={null} onClick={() => window.location.reload()}>
          Try again
        </Button>
      </section>
    );
  }
}
