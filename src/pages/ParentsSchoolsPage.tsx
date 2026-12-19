
import PSV3Body from './parents-schools/PSV3Body';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';

export default function ParentsSchoolsPage() {

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 50%, #0a0a1a 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <SiteHeader />

      <PSV3Body />

      <SiteFooter />
    </div>
  );
}
