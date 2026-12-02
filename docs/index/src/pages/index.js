import React from 'react';
import classnames from 'classnames';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Material Design icons, drawn as @material-ui/icons 4 drew them.
const materialIcon = (path) => ({ style }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true" style={style}>
    <path d={path} />
  </svg>
);
const ThumbUpIcon = materialIcon('M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z');
const SpeedIcon = materialIcon('M20.38 8.57l-1.23 1.85a8 8 0 01-.22 7.58H5.07A8 8 0 0115.58 6.85l1.85-1.23A10 10 0 003.35 19a2 2 0 001.72 1h13.85a2 2 0 001.74-1 10 10 0 00-.27-10.44zm-9.79 6.84a2 2 0 002.83 0l5.66-8.49-8.49 5.66a2 2 0 000 2.83z');
const ExtensionIcon = materialIcon('M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7 1.49 0 2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z');
const BuildIcon = materialIcon('M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z');

const features = [
  {
    title: <>Easy to Use</>,
    imageUrl: <ThumbUpIcon style={{ width: 100, height: 100 }} />,
    description: (
      <>
        Concise, pragmatic but flexible API. Very easy to learn.
        See <Link to={'docs/getting-started'}>Getting Started</Link> and other code samples to learn it in minutes.
      </>
    ),
  },
  {
    title: <>Incredibly Fast</>,
    imageUrl: <SpeedIcon style={{ width: 100, height: 100 }} />,
    description: (
      <>
        Incredible performance based on unique method for tracking of used/rendered and updated state segments.
        Ideal solution for huge states and very frequent updates. <Link to={'docs/performance-intro'}>Learn more...</Link>.
      </>
    ),
  },
  {
    title: <>Feature Rich</>,
    imageUrl: <code style={{ height: 100, fontSize: 70, color: '#606876' }}>f()</code>,
    description: (
      <>
        Small core library packed with features: global states, local states,
        asynchronously loaded states, partial state updates, deeply nested state updates,
        and <Link to={'docs/getting-started'}>a lot more...</Link>
      </>
    ),
  },
  {
    title: <>First-class Typescript</>,
    imageUrl: <code style={{ height: 100, fontSize: 70, color: '#606876' }}>TS</code>,
    description: (
      <>
        Complete type inferrence for any complexity
        of structures of managed state data. Full IntelliSense support tested in VS Code.
      </>
    ),
  },
  {
    title: <>Plugins System</>,
    imageUrl: <ExtensionIcon style={{ width: 100, height: 100 }} />,
    description: (
      <>
        Extend or customize your state hooks. There are several standard plugins available:
        state snapshoting and rolling back, tracking modified fields,
        state validation, local storage persistence and <Link to={'docs/extensions-overview'}>a lot more...</Link>
      </>
    ),
  },
  {
    title: <>Development Tools</>,
    imageUrl: <BuildIcon style={{ width: 100, height: 100 }} />,
    description: (
      <>
        Develop like a pro. Browser's extension
        to trace and set state values,
        to set breakpoints on state changes,
        to identify components using a segment of a state,
        and <Link to={'docs/devtools'}>a lot more...</Link>
      </>
    ),
  },
];

function Feature({imageUrl, title, description}) {
  // const imgUrl = useBaseUrl(imageUrl);
  return (
    <div className={classnames('col col--4', styles.feature)}>
      <div style={{ textAlign: 'left', width: '100%', color: '#606876' }}>{imageUrl}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function Home() {
  const context = useDocusaurusContext();
  const {siteConfig = {}} = context;
  return (
    <Layout
      title={`${siteConfig.title}: supercharged React.useState hook`}
      description="The most straightforward, extensible and incredibly fast state management that is based on React state hook">
      <header className={classnames('hero hero--primary', styles.heroBanner)}>
        <div className="container">
          <h1 className="hero__title">{siteConfig.title}</h1>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link
              className={classnames(
                'button button--outline button--secondary button--lg',
                styles.getStarted,
              )}
              to={useBaseUrl('docs/getting-started')}>
              Get Started
            </Link>
          </div>
        </div>
      </header>
      <main>
        {features && features.length && (
          <section className={styles.features}>
            <div className="container">
              <div className="row">
                {features.map((props, idx) => (
                  <Feature key={idx} {...props} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </Layout>
  );
}

export default Home;
