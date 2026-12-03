import type * as React from 'react';
import { Body, Head, Html, Preview } from '../../../components/index.js';
import { DARK_MODE_CSS } from '../../utils/dark-mode.js';

type BaseTemplateProps = {
  children: React.ReactNode;
  previewText?: string;
  previewMode?: boolean;
};

export function DefaultBaseTemplate({
  children,
  previewText,
  previewMode = false,
}: BaseTemplateProps) {
  return (
    <Html>
      <Head>
        <meta content="width=device-width" name="viewport" />
        <meta content="IE=edge" httpEquiv="X-UA-Compatible" />
        <meta name="x-apple-disable-message-reformatting" />
        <meta
          content="telephone=no,address=no,email=no,date=no,url=no"
          name="format-detection"
        />
        {!previewMode && <style>{DARK_MODE_CSS}</style>}
      </Head>
      {previewText && previewText !== '' && <Preview>{previewText}</Preview>}

      <Body>{children}</Body>
    </Html>
  );
}
