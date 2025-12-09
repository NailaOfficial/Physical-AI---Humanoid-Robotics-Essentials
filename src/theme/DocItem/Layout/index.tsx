/**
 * DocItem Layout Wrapper
 *
 * Custom wrapper for Docusaurus doc pages that adds personalization
 * and translation buttons to chapter pages.
 */
import React from 'react';
import Layout from '@theme-original/DocItem/Layout';
import type LayoutType from '@theme-original/DocItem/Layout';
import type { WrapperProps } from '@docusaurus/types';
import PersonalizeButton from '../../../components/PersonalizeButton';
import TranslateButton from '../../../components/TranslateButton';

// Import styles
import '../../../css/personalize.css';
import '../../../css/translate.css';
import '../../../css/custom.css'; // Make sure custom.css is imported here

type Props = WrapperProps<typeof LayoutType>;

export default function LayoutWrapper(props: Props): React.ReactElement {
  return (
    <>
      {/* Action buttons bar */}
      <div className="doc-action-buttons">
        <PersonalizeButton />
        <TranslateButton />
      </div>

      {/* Render original layout */}
      <Layout {...props} />
    </>
  );
}
