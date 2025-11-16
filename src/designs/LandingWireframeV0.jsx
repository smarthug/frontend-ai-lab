import { useState } from 'react';

export default function LandingWireframeV0() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    console.log('waitlist email:', email);
    setStatus('success');
    setEmail('');

    // Reset success message after 5 seconds
    setTimeout(() => setStatus('idle'), 5000);
  };

  const openSocialLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const socialChannels = [
    { name: '카카오톡 오픈채팅', url: 'https://open.kakao.com/o/example' },
    { name: '텔레그램 채널', url: 'https://t.me/example' },
    { name: 'X(트위터)', url: 'https://twitter.com/example' },
    { name: '인스타그램', url: 'https://instagram.com/example' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Badge */}
        <div style={styles.badge}>EARLY ACCESS</div>

        {/* Main Title */}
        <h1 style={styles.title}>새로운 서비스를 가장 먼저 만나보세요</h1>

        {/* Subtitle */}
        <p style={styles.subtitle}>
          이메일을 남기거나, 아래 채널을 통해 커뮤니티에 합류하시면
          <br />
          출시 소식을 가장 먼저 알려드려요.
        </p>

        {/* Email Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label htmlFor="email" style={styles.visuallyHidden}>
              이메일 주소
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="이메일 주소를 입력하세요"
              required
              style={styles.input}
            />
            <button type="submit" style={styles.submitButton}>
              대기열 등록하기
            </button>
          </div>

          {status === 'success' && (
            <p style={styles.successMessage}>
              대기열에 등록된 것처럼 처리했습니다 :)
            </p>
          )}
        </form>

        {/* Divider */}
        <hr style={styles.divider} />

        {/* Social Channels */}
        <div style={styles.socialSection}>
          <p style={styles.socialTitle}>또는 커뮤니티 채널에서 소식을 받아보세요</p>

          <div style={styles.socialButtons}>
            {socialChannels.map((channel) => (
              <button
                key={channel.name}
                onClick={() => openSocialLink(channel.url)}
                style={styles.socialButton}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#f5f5f5';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#ffffff';
                }}
              >
                {channel.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    padding: '24px',
    fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  },
  content: {
    width: '100%',
    maxWidth: '640px',
    textAlign: 'center',
  },
  badge: {
    fontSize: '11px',
    color: '#999',
    letterSpacing: '1px',
    marginBottom: '16px',
    fontWeight: '500',
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#111',
    marginBottom: '16px',
    lineHeight: '1.3',
  },
  subtitle: {
    fontSize: '15px',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '32px',
  },
  form: {
    marginBottom: '40px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '8px',
  },
  visuallyHidden: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: '0',
  },
  input: {
    padding: '12px 16px',
    fontSize: '15px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    outline: 'none',
    fontFamily: 'inherit',
    backgroundColor: '#ffffff',
    color: '#111',
  },
  submitButton: {
    padding: '12px 24px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#111',
    backgroundColor: '#ffffff',
    border: '1px solid #333',
    borderRadius: '4px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background-color 0.2s',
  },
  successMessage: {
    fontSize: '13px',
    color: '#666',
    marginTop: '8px',
  },
  divider: {
    border: 'none',
    borderTop: '1px solid #ddd',
    margin: '40px 0',
  },
  socialSection: {
    marginTop: '32px',
  },
  socialTitle: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '20px',
  },
  socialButtons: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '12px',
  },
  socialButton: {
    padding: '12px 20px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
    backgroundColor: '#ffffff',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background-color 0.2s',
  },
};

// Media query for larger screens (horizontal layout for email form)
if (typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches) {
  styles.formGroup.flexDirection = 'row';
  styles.input.flex = '1';
  styles.submitButton.flex = '0 0 auto';
}
