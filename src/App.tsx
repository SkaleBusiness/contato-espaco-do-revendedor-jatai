/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {MotionConfig} from 'motion/react';
import {ActionButtons} from './components/ActionButtons';
import {AmbientBackdrop} from './components/AmbientBackdrop';
import {ProfileHeader} from './components/ProfileHeader';
import {SkaleSignature} from './components/SkaleSignature';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden px-4 py-8 sm:px-6 sm:py-12">
        <AmbientBackdrop />

        <main className="relative z-10 flex w-full max-w-[480px] flex-col items-center">
          <ProfileHeader />
          <ActionButtons />
          <SkaleSignature />
        </main>
      </div>
    </MotionConfig>
  );
}
