import { Spinner, Box, Image, ScrollArea, Label, ActionButton, useViewportSize } from '../components/WebUI';
import React, { useEffect, useState } from 'react';


import { Icon } from '../components/WebUI';
import { Session, signIn } from '../api';
import { COLORS, styles } from '../theme';

import { Field } from '../components/MinistryComponents';
import logoUrl from '../../elayone.jpg';

export function AuthScreen({ onAuthenticated }: { onAuthenticated: (session: Session) => void }) {
  const { width } = useViewportSize();
  const isDesktop = width >= 1200;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);

  // If the server is slow (e.g. waking from sleep), say so instead of spinning silently.
  useEffect(() => {
    if (!busy) return void setSlow(false);
    const timer = window.setTimeout(() => setSlow(true), 5000);
    return () => window.clearTimeout(timer);
  }, [busy]);

  async function submit() {
    if (busy) return;
    if (!email.trim() || !password) {
      setError('Enter your email address and password to sign in.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      const session = await signIn(email.trim(), password);
      onAuthenticated(session);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to connect right now.');
    } finally {
      setBusy(false);
    }
  }

  return <Box className="auth-screen" style={[styles.authSafeArea, isDesktop && styles.authDesktopSafeArea]}>
    <Box className="auth-motif" accessibilityLabel="Cross and musical notes">
      <Box className="auth-cross-glow" aria-hidden="true"><Box className="auth-cross-silhouette" /></Box>
      <Icon name="musical-notes-outline" size={160} color={COLORS.white} />
    </Box>
    <Box style={styles.authShell}>
      <ScrollArea contentContainerStyle={[styles.authContent, isDesktop && styles.authDesktopContent]}>
        {isDesktop && <Box className="auth-feature-panel" style={styles.authFeaturePanel}>
          <Box className="auth-feature-cross" aria-hidden="true"><Box className="auth-cross-silhouette" /></Box>
          <Box className="auth-feature-overlay" style={styles.authFeatureOverlay} />
          <Box style={styles.authFeatureContent}>
            <Label className="responsive-eyebrow auth-feature-kicker" style={styles.authFeatureKicker}>ELAYONE · GOSPEL MUSIC MINISTRY</Label>
            <Label className="responsive-section-title auth-feature-title" style={styles.authFeatureTitle}>Music brings us together.</Label>
            <Label className="responsive-body-copy auth-feature-body" style={styles.authFeatureBody}>A place for singers and band members to prepare and serve together.</Label>
            <Box style={styles.authFeatureVerse}>
              <Icon name="book-outline" size={18} color="#ffffff" />
              <Box style={{ flex: 1 }}>
                <Label style={styles.authFeatureVerseText}>“See, I am doing a new thing! Now it springs up; do you not perceive it?”</Label>
                <Label style={styles.authFeatureVerseReference}>ISAIAH 43:19</Label>
              </Box>
            </Box>
          </Box>
        </Box>}
        <Box className={`auth-card${isDesktop ? ' auth-desktop-card' : ''}`} style={[styles.authCard, isDesktop && styles.authDesktopCard]}>
          <Image source={logoUrl} style={styles.authBrandMark} accessibilityLabel="Elayone Music logo" />
          <Label className="auth-brand" style={styles.authBrand}>ELAYONE MUSIC</Label>
          <Label className="auth-brand-sub" style={styles.authBrandSub}>GOSPEL MUSIC MINISTRY</Label>
          {!isDesktop && <Box style={[styles.authFeatureVerse, styles.authMobileVerse]}>
            <Icon name="book-outline" size={17} color="#ffffff" />
            <Box style={{ flex: 1 }}>
              <Label className="auth-feature-verse-text" style={styles.authFeatureVerseText}>“See, I am doing a new thing! Now it springs up; do you not perceive it?”</Label>
              <Label className="auth-feature-verse-reference" style={styles.authFeatureVerseReference}>ISAIAH 43:19</Label>
            </Box>
          </Box>}
          <Box style={styles.authRule} />
          <Label className="responsive-page-title auth-title" style={styles.authTitle}>Welcome back.</Label>
          <Label className="responsive-body-copy auth-caption" style={styles.authCaption}>Sign in to see your team’s updates and events.</Label>
          <Box onKeyDown={(event) => { if (event.key === 'Enter') void submit(); }}>
            <Field label="EMAIL ADDRESS" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" disabled={busy} />
            <Field label="PASSWORD" value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry autoComplete="current-password" disabled={busy} />
          </Box>
          {error ? <Box className="auth-message auth-message-error" accessibilityRole="alert"><Icon name="information-circle-outline" size={16} /><Label>{error}</Label></Box> : null}
          <ActionButton className={`auth-button${busy ? ' is-busy' : ''}`} style={styles.authButton} onPress={submit} disabled={busy} accessibilityState={{ disabled: busy }}>
            {busy
              ? <><Spinner size="small" color="#111111" /><Label style={styles.authButtonText}>Signing in…</Label></>
              : <><Label style={styles.authButtonText}>Sign in</Label><Icon name="arrow-forward" size={17} color="#111111" /></>}
          </ActionButton>
          {busy && slow ? <Box className="auth-message auth-message-info" aria-live="polite"><Icon name="time-outline" size={16} /><Label>The server is waking up — this can take up to a minute on the first sign-in. Please keep this page open.</Label></Box> : null}
          <Label className="auth-account-help" style={styles.authAccountHelp}>Need an account or password reset? Please contact your ministry administrator.</Label>
        </Box>
      </ScrollArea>
    </Box>
  </Box>;
}
